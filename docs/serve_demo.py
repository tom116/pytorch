#!/usr/bin/env python3
"""
Simple HTTP server to serve the AI Sidebar Demo.
This allows you to view the interactive demo in your browser.

Usage:
    python serve_demo.py [port]

Default port is 8000 if not specified.
"""

import http.server
import socketserver
import sys
import os
from pathlib import Path

# Change to the docs directory
os.chdir(Path(__file__).parent)

# Get port from command line or use default
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8000

# Custom handler to set proper content types
class MyHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        # Add CORS headers for development
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        super().end_headers()
    
    def log_message(self, format, *args):
        # Custom logging format
        print(f"[{self.log_date_time_string()}] {format % args}")

# Create server
Handler = MyHTTPRequestHandler
Handler.extensions_map['.html'] = 'text/html'
Handler.extensions_map['.css'] = 'text/css'
Handler.extensions_map['.js'] = 'application/javascript'
Handler.extensions_map['.json'] = 'application/json'

with socketserver.TCPServer(("", PORT), Handler) as httpd:
    print("=" * 60)
    print("PyTorch AI Sidebar Demo Server")
    print("=" * 60)
    print(f"\n✓ Server started successfully!")
    print(f"✓ Serving at: http://localhost:{PORT}")
    print(f"\n📄 Open the demo at: http://localhost:{PORT}/ai-sidebar-demo.html")
    print("\n💡 Press Ctrl+C to stop the server\n")
    print("=" * 60)
    
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\n\n✓ Server stopped gracefully")
        sys.exit(0)

