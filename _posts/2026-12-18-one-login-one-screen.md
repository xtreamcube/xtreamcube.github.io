---
layout: post
topic: "Login"
minutes: 3
image: /assets/img/cover-connections.jpg
cover_alt: "An account info panel showing status Active, max connections 1 and active connections 1"
next_up: [stream-errors-401-403-404, xtream-codes-or-m3u, home-network-check-before-support]
last_modified_at: 2026-12-18
title: "One login, one screen: what max connections means"
description: "Why a second TV stops the first, what max and active connections mean in your player, why a closed app can still count, and how to watch on two screens."
permalink: /one-login-one-screen/
---

You start a channel in the living room, someone opens the same account in the bedroom, and one of the two screens stops or shows an error. Nothing is broken: the line is doing what it is set up to do. Here is how it works and what to do about it.

## Two numbers in your account info

Most players have an "Account" or "User info" screen. With an Xtream Codes login it usually shows, next to the status and the end date:

- **Max connections:** how many streams the line may play at the same time. On an XtreamCube account this is **1**.
- **Active connections:** how many streams are playing on it right now.

When active connections would go above the maximum, the server refuses the new stream or drops an existing one. The player then reports a stream error, often a 403, or simply stops.

{% include fig.html src="fig-screens.webp" w="1200" h="560" alt="Three cases: two devices with one playing works, both playing on one login can be cut off, two logins both play" cap="The login can be saved on many devices. Only one of them can play at a time." %}

## What counts as a connection

- **Playing a channel, a film or an episode** counts, on any device.
- **Having the login saved** in a player does not. You can keep it on a phone, a TV and a stick and switch between them.
- **The M3U link and the Xtream login** are the same line: playing one on each device is still two connections.
- **Some players open a second stream in the background**, for a preview window or "multi-view". On a one-screen line, turn those features off.

## "But I closed the app"

If a player is closed abruptly, by unplugging the stick or killing the app, the server may not hear that the stream has ended. That stream can still count for a short while until it times out.

**What to do:** stop playback before you leave a device, use the app's own exit, and if the next screen still says the limit is reached, wait a minute or two and try again. A full restart of the old device also closes its stream.

## Is someone else using my login?

If the limit is reached while every screen at home is off, the login may be saved on a device you forgot about, or it has been shared. Check the active connections number when nothing is playing: it should be 0. If it is not, change where the login is saved and ask support for a new password. Treat a login and its M3U link like a password, and keep them out of group chats and forums.

## Watching on two screens at once

Two people watching different channels at the same time need two connections, which means **one login per screen**. On XtreamCube (now XtreamGate), each additional login on an order costs 15% less, and every login has the same content and the same end date. The prices for two or three screens are on the [pricing page](https://xtreamcube.shop/xtreamcube-pricing/).

To check a login's status, end date and connection limit without opening a player, use the [line checker](https://xtreamcube.shop/iptv-line-checker/).
