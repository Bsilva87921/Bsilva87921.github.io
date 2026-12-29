# Your own recordings

The narrator on the sites is an AI voice. Any line can be replaced by a real person's recording:

1. Open the branch `voice-data` and the file `atlas/script/en.tsv` (or `es.tsv`, `pt.tsv` and so on; the Sports Lab's lines are under `sports/script/`). Each row has a name, the kind of line and the words to read.
2. Record the line and save it here as `recordings/atlas/en/<name>.wav` (mp3, m4a, ogg and flac work too). Use a quiet room; leave out long pauses at the start and end.
3. Commit it to `main`. The next Narrator run trims it, evens out the loudness and uses it on the site and in the apps in place of the AI voice.

Only add recordings by people who agreed to be the narrator.
