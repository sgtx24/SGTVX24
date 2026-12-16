#!/usr/bin/env python3
"""Build a source-attributed headlines feed from publisher RSS feeds.

Only publisher-provided headlines are displayed. This does not create or
verify SGTVX24 reporting; readers are sent to the original source.
"""
import json
import re
import time
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime
from html import unescape
from pathlib import Path

FEEDS = [
    # Daily reporting: international and Horn of Africa publishers.
    ("BBC World", "World", "daily", "https://feeds.bbci.co.uk/news/world/rss.xml"),
    ("BBC Africa", "Africa", "daily", "https://feeds.bbci.co.uk/news/world/africa/rss.xml"),
    ("BBC Business", "Business", "daily", "https://feeds.bbci.co.uk/news/business/rss.xml"),
    ("BBC Technology", "Technology", "daily", "https://feeds.bbci.co.uk/news/technology/rss.xml"),
    ("Al Jazeera", "World", "daily", "https://www.aljazeera.com/xml/rss/all.xml"),
    ("UN News", "World", "daily", "https://news.un.org/feed/subscribe/en/news/all/rss.xml"),
    ("Shabelle Media", "Regional", "daily", "https://shabellemedia.com/feed/"),
    ("Somali Dispatch", "Regional", "daily", "https://somalidispatch.com/feed/"),
    # Research desk: separate from daily current-affairs headlines.
    ("ScienceDaily – Top Science", "Science research", "research", "https://www.sciencedaily.com/rss/top/science.xml"),
    ("ScienceDaily – Health", "Health research", "research", "https://www.sciencedaily.com/rss/top/health.xml"),
    ("ScienceDaily – Environment", "Environment research", "research", "https://www.sciencedaily.com/rss/top/environment.xml"),
    ("ScienceDaily – Technology", "Technology research", "research", "https://www.sciencedaily.com/rss/top/technology.xml"),
    ("Nature", "Journal research", "research", "https://www.nature.com/nature.rss"),
]
NOW = datetime.now(timezone.utc)
CUTOFF = NOW.timestamp() - 72 * 60 * 60
HEADERS = {"User-Agent": "SGTVX24-News-Feed/1.0 (+https://sgtx24.github.io/SGTVX24/)"}

def clean(value):
    value = unescape(re.sub(r"<[^>]+>", " ", value or ""))
    return re.sub(r"\s+", " ", value).strip()

def get_text(item, *names):
    for name in names:
        node = item.find(name)
        if node is not None and node.text:
            return clean(node.text)
    return ""

items, seen, successes = [], set(), 0
for source, category, stream, url in FEEDS:
    try:
        request = urllib.request.Request(url, headers=HEADERS)
        with urllib.request.urlopen(request, timeout=20) as response:
            root = ET.fromstring(response.read())
        successes += 1
        for item in root.findall(".//item"):
            title = get_text(item, "title")
            link = get_text(item, "link")
            guid = get_text(item, "guid") or link
            date_text = get_text(item, "pubDate")
            if not title or not link or not link.startswith(("https://", "http://")):
                continue
            if guid in seen:
                continue
            try:
                published = parsedate_to_datetime(date_text)
                if published.tzinfo is None:
                    published = published.replace(tzinfo=timezone.utc)
                published = published.astimezone(timezone.utc)
            except Exception:
                continue
            if published.timestamp() < CUTOFF or published > NOW:
                continue
            seen.add(guid)
            items.append({
                "title": title[:240],
                "url": link,
                "source": source,
                "category": category,
                "stream": stream,
                "published": published.isoformat(),
                "timestamp": int(published.timestamp())
            })
    except Exception as error:
        print(f"Feed unavailable: {source}: {error}")

if successes == 0:
    raise SystemExit("No RSS source could be reached; refusing to publish an empty feed.")

items.sort(key=lambda entry: entry["timestamp"], reverse=True)
payload = {
    "updated_at": NOW.isoformat(),
    "window_hours": 72,
    "items": items[:80],
    "daily_items": [item for item in items if item["stream"] == "daily"][:40],
    "research_items": [item for item in items if item["stream"] == "research"][:40],
    "notice": "Headlines are supplied by the named publishers. SGTVX24 has not independently verified every item. Read the original source."
}
Path("latest-news.json").write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print(f"Built {len(payload['daily_items'])} daily headlines and {len(payload['research_items'])} research updates from {successes} RSS sources.")
