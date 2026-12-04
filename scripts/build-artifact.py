"""Builds a self-contained copy of the site in ./artifact-build with relative paths
and no underscore-prefixed folders (for hosts that reserve "_" names).
Usage: python3 scripts/build-artifact.py"""
import os, re, shutil, subprocess

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT, DST = os.path.join(ROOT, "out"), os.path.join(ROOT, "artifact-build")

env = dict(os.environ, ARTIFACT="1", NEXT_TELEMETRY_DISABLED="1")
shutil.rmtree(OUT, ignore_errors=True)
subprocess.run(["npx", "next", "build"], cwd=ROOT, env=env, check=True)

shutil.rmtree(DST, ignore_errors=True)
shutil.copytree(OUT, DST)
os.rename(os.path.join(DST, "_next"), os.path.join(DST, "nx"))
for root, dirs, files in os.walk(DST, topdown=False):
    for f in files:
        if f.startswith("_") or f in ("404.html", "index.txt", "robots.txt"):
            os.remove(os.path.join(root, f))
    for d in dirs:
        p = os.path.join(root, d)
        if d.startswith("_") or d == "pages":
            shutil.rmtree(p)
        elif not os.listdir(p):
            os.rmdir(p)

for root, _, files in os.walk(DST):
    for f in files:
        if not f.endswith((".html", ".js", ".css")):
            continue
        p = os.path.join(root, f)
        s = open(p, encoding="utf-8").read()
        t = s.replace("/_next/", "/nx/").replace('"_next/', '"nx/')
        t = t.replace("url(_next/static/media/", "url(../media/")
        t = re.sub(r'(["\'(])/media/', r"\1./media/", t)
        if t != s:
            open(p, "w", encoding="utf-8").write(t)
print("artifact build ready:", DST)
