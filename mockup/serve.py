# Run: python3 serve.py [port]  then open http://127.0.0.1:8947/login
import os, re, sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
os.chdir(os.path.dirname(os.path.abspath(__file__)))
class H(SimpleHTTPRequestHandler):
    def do_GET(self):
        path, _, query = self.path.partition('?')
        if path == '/': return self.go('/login')
        if re.fullmatch(r'/[a-z]+', path) and os.path.isfile(path[1:] + '.html'):  # /login shows login.html
            self.path = path + '.html' + ('?' + query if query else '')
        elif re.fullmatch(r'/[a-z0-9-]+/[a-z0-9-]+/?', path) and not os.path.exists(path.strip('/')):  # /organiser/event = stage screen
            return self.go('/public.html?e=' + path.strip('/') + ('&' + query if query else ''))
        super().do_GET()
    def go(self, to):
        self.send_response(302); self.send_header('Location', to); self.end_headers()
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store'); super().end_headers()
    def log_message(self, *a): pass
ThreadingHTTPServer(('127.0.0.1', int(sys.argv[1]) if len(sys.argv) > 1 else 8947), H).serve_forever()
