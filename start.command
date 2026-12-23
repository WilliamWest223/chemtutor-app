#!/bin/bash
# ChemTutor launcher — double-click this file to open the app.
cd "$(dirname "$0")"
PORT=8777
while lsof -i :$PORT >/dev/null 2>&1; do PORT=$((PORT+1)); done
echo ""
echo "  ChemTutor is starting..."
echo "  Opening http://localhost:$PORT"
echo ""
echo "  Leave this window open while you study."
echo "  Close it (or press Ctrl+C) when you are done."
echo ""
( sleep 1 && open "http://localhost:$PORT" ) &
# no-cache: browser re-checks every file, so content edits always show up
python3 - "$PORT" <<'SERVE'
import http.server, sys
class H(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-cache')
        super().end_headers()
http.server.ThreadingHTTPServer(('127.0.0.1', int(sys.argv[1])), H).serve_forever()
SERVE
