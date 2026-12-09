# Python 3 — local only, no internet needed
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from pathlib import Path
import webbrowser
root=Path(__file__).resolve().parent
server=ThreadingHTTPServer(("127.0.0.1",8765),partial(SimpleHTTPRequestHandler,directory=str(root)))
print("http://127.0.0.1:8765/index.html")
webbrowser.open("http://127.0.0.1:8765/index.html")
server.serve_forever()
