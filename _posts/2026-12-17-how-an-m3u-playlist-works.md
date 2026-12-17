---
layout: post
topic: "Playlist"
minutes: 3
image: /assets/img/cover-m3u.jpg
cover_alt: "A colour-coded M3U entry with its tvg-id, group-title, name and address"
next_up: [m3u-or-m3u8, clean-split-merge-playlists, epg-not-showing-checklist]
last_modified_at: 2026-12-17
title: "How an M3U playlist works, line by line"
description: "A plain-English walkthrough of the M3U playlist format: the header, #EXTINF lines, tvg-id, tvg-logo, group-title and the stream URL, with the mistakes that break a list."
permalink: /how-an-m3u-playlist-works/
---

An M3U playlist looks intimidating the first time you open it in a text editor, but it is one of the simplest formats around. Once you can read it, most "my list won't load" problems become easy to spot.

## The whole format in one example

```
#EXTM3U x-tvg-url="http://example.com/guide.xml"
#EXTINF:-1 tvg-id="demo.news" tvg-logo="http://example.com/news.png" group-title="News",Demo News
http://example.com/live/demo-news.ts
#EXTINF:-1 tvg-id="demo.sport" group-title="Sports",Demo Sport
http://example.com/live/demo-sport.ts
```

That is all there is: one header line, then pairs of lines. Each pair describes one channel or video.

## Line 1: the header

`#EXTM3U` tells the player "this is an extended M3U file". It must be the very first thing in the file. Some files add attributes to it, most often `x-tvg-url`, which points to the TV guide (EPG) that goes with the list.

If a player says the file is "not a valid playlist", check this line first. A blank line, a stray space or an invisible character before `#EXTM3U` is enough to confuse some apps.

## The #EXTINF line: everything about one entry

```
#EXTINF:-1 tvg-id="demo.news" tvg-logo="http://example.com/news.png" group-title="News",Demo News
```

Read it from left to right:

| Part | Meaning |
|---|---|
| `#EXTINF:` | "Information about the next entry follows." |
| `-1` | The duration in seconds. `-1` means "live, no fixed length". |
| `tvg-id="demo.news"` | The ID used to match this channel to the TV guide. |
| `tvg-logo="..."` | The image the player shows next to the channel. |
| `group-title="News"` | The category the channel is filed under. |
| `,Demo News` | Everything after the **last comma outside quotes** is the name shown on screen. |

{% include fig.html src="fig-anatomy.webp" w="1200" h="760" alt="An EXTINF entry with each part coloured and explained: duration, tvg-id, tvg-logo, group-title and stream address" cap="The same line in colour. Each part has one job." %}

The attributes are optional. A line as short as `#EXTINF:-1,Demo News` is valid; you just lose the logo, the category and the guide match.

## The URL line

The line after `#EXTINF` is the address of the stream itself. It is the only part the player really needs. Everything else is presentation.

## Five mistakes that break a playlist

1. **A missing URL line.** If an `#EXTINF` line is followed by another `#EXTINF`, the first entry has no stream. Many players silently skip it, so the channel simply "disappears".
2. **Unbalanced quotes.** `group-title="News,Demo News` (no closing quote) swallows the channel name into the category. This is the most common cause of channels showing up with odd names.
3. **Commas inside the category.** They are fine as long as they sit *inside quotes*. A tool that splits on the first comma will cut `group-title="Movies, Drama"` in half; a good parser uses the last comma outside quotes.
4. **The same URL twice.** Duplicates make lists longer and slower to scroll without adding anything.
5. **Saving in the wrong encoding.** Save as UTF-8. Other encodings turn accented channel names into garbled characters.

Here is mistake number 2 up close, because it is the hardest one to see:

{% include fig.html src="fig-quote.webp" w="1200" h="675" alt="A group-title without its closing quote swallows the channel name, adding the quote fixes it" cap="One character decides whether the player sees a category and a name, or one long category." %}

## Checking a list without reading it by hand

- **On this site:** open the file in the [playlist tool](/playlist-tool/). It counts categories, duplicates and broken lines without sending the list anywhere.
- **Online:** the [M3U playlist analyzer](https://xtreamcube.shop/m3u-playlist-analyzer/) adds a quality score. It runs on our server and stores nothing.
- **On your computer:** our open-source [m3u-toolkit](https://github.com/xtreamcube/m3u-toolkit) does the same from the command line (`node cli.js analyze playlist.m3u`).

## Where the guide (EPG) fits in

The playlist tells the player *what* to play. The guide tells it *what is on*. The link between the two is `tvg-id`: if the ID in the playlist matches the channel ID in the guide file, the programme names appear. If not, you see "No information". We cover that in [Why your TV guide is empty](/epg-not-showing-checklist/).
