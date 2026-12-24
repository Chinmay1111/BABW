"""
Local static server for Bhoir Ali Boys Website.
Supports HTTP Range requests (206 Partial Content) for smooth MP4 video
playback/seeking and silently ignores normal browser connection resets.

Usage:
    python server.py
    (or: py server.py)
Then open: http://localhost:8000
"""

from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import mimetypes
import os
import re
import sys

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
CHUNK_SIZE = 64 * 1024  # 64 KB
RANGE_RE = re.compile(r"bytes=(\d*)-(\d*)")

mimetypes.add_type("video/mp4", ".mp4")
mimetypes.add_type("image/svg+xml", ".svg")


class QuietRangeRequestHandler(SimpleHTTPRequestHandler):
    def do_GET(self):
        range_header = self.headers.get("Range")
        path = self.translate_path(self.path)

        if not range_header or not os.path.isfile(path):
            try:
                super().do_GET()
            except (ConnectionResetError, BrokenPipeError, ConnectionAbortedError):
                pass
            return

        file_size = os.path.getsize(path)
        match = RANGE_RE.match(range_header.strip())
        if not match:
            self.send_error(416, "Requested Range Not Satisfiable")
            return

        start_str, end_str = match.groups()
        if start_str == "" and end_str == "":
            self.send_error(416, "Requested Range Not Satisfiable")
            return

        if start_str == "":
            # Suffix byte range: bytes=-500
            length = int(end_str)
            start = max(file_size - length, 0)
            end = file_size - 1
        else:
            start = int(start_str)
            end = int(end_str) if end_str else file_size - 1

        if start >= file_size or start > end:
            self.send_response(416)
            self.send_header("Content-Range", f"bytes */{file_size}")
            self.end_headers()
            return

        end = min(end, file_size - 1)
        content_length = end - start + 1
        content_type = self.guess_type(path)

        try:
            with open(path, "rb") as f:
                self.send_response(206)
                self.send_header("Content-Type", content_type)
                self.send_header("Accept-Ranges", "bytes")
                self.send_header("Content-Range", f"bytes {start}-{end}/{file_size}")
                self.send_header("Content-Length", str(content_length))
                self.send_header("Cache-Control", "no-cache")
                self.end_headers()

                f.seek(start)
                remaining = content_length
                while remaining > 0:
                    data = f.read(min(CHUNK_SIZE, remaining))
                    if not data:
                        break
                    self.wfile.write(data)
                    remaining -= len(data)
        except (ConnectionResetError, BrokenPipeError, ConnectionAbortedError):
            # Normal when browser cancels/seeks video requests
            pass

    def end_headers(self):
        # Advertise byte-range support for non-range responses too
        if "Accept-Ranges" not in self._headers_buffer_str():
            self.send_header("Accept-Ranges", "bytes")
        super().end_headers()

    def _headers_buffer_str(self):
        buf = getattr(self, "_headers_buffer", [])
        return b"".join(buf).decode("latin-1", errors="ignore")

    def log_message(self, format, *args):
        # Keep console output concise
        super().log_message(format, *args)


class QuietThreadingHTTPServer(ThreadingHTTPServer):
    allow_reuse_address = True

    def handle_error(self, request, client_address):
        exc = sys.exc_info()[1]
        if isinstance(exc, (ConnectionResetError, BrokenPipeError, ConnectionAbortedError)):
            return
        super().handle_error(request, client_address)


if __name__ == "__main__":
    server = QuietThreadingHTTPServer(("localhost", PORT), QuietRangeRequestHandler)
    print(f"Serving Bhoir Ali Boys Website at http://localhost:{PORT}")
    print("Press Ctrl+C to stop.")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped.")
        server.server_close()
