---
title: "Two students hacked a Starlink dish through a network cable: how to check yours is safe"
description: Two students took full control of a Starlink dish over its own network. SpaceX has fixed the flaw. Here is how the hack worked and how to check your dish has the fix.
hideSubtitle: true
publishDate: 2026-12-29T08:00:00Z
cover: ../../assets/blog/starlink-dish-hacked.jpg
coverAlt: Georg Felber and Johannes Berndorfer standing next to a Starlink dish on a rooftop mast in Vienna.
coverCredit: CySec TU Wien
tags: [News]
---

Two students in Vienna bought a pair of second-hand Starlink dishes, took them apart and ended up with full control of the device that millions of people have on their roofs. On December 27, Georg Felber and Johannes Berndorfer of TU Wien showed how they did it at the Chaos Communication Congress, one of the world's best-known hacker conferences.

It is an alarming headline if you own one, so the good news first: the hole was closed months ago. The students [reported it to SpaceX in March 2026](https://www.tuwien.at/en/tu-wien/news/news-articles/news/starlink-gehackt-studierende-der-tu-wien-uebernehmen-die-volle-kontrolle-ueber-die-satellitenantenne), and SpaceX fixed it before the day was over. If your dish has been online since then, it has almost certainly updated itself. Checking takes about a minute, and we will show you how, but it helps to know what they found first.

## How the students hacked a Starlink dish

People have broken into Starlink dishes before, but only by opening one up and working on its electronics. Felber and Berndorfer wanted to know whether it could be done with software alone.

They still had to open a dish to get started. They copied the software off its memory chip and studied it on their own computers until they found a mistake in one of SpaceX's programs, a service called sxtftpd. By sending it the wrong kind of data, they could make the dish run their own code. The dish keeps its programs locked in separate boxes to stop exactly this sort of thing, so they used a second flaw, a known one in Linux, to climb out and take over the whole device.

Once they had worked that out, they no longer needed to open anything. All it took was a network connection to the dish. They say the attack worked on three dishes, covering two generations of Starlink hardware, and the flaw now has an official number, CVE-2026-90478.

## Could someone hack your Starlink dish this way?

This is where some of the headlines go too far. Nobody could do this to you from the other side of the internet. According to [the researchers' own summary](https://gerfalk.com/briefs/hacking-the-starlink-user-terminal/), an attacker needed a direct connection to the dish, and they name two ways to get one:

- a network cable plugged into the dish
- the router Starlink supplies, when it is in bypass mode

Bypass mode is the setting people use when they want their own router to run the network, so it is the one to think about if you share a building, an office or a campsite with people you don't know.

It also stopped at the dish. The students took over the terminals they had in front of them. They don't claim to have reached Starlink's satellites or anyone else's connection.

## How to check your Starlink dish has the fix

What matters is the software version your dish is running. The researchers say version **2026.02.25**, from around March 1, already has the fix, so you want that one or anything newer. The number is a date, with the year first, which makes it easy to compare.

The quickest way to see it is the dish's own page. Connect to your Starlink network, open `http://192.168.100.1` in a browser and look for the software version. If the page won't load, our guide to [using 192.168.100.1](/blog/dishy-starlink-com-not-working/) covers the usual reasons.

If you use [Dishylink](/), it is already on your screen. Open the dashboard and find the Starlink Dish Terminal card, where the version is listed as Firmware, next to your dish's model and hardware. Dishylink is a free app for [Windows](/blog/starlink-app-for-windows/) and [Mac](/blog/starlink-app-for-mac/), and it also runs as a [browser extension](/blog/starlink-web-app/), so you can keep an eye on the version after each update instead of looking it up.

## What to do if your Starlink software is out of date

Starlink dishes update themselves, and you can't install a new version by hand. If yours is behind, it has probably been switched off. A spare dish in a cupboard, a Mini you only take camping or a second-hand one like the students bought could all still be running old software.

Plug it in, give it a clear view of the sky and leave it online. The dish downloads the update by itself and restarts to install it, usually overnight. You can check when it is allowed to do that, and make sure updates aren't being held back, in the Starlink app or in Dishylink's settings under Software updates. Then look at the version again the next day.

While you are at it, set a strong Wi-Fi password and don't leave a cable from your dish or router where strangers can plug into it. This flaw is gone, but the next one, whatever it turns out to be, may need the same way in.

## What SpaceX did about it

SpaceX comes out of this well. It fixed the problem on the day it was told, then invited the pair to Redmond, near Seattle, at the end of August to walk its engineers through what they had done. Felber and Berndorfer say it has since added further protections across its devices, including some they recommended.

They were paid for it too. TU Wien calls the reward "substantial" without giving a figure, while [Notebookcheck reports](https://www.notebookcheck.net/Starlink-dish-hacked-by-two-students-over-a-network-cable.1490375.0.html) that their research group puts it at $100,000. The two now work with Starlink to make its devices harder to break into, which is a better ending than most stories that start with a hacked dish.
