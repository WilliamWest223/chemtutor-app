# Dev server for tools/shot.sh: no-cache so headless Chrome always sees current files.
import http.server, sys
class H(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store'); super().end_headers()
    def log_message(self, *a): pass
http.server.ThreadingHTTPServer.request_queue_size = 128  # default 5 drops parallel QA loads
http.server.ThreadingHTTPServer(('127.0.0.1', int(sys.argv[1]) if len(sys.argv) > 1 else 8299), H).serve_forever()
