"""Publish scheduled blog posts whose date has arrived (California time).

Scheduled posts live in .github/scheduled-posts/ (not deployed to the site).
For each due post this script:
  1. copies the HTML file to the site root,
  2. adds a card at the top of blog.html,
  3. adds the URL to sitemap.xml,
  4. marks the post as published in schedule.json.

To add or move a post: edit .github/scheduled-posts/schedule.json (date = YYYY-MM-DD).
"""
import html
import json
import os
import shutil
import sys
from datetime import datetime
from zoneinfo import ZoneInfo

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
SCHED_DIR = os.path.join(ROOT, ".github", "scheduled-posts")
SCHED_FILE = os.path.join(SCHED_DIR, "schedule.json")
SITE = "https://omegafashion.online"
CARDS_MARKER = '<div class="post-cards">'

today = datetime.now(ZoneInfo("America/Los_Angeles")).date().isoformat()
if len(sys.argv) > 1:  # optional override for testing: YYYY-MM-DD
    today = sys.argv[1]

with open(SCHED_FILE, encoding="utf-8") as f:
    schedule = json.load(f)

blog_path = os.path.join(ROOT, "blog.html")
sitemap_path = os.path.join(ROOT, "sitemap.xml")
with open(blog_path, encoding="utf-8") as f:
    blog = f.read()
with open(sitemap_path, encoding="utf-8") as f:
    sitemap = f.read()

published = []
for post in sorted(schedule, key=lambda p: p["date"]):
    if post.get("published") or post["date"] > today:
        continue
    slug = post["slug"]
    src = os.path.join(SCHED_DIR, slug + ".html")
    if not os.path.exists(src):
        print(f"WARNING: missing file for {slug}, skipped")
        continue
    shutil.copyfile(src, os.path.join(ROOT, slug + ".html"))

    href = f"{slug}.html"
    if f'href="{href}"' not in blog:
        t = html.escape(post["title"])
        d = html.escape(post["description"])
        card = (
            f'\n                <a class="post-card" href="{href}">\n'
            f'                    <img src="{post["image"]}" alt="Omega Hub {t.lower()}" loading="lazy">\n'
            f'                    <div><h2>{t}</h2><p>{d}</p></div>\n'
            f'                </a>'
        )
        blog = blog.replace(CARDS_MARKER, CARDS_MARKER + card, 1)

    loc = f"{SITE}/{href}"
    if loc not in sitemap:
        entry = f"  <url><loc>{loc}</loc><lastmod>{post['date']}</lastmod><priority>0.7</priority></url>\n"
        sitemap = sitemap.replace("</urlset>", entry + "</urlset>")

    post["published"] = True
    published.append(slug)

if published:
    blog_loc = f"{SITE}/blog.html</loc><lastmod>"
    i = sitemap.find(blog_loc)
    if i != -1:
        j = i + len(blog_loc)
        sitemap = sitemap[:j] + today + sitemap[j + 10:]
    with open(blog_path, "w", encoding="utf-8") as f:
        f.write(blog)
    with open(sitemap_path, "w", encoding="utf-8") as f:
        f.write(sitemap)
    llms_path = os.path.join(ROOT, "llms.txt")
    if os.path.exists(llms_path):
        with open(llms_path, encoding="utf-8") as f:
            llms = f.read()
        for post in schedule:
            if post["slug"] in published:
                line = f"- [{post['title']}]({SITE}/{post['slug']}.html): {post['description']}"
                if line not in llms:
                    llms = llms.replace("\n\n## Optional", f"\n{line}\n\n## Optional", 1)
        with open(llms_path, "w", encoding="utf-8") as f:
            f.write(llms)
    with open(SCHED_FILE, "w", encoding="utf-8") as f:
        json.dump(schedule, f, indent=2, ensure_ascii=False)
        f.write("\n")

print("Published:", ", ".join(published) if published else "nothing due today")
out = os.environ.get("GITHUB_OUTPUT")
if out:
    with open(out, "a") as f:
        f.write(f"changed={'true' if published else 'false'}\n")
