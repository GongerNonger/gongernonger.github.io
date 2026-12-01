"""Refresh stats.json with the Scrambled Egg channel's public numbers, then push.

Runs on Kaydn's PC with the AI-Editor venv (it has the Google client libraries)
and the channel's existing OAuth token. No secrets go into this repo.

  D:/AI-Editor/.venv/Scripts/python.exe tools/update_stats.py [--no-push]
"""
import datetime
import json
import pathlib
import subprocess
import sys

from google.auth.transport.requests import Request
from google.oauth2.credentials import Credentials
from googleapiclient.discovery import build

TOKEN = pathlib.Path("D:/AI-Editor/.yt-token-northernlion.json")  # Scrambled Egg channel
REPO = pathlib.Path(__file__).resolve().parent.parent
OUT = REPO / "stats.json"


def fetch():
    creds = Credentials.from_authorized_user_file(str(TOKEN))
    if not creds.valid and creds.refresh_token:
        creds.refresh(Request())
    yt = build("youtube", "v3", credentials=creds, cache_discovery=False)
    item = yt.channels().list(part="statistics", mine=True).execute()["items"][0]
    s = item["statistics"]
    return {"views": int(s["viewCount"]), "videos": int(s["videoCount"]),
            "subscribers": int(s.get("subscriberCount", 0))}


def main():
    channel = fetch()
    old = json.loads(OUT.read_text()) if OUT.exists() else {}
    if old.get("channel") == channel:
        print("unchanged", channel)
        return
    OUT.write_text(json.dumps({"updated": datetime.datetime.now(datetime.timezone.utc)
                               .strftime("%Y-%m-%dT%H:%MZ"), "channel": channel}, indent=2) + "\n")
    print("updated", channel)
    if "--no-push" in sys.argv:
        return
    git = ["git", "-C", str(REPO), "-c", "user.name=Kaydn Roberts", "-c", "user.email=kdizzle20001@gmail.com"]
    subprocess.run(git + ["add", "stats.json"], check=True)
    subprocess.run(git + ["commit", "-q", "-m", "Update channel stats"], check=True)
    subprocess.run(git + ["push", "-q"], check=True)


if __name__ == "__main__":
    main()
