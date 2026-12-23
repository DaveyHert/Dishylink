# Changelog

All notable changes to Dishylink are documented here.

## [1.4.0] - 2026-12-23

### WiFi networks

- Router settings can now manage your WiFi networks, with the same options as
  the official Starlink app: name, password, Split 2.4 / 5 GHz, hidden
  network, network mode (Default, Guest or Auto) and subnet. Networks can be
  added, and any network except the main one can be deleted. After saving,
  Dishylink counts down the WiFi reload and confirms whether the router shows
  the change. (#110)

### Uptime

- A new Uptime & SLA panel shows your uptime, outage count, mean time between
  outages and mean time to recover, with a 12-month calendar of daily
  connection quality. Uptime is measured from Starlink outages against the
  time the history recorder was running. (#94)
- The history recorder now keeps a rolling 12 months of per-minute recording.

### Pausing devices

- "Pause all" pauses every device on the network at once, and lets you choose
  which devices it covers. (#106)
- Scheduled pause blocks chosen devices overnight or on the days you pick, and
  shows up as a rule you can edit or delete in Rules. (#106)
- Neither ever pauses the computer Dishylink is running on.
- Deleting a rule always asks first.

### Finding the dish and router

- The dish's address can be changed in Settings, for a Starlink Mini wired in
  behind another router. Both address settings have a Reset button.
- When the Starlink app moves the router off 192.168.1.1, Dishylink finds it
  on Starlink's other subnets without being told the new address. (#120)
- In Docker, `HOST_LAN_IP` can carry a prefix length so a moved router is
  found too. (#120)

### Faster and lighter

- The desktop app uses much less CPU and memory while idle. (#114)
- When the router stops answering, Dishylink asks it less often instead of
  queueing requests, and returns to the normal rate as soon as it answers.
  Requests to the dish and router give up after 10 seconds. (#114, #116, #125)
- The window no longer grows in memory while it stays hidden. (#118)
- Closing the Network or Settings panel frees its device history and stops
  its router requests, even when closed before they finish. (#119, #121)
- The history recorder writes about a tenth as much to disk. (#115)

### Fixed

- The Windows ARM64 installer no longer leaves out Dishylink.exe and its
  files. (#87)
- A billing cycle with no data used shows "No data used this billing cycle"
  instead of a blank chart.
- Resting the pointer on a chart while its readings change no longer crashes
  the dashboard. (#117)

## [1.3.1] - 2026-11-02

### Fixed

- Dishylink no longer slows down on busy networks. The events list only draws
  what's on screen and stops redrawing every second, so a log with hundreds of
  WiFi band switches costs nothing while it sits there.
- Staying signed in to Starlink works again. Starlink now sends its sign-in
  token in pieces; Dishylink kept only one of them and was signed out on the
  next launch. It now keeps every piece and saves each renewal.

### Alignment

- The Tilt dial marks the dish's ideal tilt with a dashed line, which the tilt
  recommendation counts towards. (#86)

### Also changed

- The browser extension is now listed as "Dishylink: Starlink Desktop App
  (Unofficial)".
- The update notice in the Support menu opens dishylink.com, where you pick the
  right download for your computer.
- The README explains how to open the Mac app the first time, since it isn't
  signed with an Apple Developer ID yet.

## [1.3.0] - 2026-10-23

### Languages

- Dishylink now comes in English, Spanish, French, German and Portuguese.
  Choose one in Settings › App; it reaches notifications and the menu bar too.
  (#72)

### Outage post-mortem reports

- When an outage ends, the history recorder writes up the five minutes before
  it: latency, throughput, snow melt, the dish's own cause, and any heat
  touching the outage. Open it by clicking the outage in the event log, and
  copy it as text or JSON to share. Reports are kept for 30 days. (#28)

### Time format

- Settings › App has a time format choice: Automatic, 12-hour or 24-hour.
  Automatic follows your language. The choice applies to every time in the
  app. (#84)

### Event log

- Hovering an event's time shows its date. (#36)
- A band switch shows the device and the bands it left and joined. Clicking
  the device opens it in the network panel. (#80)
- Each event's dot carries the same Outage, Degraded or Info rating as its
  details, and rows line up whatever the width of each time. A ping, downlink
  or unknown interruption shorter than eight seconds is rated Degraded. (#82)

### Also added

- After an update, Dishylink shows what's new once in a release note.

### Fixed

- Dish factory reset in Settings › Starlink works again. It was answered with
  "Unimplemented" by the dish. (#83)
- Erratic chart movement is now stable: charts no longer redraw their older
  points every second. (#69)
- A router address saved in Settings reaches the router diagnosis without a
  reload. (#79)
- The latency caption stays on one line at narrower widths. (#53)

## [1.2.0] - 2026-09-18

### Device usage

- Dishylink no longer charges its own checks to the device it runs on. It
  measures what its own polling costs and takes that out before a figure is
  stored, so the machine you run it on shows the usage you made, not the usage
  of watching. Satellite lookups are no longer counted against it either, and
  stored rows keep their raw figures.
- The note explaining that a device's figure still includes Dishylink's own
  checks now appears only where you can act on it.

### Network rules

- A wired device now says so in the rule picker. The router keeps no byte
  counters for wired clients, so a data allowance has nothing to measure there.
  Hours can still be ruled with a schedule or a timer.
- The picker lists every device on the network, not only the ones a usage
  record exists for.
- A rule, or a device's place in a group, is no longer lost while the device is
  away. Absence was being read as deletion. A rule ends when you delete the
  rule, or delete the device's record.
- A device whose records were merged opens its own limit again, rather than an
  empty one.

### Latency

- Latency quality history, with per-minute histograms and its own dashboard.
  (#34)

### Desktop, browser and hosting

- The macOS menu bar icon can match the rest of the menu bar, or be hidden so
  only the throughput readout shows. (#38)
- Opening Dishylink while it is already running brings the open window forward
  instead of failing. (#43)
- Mesh nodes can be renamed from the Nodes tab.
- The web dashboard and the history recorder ship as Docker images. (#16)
- Dishylink is now on the Edge Add-ons store.

### Also added

- Dishylink asks once whether you would rate it, and separately whether you
  would help fund it. "Maybe later" brings it back in two days, "Don't ask
  again" ends it, and acting on either ask ends it for good.

### Fixed

- The history recorder no longer trips over its own data directory when a
  second copy starts inside the same process.

## [1.1.0] - 2026-08-22

### Network rules

- Put a rule on a single device, or on a group of them, in one of three forms:
  a **limit** that pauses once a set amount of data is used, a **schedule** that
  pauses outside the hours you set, or a **timer** that pauses once a countdown
  runs out.
- A limit runs on a daily, weekly, monthly, custom, Starlink billing-cycle, or
  one-time basis. Across a group its allowance is either pooled between the
  devices or applied to each of them separately.
- A schedule holds several windows, so "4pm to 8pm on weekdays, 9am to 9pm at
  the weekend" is one rule rather than two. Windows run on chosen weekdays or
  between chosen dates, may cross midnight, and keep the hours you set across a
  daylight saving shift.
- A timer counts down from the moment you save it, and runs for at most 24
  hours.
- Devices are automatically paused once a rule is spent, and released when the
  next cycle starts.
- A device's spend carries over correctly when its limit is edited mid-cycle,
  and survives an app or dish restart without double-counting.
- Six months of per-device usage history is now kept.
- A device under a rule is marked in the network list, with the rule and its
  status reachable from the device's drill-in.
- Byte figures of a terabyte or more are now shown in TB.

### Starlink account & cloud control

- Link a Starlink account to read the client roster, dish config, and device
  names through the cloud when the LAN can't serve them, with automatic retry
  and failover between edges if one stops answering.
- Rename and pause devices through the linked account, including from the
  browser extension.
- Dishylink refuses to ever pause the device it's running on, from any
  network.

### Bypass mode

- Switch the router in and out of bypass mode from the app.
- A bypassed router is read as bypassed rather than as missing, so the panels
  say so plainly and its silence on the network raises no alert.

### Router configuration

- Change the router's subnet and DNS servers.
- Reach and manage a router that isn't on the default 192.168.1.1 address.
- Factory reset the router. A router in bypass answers nothing on the local
  network, so its reset goes through the linked account instead.

### Also added

- Factory reset the dish, behind the same armed confirmation as the router's.
- The dish and router's pending software update state now shows on the
  dashboard.
- A time picker for the sleep schedule.
- Live throughput readout in the macOS menu bar, shown by default.
- Severity icons (info/warning/error) now share one component and color scale
  across the app.
- Choose what the browser extension's toolbar badge counts: all alerts, only
  faults a device reported about itself, or nothing at all. Being away from
  your Starlink is indistinguishable from a device that has failed, so the
  middle option leaves both out.

### Fixed

- The desktop app no longer shows "A JavaScript error occurred in the main
  process" when the network drops out from under it: waking from sleep, a VPN
  connecting, or the router being switched into bypass. Faults that are not a
  lost connection still surface exactly as before.
- A router change that timed out no longer claims Starlink rejected it. Nothing
  answered, which is not the same as a refusal.
- A kit with no Starlink router no longer reports "Router isn't answering".
  There is nothing to reach, so the silence is not announced, not counted on
  the bell, and not recorded as an outage. The check still appears in the
  Status list, since it was not run.
- Cross-origin requests to the cloud routes are rejected.
- The historian is served only to the machine it runs on.
- Dashboard layout: more clearance below the last row, a wider default
  window, steadier secondary-button contrast in both themes, and a rename
  button that holds its width while a save is in flight.
