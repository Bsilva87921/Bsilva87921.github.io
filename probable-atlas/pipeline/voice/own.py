#!/usr/bin/env python3
"""Puts a person's own recordings in the narrator's place. A file recordings/<app>/<language>/<name>.(wav|mp3|m4a|ogg) in the main branch
replaces the clip of that name for good; the names are in script/<language>.tsv of the voice-data branch.
  own.py <folder with the recordings> <voice-data folder>"""
import json, os, subprocess, sys
SRC, VD = sys.argv[1:3]
for app in ('atlas', 'sports'):
    for lg in sorted(os.listdir(f'{SRC}/{app}')) if os.path.isdir(f'{SRC}/{app}') else []:
        if not os.path.isdir(f'{SRC}/{app}/{lg}'): continue
        f = f'{VD}/{app}/{lg}.json'; j = json.load(open(f)) if os.path.exists(f) else {'c': {}}; own = j.setdefault('own', {}); os.makedirs(f'{VD}/{app}/{lg}', exist_ok=True)
        for n in sorted(os.listdir(f'{SRC}/{app}/{lg}')):
            i, x = os.path.splitext(n); p = f'{SRC}/{app}/{lg}/{n}'
            if x.lower() not in ('.wav', '.mp3', '.m4a', '.ogg', '.flac') or own.get(i) == os.path.getsize(p): continue
            o = f'{VD}/{app}/{lg}/{i}.m4a'; subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', p, '-af', 'highpass=f=60,silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.06,loudnorm=I=-17:TP=-1.5:LRA=9', '-ar', '24000', '-ac', '1', '-c:a', 'aac', '-b:a', '48k', '-movflags', '+faststart', o], check=True)
            j['c'][i] = round(float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', o], capture_output=True, text=True, check=True).stdout), 2); own[i] = os.path.getsize(p); print('own recording', app, lg, i)
        json.dump(j, open(f, 'w'))
