---
layout: post
topic: "Playlist"
minutes: 3
image: /assets/img/cover-clean.jpg
cover_alt: "A playlist where duplicates and an entry without an address are crossed out"
next_up: [how-an-m3u-playlist-works, xtream-codes-or-m3u, epg-not-showing-checklist]
last_modified_at: 2026-12-17
title: "Clean, split and merge M3U playlists without breaking them"
description: "How to remove duplicates and dead lines from an M3U playlist, split it into smaller lists by category, or merge several lists into one, safely and without uploading your login anywhere."
permalink: /clean-split-merge-playlists/
---

A long playlist is slow to scroll, hard to search and heavy for small devices to load. Three operations fix most of that: **cleaning**, **splitting** and **merging**. Here is when to use each one, and how to do it without damaging the list.

## Before you start: two safety rules

1. **Work on a copy.** Save the original file and edit a copy. If something goes wrong, you start again in seconds.
2. **Keep your login private.** An M3U link contains your username and password. So do the stream addresses inside most files. When you can, use a tool that works on your own device, such as the [playlist tool](/playlist-tool/) on this site.

## Cleaning: remove what you never watch

Cleaning means:

- removing **duplicate entries** (the same stream address listed twice);
- removing **broken lines** (an entry without a valid address);
- dropping **whole categories** you never use;
- optionally **sorting** channels by name or by category.

A cleaned list loads faster, and on devices with little memory it can be the difference between a list that opens and one that crashes the app.

**Tools:** the [playlist tool](/playlist-tool/) here does all four on your device. There is also an online [M3U playlist cleaner](https://xtreamcube.shop/m3u-playlist-cleaner/), which runs on our server and stores nothing. On a computer, the open-source [m3u-toolkit](https://github.com/xtreamcube/m3u-toolkit) does the same:

```
node cli.js clean playlist.m3u -o clean.m3u --drop "Radio,Shopping" --sort group
```

{% include fig.html src="fig-terminal.webp" w="1200" h="860" alt="Terminal output of the toolkit: 4 entries, 3 groups, 1 duplicate URL" cap="Run analyze first to see what there is to clean. This is the demo file that comes with the toolkit." %}

## Splitting: one list per category

Splitting produces one smaller playlist per category (`group-title`). It is useful when:

- a device or app struggles with one very large list;
- different people in the house want different lists;
- you want a short "favourites" list for a second TV.

{% include fig.html src="fig-split.webp" w="1200" h="560" alt="One file called all.m3u becomes News, Sports, Movies and Music files" cap="Each category becomes its own playlist." %}

**Tools:** the online [M3U splitter](https://xtreamcube.shop/m3u-splitter/) (runs on our server, nothing stored), or `node cli.js split playlist.m3u -d by-group`.

## Merging: several lists into one

Merging combines playlists, for example a cleaned main list and a small list of your own local recordings. A good merge removes entries that appear in more than one list, so you don't end up with every channel twice.

**Tools:** the online [M3U merger](https://xtreamcube.shop/m3u-merger/) (runs on our server, nothing stored), or `node cli.js merge a.m3u b.m3u -o all.m3u`.

## What a careful tool must handle

Whichever tool you use, check that it:

- keeps **logos, guide IDs and categories** (`tvg-logo`, `tvg-id`, `group-title`) intact;
- handles **commas inside quotes**, such as `group-title="Movies, Drama"`, without cutting the name in half;
- saves the result as **UTF-8**, so accented names stay readable;
- detects duplicates **by address**, not by name, because two different sources can share a name.

## One thing cleaning cannot do

An edited file is a snapshot. If you log in with an M3U *link*, the player re-downloads the original list each time and your edits are lost. To keep a cleaned list, load the edited **file** into a player that accepts local files. Or skip editing entirely and use the Xtream Codes login, where the app's own favourites and hidden-category options do the same job. See [Xtream Codes login or M3U link?](/xtream-codes-or-m3u/)
