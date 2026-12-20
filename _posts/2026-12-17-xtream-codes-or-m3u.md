---
layout: post
topic: "Login"
minutes: 3
image: /assets/img/cover-login.jpg
cover_alt: "A login form with server, user and password next to a single M3U link"
next_up: [m3u-or-m3u8, stream-errors-401-403-404, clean-split-merge-playlists]
last_modified_at: 2026-12-17
title: "Xtream Codes login or M3U link: which one should you use?"
description: "Most services give you both an Xtream Codes login and an M3U link. Here is what each one does, which players accept which, and how to convert one into the other."
video:
  id: lMJ2LMuW20o
  title: "XtreamCube Login: M3U Link or Xtream Codes? Which One to Use (Now XtreamGate)"
  desc: "The two ways to connect a player, and which one to choose."
  date: "2026-12-20T08:00:00+00:00"
permalink: /xtream-codes-or-m3u/
---

When you sign up for a trial, you usually receive two ways to connect: an **Xtream Codes login** (server, username, password) and an **M3U link**. They give you access to the same content, but they behave differently inside a player app.

## The short answer

**Use the Xtream Codes login whenever your player offers it.** Use the M3U link only when the app has no Xtream option, or when you want to edit the list yourself.

## What each one actually is

**Xtream Codes login.** Three pieces of information: a server address (often with a port, like `http://server.example:8080`), a username and a password. The player talks to the server's API and asks for categories, channels, films, series and the TV guide separately, as you browse.

**M3U link.** A single web address that returns one big text file listing every entry. The player downloads the whole file, then shows what is inside. (If you are curious what that file looks like, see [How an M3U playlist works](/how-an-m3u-playlist-works/).)

{% include fig.html src="fig-two-ways.webp" w="1200" h="720" alt="The same server, username and password shown as three login fields and as one M3U link" cap="Same account, two shapes. The colours show where each detail ends up in the link." %}

## Side by side

| | Xtream Codes login | M3U link |
|---|---|---|
| What you type | Server, username, password | One long URL |
| Films and series sections | Usually separate, with posters and descriptions | Often mixed into one long list |
| TV guide (EPG) | Usually loaded automatically | Often needs a separate guide URL |
| Catch-up / replay | Supported by many apps | Rarely available |
| Loading speed on big lists | Loads category by category | Downloads everything first |
| Editing the list yourself | Not possible | Possible: clean, split, merge |
| Works in apps without Xtream support | No | Yes |

{% include fig.html src="fig-loading.webp" w="1200" h="560" alt="With a login the player loads one category at a time, with an M3U link it downloads the whole list first" cap="Why a login usually feels faster on a long list." %}

## Converting one into the other

They are two views of the same account, so you can rebuild one from the other:

- **From a login to links:** the M3U link and the guide link follow a standard pattern built from your server, username and password. The free [Xtream ↔ M3U converter](https://xtreamcube.shop/xtream-m3u-converter/) builds them in your browser.
- **From an M3U link back to a login:** if your M3U link contains `username=` and `password=`, those values plus the server part of the address are your Xtream Codes login. The same converter reads them out for you.

You can also do it without leaving this site: the [playlist tool](/playlist-tool/) has a tab for each direction, and nothing you type leaves your device.

{% include fig.html src="shot-xtream-m3u-converter.webp" w="1010" h="540" alt="Screenshot of the Xtream Codes to M3U converter on xtreamcube.shop" cap="The converter on xtreamcube.shop. It works both ways, in your browser." %}

Prefer the command line? Our open-source [m3u-toolkit](https://github.com/xtreamcube/m3u-toolkit) does both: `node cli.js xtream <server> <user> <pass>` and `node cli.js from-url "<link>"`.

## Three things to keep in mind

1. **Your login is personal.** Anyone with your username and password, or your M3U link (which contains them), can use your account. Don't post either in forums or screenshots.
2. **Typing errors are the first suspect.** Most "login failed" messages come from an extra space, a missing `http://`, or the port left out of the server address.
3. **One login, one screen.** If you want to watch on two devices at the same time, you need a second connection. Ask support about multi-screen options rather than sharing one login.

## Which player for which method?

Some apps accept only M3U, some only Xtream Codes, most accept both. Our guide [How to choose a player](https://xtreamcube.shop/how-to-choose-an-iptv-player/) lists what to look for on each type of device.
