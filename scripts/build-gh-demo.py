"""Build the static export for a GitHub Pages demo served under a sub-path.

Usage: python3 scripts/build-gh-demo.py /wacraft-redesign-demo OUTPUT_DIR

Next's basePath prefixes routes and /_next assets, but plain <img src="/assets/...">
and <a href="/..."> stay root-relative, both in the HTML and in the RSC payload that
React renders from after hydration. This rewrites every root-relative path in
.html, .txt and .css files so images and links keep working under the sub-path.
"""

import os
import re
import shutil
import subprocess
import sys

base = sys.argv[1].rstrip("/")
dest = sys.argv[2]
name = re.escape(base.lstrip("/"))

subprocess.run(["npm", "run", "build"], check=True, env={**os.environ, "NEXT_BASE_PATH": base})
shutil.rmtree(dest, ignore_errors=True)
shutil.copytree("out", dest)

# A quote (plain or JSON-escaped), "(" for CSS url(), or "=" for unquoted attributes,
# then a root-relative path that is not protocol-relative and not already prefixed.
pattern = re.compile(r'((?:\\"|["\'(=]))/(?!/|' + name + r'(?:/|"|\\|$))(?=[A-Za-z0-9_.-])')

changed = 0
for root, _, files in os.walk(dest):
    for f in files:
        if f.endswith((".html", ".txt", ".css")):
            path = os.path.join(root, f)
            with open(path, encoding="utf-8", errors="surrogateescape") as fh:
                text = fh.read()
            new = pattern.sub(lambda m: m.group(1) + base + "/", text)
            if new != text:
                with open(path, "w", encoding="utf-8", errors="surrogateescape") as fh:
                    fh.write(new)
                changed += 1

open(os.path.join(dest, ".nojekyll"), "w").close()
print(f"rewrote {changed} files into {dest}")

# Leave out/ as the normal root-path build for the live site.
subprocess.run(["npm", "run", "build"], check=True, env={k: v for k, v in os.environ.items() if k != "NEXT_BASE_PATH"})
