---
title: "Starlink desktop app for Windows PC: the best ways to manage your dish"
description: There is no official Starlink app for Windows 11 or 10, so we built a free one. See how to download Dishylink and the other ways to manage Starlink from a PC.
hideSubtitle: true
publishDate: 2026-11-10T08:00:00Z
updatedDate: 2026-12-29T06:00:00Z
cover: ../../assets/blog/starlink-app-for-windows.jpg
coverAlt: The Dishylink dashboard on a desktop monitor by a window, with a Starlink dish on the roof outside and a city skyline behind it.
tags: [Windows]
---

If you have Starlink and work on a PC, you probably know the routine. A call freezes or a page takes forever to load, so you stop what you are doing, find your phone, open the Starlink app and try to work out from a small graph what just happened. It gets the job done, but it is an odd way to check on the connection your computer is using while you are sitting in front of that computer.

The reason you have to do it that way is that SpaceX only makes the Starlink app for iPhone, iPad and Android. There is no official Starlink app for Windows 11 or Windows 10, which is why so many people go looking for one and end up in old forum threads instead. That gap is what led us to build [Dishylink](/), a free Starlink desktop app that runs on both.

It isn't the only way to manage Starlink from a PC, though. Your dish has a small web page of its own, your Starlink account opens in any browser, and there are a couple of other options for people who like to tinker. We will start with Dishylink, since it is the one we know best, and then go through the others and when each of them makes sense.

## Dishylink: a full Starlink desktop app for your Windows PC

Dishylink talks to your dish and router directly over your home network, so there is no account to create before you can use it. Open it and you can see what your connection is doing at that moment: your download and upload speed, latency, power draw, ping success and how much of the sky is blocked.

![Dishylink running on Windows 11, with live tiles above throughput, latency and power charts and a 3D obstruction map.](../../assets/blog/dishylink-windows-dashboard.png)

### See your Starlink speed, latency and outage history

Those live numbers only help while something is going wrong, however, and most problems are over by the time you go looking for them. The dish isn't much help either, because it only remembers the last few minutes. That is why Dishylink keeps recording in the background and builds up an outage history of its own. When somebody tells you the internet dropped out last night, you can go back through the day, week or month and see when it happened and how long it lasted. The uptime panel takes the longer view, with a calendar of the last 12 months that shows how good or bad each day was.

Knowing when leads to the next question, which is whose fault it was. To answer that, Dishylink draws the delay to Starlink and the delay to your router on the same chart. If both lines are calm and a video still stutters, the trouble is probably with the site you are using. If the router's line jumps, the problem is inside your house, and moving closer to the router will do more good than contacting support.

![Dishylink’s latency panel, comparing Starlink and router latency over fifteen minutes.](../../assets/shots/latency-dark.png)

When you want a plain number instead of a chart, there is a speed test built in as well, which measures your download, upload and latency through the Starlink link.

![Dishylink’s speed test, showing download, upload and latency measured against Cloudflare.](../../assets/shots/speedtest-dark.png)

### Check your Starlink alignment and obstructions

If it is the Starlink line that jumps, the next thing to look at is the dish itself. Many Starlink dishes have no motors, so it is up to you to point them the right way, and a dish that was perfect in summer can be nudged by wind or a clumsy ladder without anyone noticing. The alignment panel shows where your dish is pointing and where it wants to point, for both rotation and tilt. If the two don't match, it tells you how many degrees to turn or tilt the dish and in which direction, and the dials move as you adjust it.

![Dishylink’s alignment panel, with rotation and tilt dials showing where the dish points and where it should point.](../../assets/shots/alignment-dark.png)

A well-aimed dish can still have a tree or a chimney in its way. For that, Dishylink draws your obstruction map as a 3D dome of the sky, with the blocked patches in red, so you can see which side the problem is on before you climb up to fix it. The live satellite view goes one step further and shows the Starlink satellites passing over your home, along with the one your dish is most likely using.

![Dishylink’s live satellite view, with satellites crossing the sky above a 3D obstruction dome and a beam to the likely serving satellite.](../../assets/shots/satellite.png)

### See which devices are using your Starlink data

Sometimes the dish is aimed well, the sky is clear and the internet still feels slow. In that case something at home may simply be using it all. Dishylink lists every device on your network with its Wi-Fi band, its signal strength and how much data it has used this month, so the culprit is usually easy to spot.

![Dishylink’s data usage panel, with download and upload totals and usage per device.](../../assets/shots/data-usage-dark.png)

### Track your Starlink power consumption

Data isn't the only thing a dish uses. It runs day and night, and if you live off-grid, travel in a camper or just want to know what it adds to your electricity bill, its power draw matters. The dish doesn't keep a running total, so Dishylink does it for you. You can see the watts at this moment, the average, and the total energy used over the day, week or month in kWh, which is the number you need to work out what it costs or how large a battery you need.

