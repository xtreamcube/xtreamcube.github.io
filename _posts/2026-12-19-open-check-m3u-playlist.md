---
layout: post
topic: "Playlist"
minutes: 4
image: /assets/img/cover-open.jpg
cover_alt: "A checklist for an M3U file: it opens, the first line is right, the numbers make sense, one channel plays"
next_up: [how-an-m3u-playlist-works, stream-errors-401-403-404, clean-split-merge-playlists]
last_modified_at: 2026-12-19
title: "How to open and check an M3U playlist"
description: "Open an M3U link or file on a computer, TV or phone, then check in a minute whether it is a real playlist, a web page saved by mistake, or an empty list."
permalink: /open-check-m3u-playlist/
---

Your player says "playlist error" and nothing else. Before you type the link again, open the list on a computer. Its first line usually tells you what went wrong.

## Do you have a link or a file?

| You have | It looks like | Where to open it |
|---|---|---|
| An M3U **link** | Starts with `http` and contains `username=` and `password=` | A player, or a browser to download the list |
| An M3U **file** | Ends in `.m3u` or `.m3u8` | A player that accepts local files, VLC or a text editor |
| A **login** | A server address, a username and a password | A player with an Xtream Codes option |

If you have all three, use the login on your TV. It is easier to type than a long link, and we explain the other differences in [Xtream Codes login or M3U link](/xtream-codes-or-m3u/).

## Open it on a computer

**To watch:** in VLC, choose **Media**, then **Open Network Stream**, paste the link and press **Play**. If you have a file, drag it into the VLC window.

**To look inside:** paste the link into your browser. Most of the time it downloads a text file. Open that file with Notepad on Windows or TextEdit on a Mac. A very large list can take a while to appear.

## Open it on a TV or a phone

Open your player and look for **Add playlist**, **M3U URL** or **Remote playlist**. The wording changes from one app to another, but the steps are the same: give the list a name, enter the link, save, and wait while it loads.

Three typing mistakes cause most failures:

- a space added at the end by the phone keyboard;
- a capital letter at the start of the username;
- `https` typed instead of `http`, or a missing port such as `:8080`.

## Read the first line

We fed our own tool a real list and five files that only look like one. For four of the five, the first line was enough to spot the problem.

{% include fig.html src="fig-first-line.webp" w="1200" h="800" alt="Five first lines and what they mean: EXTM3U is a playlist, DOCTYPE html is a web page, a curly bracket is a server reply, unreadable symbols are a compressed file, nothing is an empty file" cap="Five files with the same .m3u ending. Only the first one is a playlist." %}

| The file starts with | What it is | What to do |
|---|---|---|
| `#EXTM3U` | A playlist | Go to the next check |
| `<!DOCTYPE html>` or `<html` | A web page saved by mistake | Copy the link again, in full |
| `{` | A reply from the server, not a list | Check the username, the password and the end date |
| Unreadable symbols | A compressed file | Extract it first, then open the file inside |
| Nothing at all | An empty file | Download it again, then ask support |

One more case is easy to miss: the file starts with `#EXTM3U`, but also contains `#EXT-X-TARGETDURATION`. That is the index of a single stream, not a channel list. See [M3U or M3U8](/m3u-or-m3u8/).

## Check the numbers

Open the file in the [playlist tool](/playlist-tool/). It works on your device and sends nothing. Look at three numbers:

1. **Entries.** Zero means that the list is empty. A very small number can mean that the download stopped early.
2. **Without address.** These entries can never play. A few are harmless. If it is most of the list, the file is damaged.
3. **Duplicates.** They do not stop anything from working, but you can [remove them](/clean-split-merge-playlists/).

If you prefer an online check with a quality score, the [M3U playlist analyzer](https://xtreamcube.shop/m3u-playlist-analyzer/) runs on our server and stores nothing.

## Test one channel, then another

A list can load perfectly and still not play, because the list and the streams are two separate things. Pick one entry from two different categories and try both.

- **Both play:** the list is fine. If your TV still fails, the problem is the app or the way the link was typed.
- **One plays:** that channel has a problem, not your list.
- **Neither plays:** note the error number and look it up in [what 401, 403 and 404 mean](/stream-errors-401-403-404/). If there is no number, do the [10-minute home check](/home-network-check-before-support/).

## Keep the link private

An M3U link contains your username and password, and so do the addresses inside most files. Do not post it in a forum, a group chat or a screenshot. If you need help, send the first line of the file and the error message. That is enough to start.
