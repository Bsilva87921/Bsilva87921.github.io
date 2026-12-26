#!/bin/bash
# Puts the newest published data in $ATLAS_CHECK (default /tmp/atlas-check), assembled the way the deploy does it.
set -e
cd "$(git -C "$(dirname "$0")" rev-parse --show-toplevel)"
W=${ATLAS_CHECK:-/tmp/atlas-check}; D=$W/data; S=$W/sports; T=$W/news
rm -rf "$D" "$S" "$T"; mkdir -p "$D" "$S" "$T"
get() { git fetch -q --depth=1 origin "$1"; git archive FETCH_HEAD "${@:3}" | tar -x -C "$2"; }
get atlas-data "$D"; get modules-data "$D"; get sports-data "$S" track.json; get news-data "$T"
cp "$T/news-atlas.json" "$D/news.json"; cp "$T/news-sports.json" "$S/news.json"; cp "$T"/news-m-*.json "$T"/news-full-*.json "$T/news-suite.json" "$D/"; cp "$T/videos.json" "$D/" 2>/dev/null || true; cp "$T"/news-full-sports.json "$S/" 2>/dev/null || true
node probable-atlas/pipeline/modules/insights.cjs "$D"
node probable-atlas/pipeline/modules/hub.cjs "$D"