![Dishylink’s power panel, with the live power draw and the energy used over time.](../../assets/shots/power-dark.png)

### Change your Starlink settings from your PC

Once you know what your dish is doing, you will probably want to change something, so the settings you would normally open the phone app for are here as well. You can set hours for the dish to sleep if you want to save power overnight, turn on snow melt before a cold night, choose when updates are allowed to restart it, or reboot it from your desk. The router has its own page, where you can change your Wi-Fi names and bands, use custom DNS or switch to bypass mode.

![Dishylink’s Starlink settings: snow melt, sleep schedule, software updates and maintenance actions.](../../assets/shots/settings-starlink-dark.png)

Once you have found the device that is eating your data, you can do something about that too. Dishylink can pause it straight away, or you can set a rule and stop thinking about it. A rule can cap how much data a device uses, limit it to certain hours, or give it access for a set length of time, which is handy for a games console on a school night.

![Dishylink’s Network Rules tab, with a data limit, a schedule and a timer.](../../assets/shots/network-rules-dark.png)

Pausing devices, setting rules and changing your Wi-Fi networks go through your Starlink account, so Dishylink asks you to sign in for those. Everything you read about above that, from live speeds to the history, works without an account.

### Get Starlink outage alerts on Windows

None of this needs a window open all day. When you close Dishylink it moves to the system tray and carries on recording, and if the dish goes offline, overheats or runs into bad weather, you get a normal Windows notification. If you like to watch your speed while you work, open the tray menu and choose Show Throughput in Taskbar, which puts a small live readout on top of your other windows. Dishylink can also start with Windows, and it updates itself, so there is very little to look after once it is running.

### How to install Dishylink on Windows

Getting set up takes a couple of minutes:

1. [Download Dishylink for Windows](/#get). The Universal installer is the right choice for most people.
2. Run the installer.
3. Make sure your PC is connected to your Starlink network, then open Dishylink.

If you prefer to know what you are installing first, the whole project is open source and you can read the code on [GitHub](https://github.com/DaveyHert/dishylink). What it records stays on your PC.

There is one job it can't do, which is setting up a brand-new Starlink kit. You still need the official app on a phone or tablet for that first setup, and after that you can do the rest from your PC.

## Check your Starlink dish at 192.168.100.1

Sometimes all of that is more than you need. If you just want to know whether the dish is online, you can ask it directly, because every Starlink dish has a small web page of its own. Connect to your Starlink network, open any browser and go to `http://192.168.100.1`.

The page tells you whether the dish is online, how long it has been running, how well it is aligned and whether anything is blocking its view. It also has a button to reboot it. That is about as far as it goes, though. The dish used to have a much fuller page, but Starlink retired it in 2024, and the one that is left has no speed, latency, history or Wi-Fi settings.

If it won't load, the usual cause is that your PC isn't really on the Starlink network, either because a VPN is on or because it has joined another Wi-Fi network. People who use their own router with Starlink in bypass mode may also have to add a route to that address before the page will open.

## Manage your Starlink bill and plan at starlink.com

Neither Dishylink nor the dish's page can change what you pay. For that, sign in at starlink.com, which works in any browser and is where you will find your plan, invoices, payment details, orders and support. It is the mirror image of the other two: it knows everything about your account, but it won't show you what your dish or your home network is doing right now.

## Can you run the official Starlink app on Windows?

That leaves the official app itself. There are programs called emulators, such as BlueStacks, that run Android apps on Windows, and some people use one to open the Starlink app on a PC. We haven't tried it ourselves, and it comes with some compromises. You are installing a large program to run a single app, you still get a phone screen in a window, and the emulator has to be set up so that the app can reach your dish.

If you do go looking for the app, be careful where you download it. SpaceX doesn't publish a Starlink installer for Windows, so a website offering one is not giving you the real thing.

## Starlink command-line tools for your own monitoring

At the other end of the scale are people who would rather have the raw numbers and make their own charts. For them there is [starlink-grpc-tools](https://github.com/sparky8512/starlink-grpc-tools), a set of open-source Python scripts that read the same local data from the dish and send it to a text file or a database such as InfluxDB or SQLite. There is no interface at all, so you would normally pair it with something like Grafana. It is a good fit if you already run your own monitoring, and a lot of work if you don't.

## Which Starlink app for PC should you use?

Most people end up using two of these. Dishylink covers the day-to-day side, which means watching the connection, looking back at problems and changing settings, and starlink.com covers the bills. The rest are there for particular moments:

| If you want to                         | Use                            |
| :------------------------------------- | :----------------------------- |
| See your speed, history and devices    | Dishylink                      |
| Check that the dish is online          | `http://192.168.100.1`         |
| Change your plan or find an invoice    | starlink.com                   |
| Set up a new kit                       | The Starlink app on your phone |
| Feed the data into your own monitoring | starlink-grpc-tools            |

Whichever you choose, you won't have to go and find your phone the next time a call freezes.
