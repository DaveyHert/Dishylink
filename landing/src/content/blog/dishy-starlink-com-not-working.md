---
title: "dishy.starlink.com not working? Use this address instead"
description: dishy.starlink.com no longer opens. Use 192.168.100.1 for a quick status check, or get a full Starlink dashboard back on your computer with Dishylink, free.
hideSubtitle: true
publishDate: 2026-12-29T06:00:00Z
cover: ../../assets/blog/starlink-dish-on-lawn.jpg
coverAlt: A white rectangular Starlink dish on its stand on a lawn, with its cable running through the grass.
coverCredit: BugWarp, Wikimedia Commons, CC BY-SA 4.0
tags: [Browser]
---

For years, Starlink owners could type dishy.starlink.com into a browser and see how their dish was doing. There was no app to install, no login and no password. It was the easiest way to check your speed or look into an outage from a computer, and plenty of old guides and forum posts still tell you to use it.

Try it today and you will most likely wait a while, then get an error or a blank page. That doesn't mean something is wrong with your dish. Starlink retired the old page in 2024, and the name no longer opens anything useful.

You have two ways to get that view back on your computer. The dish still has a small status page at a different address, which is fine for a quick check. For the live numbers and history the old page was good for, there is [Dishylink](/), the free Starlink dashboard we built. Here is how to use both.

## Check your dish at 192.168.100.1

Your dish still has a page of its own, and you reach it with a number instead of a name:

`http://192.168.100.1`

Type it exactly like that, with the `http://`, while you are connected to your Starlink network. The page comes from the dish itself, so it opens even when your internet is down.

![The Starlink dish’s status page, showing that the dish is online, its software version, its uptime and its alignment.](../../assets/blog/starlink-dish-status-page.jpg)

The page tells you whether the dish is online, how long it has been running, whether it is aligned and whether anything is blocking its view of the sky. It also has a button to reboot the dish. That is all it does, though. There is no speed, no latency, no outage history and no settings, which is most of what people opened the old page for.

## Why dishy.starlink.com stopped working

dishy.starlink.com was never a normal website. It is a name that points to `192.168.100.1`, the address every Starlink dish uses on your own network. The page behind it was a full web portal built into the dish, where you could also change settings without a phone.

Starlink [switched that portal off](https://www.dishytech.com/starlink-dish-web-portal-is-no-longer-working/) around the end of March 2024. The simpler status page has since taken its place, but the old name was left behind.

We tested it in December 2026 on a dish running software version 2026.12.09, and two things get in the way.

The first is your browser. When you type a name, Chrome tries the secure `https://` version first. The dish does not answer on `https://`, so you wait and then get an error.

The second is the dish. Even if the name does open on plain `http://`, the page has a security rule listing the addresses it may load from, and dishy.starlink.com is not on the list. Your browser follows the rule, blocks the rest of the page and shows you nothing.

The number avoids both problems, so that is the one to bookmark. Your browser will mark it "Not Secure". That is expected, because the page comes from the dish on your own network and does not use `https://`.

## If 192.168.100.1 won't open either

**Check for https.** If the address bar shows `https://`, delete it and type the full address with `http://` at the start.

**Check your connection.** The page only opens from inside your Starlink network. Turn off any VPN, and make sure you are not on mobile data or another Wi-Fi network.

**Using your own router?** With Starlink in bypass mode, your router may not know where to find the dish. Adding a static route to `192.168.100.1` through the port Starlink is plugged into usually fixes it.

If none of that helps, unplug the dish, wait 30 seconds and plug it back in.

## Dishylink: a better Starlink dashboard than dishy.starlink.com

Once the page opens, you will notice how little is on it compared with the old one. That is why we built Dishylink. It reads the same dish, at the same address, over your own network, but it turns what the dish knows into a full dashboard. Open it and you see your download and upload speed, latency, power draw, ping success and obstructions, all updating live.

![The Dishylink dashboard, with live speed, latency and power charts, a 3D obstruction map and a list of recent outages.](../../assets/blog/dishylink-browser-dashboard.png)

It also goes further back than the old page did. The dish itself only keeps the last few minutes of readings, so by the time you go looking for a problem, the evidence is usually gone. Dishylink keeps recording in the background, so when the internet drops out overnight you can see in the morning when it happened and how long it lasted.

From there you can work out the cause. Dishylink shows how many degrees to turn or tilt a dish that is out of line, draws your obstructions as a 3D map of the sky, and lists every device on your network with the data it has used. You can change settings such as snow melt and the sleep schedule from the same window, and get a notification when the dish goes offline.

| What you want to see or do             | 192.168.100.1  | Dishylink                |
| :------------------------------------- | :------------- | :----------------------- |
| Whether the dish is online             | Yes            | Yes, with alerts         |
| Live speed and latency                 | No             | Yes                      |
| Outage history                         | No             | Yes                      |
| Alignment                              | Aligned or not | Degrees to turn and tilt |
| Obstructions                           | Blocked or not | 3D map of the sky        |
| Power use and data used by each device | No             | Yes                      |
| Dish settings                          | Reboot only    | Yes                      |

If you liked the old page because it opened in a browser, the closest match is the [browser extension](/blog/starlink-web-app/) for Chrome, Edge and Firefox, which puts the whole dashboard one click away. There is also an app for [Windows](/blog/starlink-app-for-windows/) and [Mac](/blog/starlink-app-for-mac/), which keeps recording after you close the window. All of them are free and open source, and you don't need an account to monitor your connection. Only a few things, such as pausing a device or changing your Wi-Fi networks, ask you to sign in to Starlink.

[Get Dishylink](/#get) while you are connected to your Starlink network, open it, and it should find your dish by itself. If `192.168.100.1` opens in your browser, Dishylink can reach the dish too.
