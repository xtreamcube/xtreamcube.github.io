---
layout: post
topic: "TV guide"
minutes: 3
image: /assets/img/cover-epg.jpg
cover_alt: "A TV guide grid where two channels show No information"
next_up: [stream-errors-401-403-404, xtream-codes-or-m3u, home-network-check-before-support]
last_modified_at: 2026-12-17
title: "Why your TV guide is empty: an EPG checklist"
description: "Channels play but the guide says No information? Work through this EPG checklist: guide URL, tvg-id matching, time offset, refresh and cache."
video:
  id: B0Ms6RT2c0Q
  title: "XtreamCube TV Guide (EPG) Empty? 2 Ways to Fix It (Now XtreamGate)"
  desc: "Two quick ways to bring back an empty TV guide."
  date: "2026-12-20T20:00:00+00:00"
permalink: /epg-not-showing-checklist/
---

The channels play, but the guide shows "No information", the wrong programmes, or programmes shifted by an hour or two. The cause is almost always one of the five below. Work through them in order; each one takes a minute.

## 1. Does the player know where the guide is?

The guide (EPG, usually an XMLTV file) is separate from the playlist. The player gets its address in one of three ways:

- from the `x-tvg-url` attribute in the playlist header;
- from the Xtream Codes login, which provides it automatically in most apps;
- from a field you fill in by hand, often called "EPG URL" or "XMLTV URL".

**Check:** open the player's settings and look for the EPG source. If it is empty, add it. If you log in with Xtream Codes details, the guide address normally follows the pattern `http://server:port/xmltv.php?username=...&password=...`; our [Xtream to M3U converter](https://xtreamcube.shop/xtream-m3u-converter/) builds it for you.

## 2. Has the guide actually downloaded?

A guide file can be large. Many apps download it in the background and show nothing until it finishes.

**Check:** leave the app open on the guide screen for a few minutes, or use the app's "update EPG" / "refresh guide" button. On some devices the download stops if the app goes to the background.

## 3. Do the channel IDs match?

This is the most common cause when the guide works for *some* channels but not others. Each entry in the playlist carries a `tvg-id`. The guide file lists programmes under channel IDs. If the two strings are not identical, the player cannot link them.

`tvg-id="news.one.uk"` and a guide channel `NewsOne.uk` look alike to a human but are different to a player.

{% include fig.html src="fig-match.webp" w="1200" h="675" alt="Three channel pairs: identical IDs match, different spelling or an empty ID does not" cap="Same channel to you, three different results for the player." %}

**Check:** open your playlist and your guide in the [TV guide checker](/tv-guide-checker/). It shows the reason for each channel and the right ID when there is a clear match, all on your device. The online [EPG matcher](https://xtreamcube.shop/epg-matcher/) does a similar job on our server. For channels you added yourself, copy the ID exactly from the guide file.

## 4. Is the time offset right?

If programmes are there but shifted, the guide and your device disagree about time zones.

**Check, in this order:**
1. The device's own time zone and automatic time setting.
2. The player's "EPG time shift" or "time offset" option. Set it back to 0 first, then adjust in one-hour steps only if needed.
3. Daylight saving: an offset that was right in summer can be one hour off in winter.

{% include fig.html src="fig-shift.webp" w="1200" h="620" alt="The film is on air at 20:00 but the guide shows it at 21:00" cap="If the guide shows a programme one hour too late, shift it by minus one. Some apps count the other way, so check with one channel." %}

## 5. Is the app showing an old copy?

Players cache the guide. After you fix any of the above, the old (empty or wrong) copy may still be shown.

**Check:** clear the EPG cache in the player's settings, or remove and re-add the playlist. Restart the app afterwards.

## Still empty?

- Try the same login in a second player app. If the guide works there, the problem is in the first app's settings, not the service.
- Note which channels are affected and when, then contact support with those details. It makes the fix much faster.

For the full setup, see [How to add EPG to your player](https://xtreamcube.shop/how-to-add-epg-to-iptv/).
