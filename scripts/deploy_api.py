"""정적 export(out/)를 GitHub API로 새 저장소의 gh-pages 브랜치에 올린다.

git push가 이 환경의 프록시 인증에 막혀(모든 git 트래픽이 테크트리스페이스 계정으로 인증됨)
Git Data API를 사용한다. 토큰은 vault의 TTS_PREVIEW_DEPLOY 환경변수로만 쓰인다.
"""
import base64
import json
import os
import sys
import urllib.request

OWNER = os.environ.get("REPO_OWNER", "techtreespace-bot")
REPO = os.environ.get("REPO_NAME", "techtreespace-web-preview")
BRANCH = os.environ.get("BRANCH", "gh-pages")
SRC_DIR = os.environ.get("SRC_DIR", "out")
TOKEN = os.environ["TTS_PREVIEW_DEPLOY"]
API = "https://api.github.com"


def call(method, path, payload=None):
    data = json.dumps(payload).encode() if payload is not None else None
    req = urllib.request.Request(
        API + path,
        data=data,
        method=method,
        headers={
            "Authorization": f"Bearer {TOKEN}",
            "Accept": "application/vnd.github+json",
            "X-GitHub-Api-Version": "2022-11-28",
            "Content-Type": "application/json",
            "User-Agent": "pickle-deploy",
        },
    )
    with urllib.request.urlopen(req, timeout=60) as r:
        body = r.read().decode()
    return json.loads(body) if body.strip() else {}


entries = []
blobs = 0
for root, _dirs, files in os.walk(SRC_DIR):
    for fn in sorted(files):
        full = os.path.join(root, fn)
        rel = os.path.relpath(full, SRC_DIR).replace(os.sep, "/")
        raw = open(full, "rb").read()
        try:
            text = raw.decode("utf-8")
            entries.append({"path": rel, "mode": "100644", "type": "blob", "content": text})
        except UnicodeDecodeError:
            blob = call(
                "POST",
                f"/repos/{OWNER}/{REPO}/git/blobs",
                {"content": base64.b64encode(raw).decode(), "encoding": "base64"},
            )
            entries.append({"path": rel, "mode": "100644", "type": "blob", "sha": blob["sha"]})
            blobs += 1

print(f"files={len(entries)} binary_blobs={blobs}")

tree = call("POST", f"/repos/{OWNER}/{REPO}/git/trees", {"tree": entries})
commit = call(
    "POST",
    f"/repos/{OWNER}/{REPO}/git/commits",
    {
        "message": "deploy: techtreespace.com renewal prototype (static export)",
        "tree": tree["sha"],
    },
)

try:
    call("POST", f"/repos/{OWNER}/{REPO}/git/refs", {"ref": f"refs/heads/{BRANCH}", "sha": commit["sha"]})
except urllib.error.HTTPError as e:
    if e.code == 422:  # 이미 브랜치가 있음 → 업데이트
        call("PATCH", f"/repos/{OWNER}/{REPO}/git/refs/heads/{BRANCH}", {"sha": commit["sha"], "force": True})
    else:
        raise

print("branch:", BRANCH, "commit:", commit["sha"][:8])
