# Run: python3 serve.py [port]  then open http://127.0.0.1:8947/
import os, re, sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
os.chdir(os.path.dirname(os.path.abspath(__file__)))
class H(SimpleHTTPRequestHandler):
    def do_GET(self):
        path, _, query = self.path.partition('?')
        if path == '/': self.path = '/index.html'; return super().do_GET()
        if path.startswith('/mockup/'):  # the homepage uses the same addresses as the live site
            rest = path[7:]
            if re.fullmatch(r'/[a-z]+', rest): return self.go(rest + ('?' + query if query else ''))
            self.path = rest + ('?' + query if query else ''); return super().do_GET()
        if re.fullmatch(r'/[a-z]+', path) and os.path.isfile(path[1:] + '.html'):  # /login shows login.html
            self.path = path + '.html' + ('?' + query if query else '')
        elif re.fullmatch(r'/[a-z0-9-]+/[a-z0-9-]+/?', path) and not os.path.exists(path.strip('/')):  # /organiser/event = stage screen
            return self.go('/public.html?e=' + path.strip('/') + ('&' + query if query else ''))
        super().do_GET()
    def translate_path(self, path):  # the homepage is one folder up
        return os.path.abspath('../index.html') if path == '/index.html' else super().translate_path(path)
    def go(self, to):
        self.send_response(302); self.send_header('Location', to); self.end_headers()
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store'); super().end_headers()
    def log_message(self, *a): pass
ThreadingHTTPServer(('127.0.0.1', int(sys.argv[1]) if len(sys.argv) > 1 else 8947), H).serve_forever()
