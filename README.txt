Proxy Player 1.3.1
==================

A four-slot stream wall. Every tile is a real stream player inside its own mini
browser, with its own SOCKS5 proxy and its own isolated browser profile.

WHAT'S NEW IN 1.3.1
-------------------
- A proxy that only produces sub-second bursts of playback can no longer keep
  a tile marked live forever. Each live tile must now deliver at least eight
  seconds of real media progress every 75 seconds; a stuttering proxy is
  rejected and replaced by a spare automatically.
- The live counter now follows the player's actual state: a tile needs real
  playback time (not just a play event) before it counts as live.
- A double click on Start (or pressing Ctrl+Enter twice quickly) can no longer
  launch two overlapping proxy scans.
- A channel the platform no longer serves is now reported as "channel not found"
  before any proxy checks. An offline channel stops Start with a clear
  "offline" message instead of scanning every proxy and blaming the video
  server.
- "Close all mini browsers" and a tile's own close button now stick. The
  background top-up timer no longer reopens streams the user deliberately
  closed; Start opens them again.
- A spare proxy that fails verification while a tile is being replaced is
  skipped safely instead of escaping the replacement loop.
- Proxy Player now refuses to open a second copy of itself. Two copies would
  fight over the same persistent WebView2 profile folders and fail with
  "The group or resource is not in the correct state" errors.

WHAT'S NEW IN 1.3
-----------------
- Four tiles instead of ten: bigger, smoother players and far less bandwidth
  through free proxies. The channel box now starts with "a3cdq".
- A tested starter pool is built in, so a fresh install has something real to
  start with instead of a random first 300 rows from a public list. Every entry
  was checked with a real playback token, HLS playlist and video segment
  on 10 December 2026.
- Start re-checks every listed proxy, ranks the truly playable ones by measured
  video speed and latency, opens the best 4, and keeps the rest as instant
  spares. If almost none are playable, a short deep scan tests a fresh batch
  before the wall opens.
- Each wall slot keeps one persistent browser session. platform cookies and any
  manual login stay with that tile when its proxy is replaced, instead of
  starting from a blank profile every time the pool rotates.
- If a tile drops and the spare queue is empty, Proxy Player quietly fetches
  and screens another batch in the background, then fills the idle slot when it
  finds a proxy that can actually play.
- Slow-proxy tuning: 160p is preferred when a proxy measures under about
  900 kbps, 360p above that; tiles launch with a light stagger; a tile stays
  covered by a "buffering live video..." panel until the platform reports actual
  playback instead of showing an open black player.
- Viewer-count fixes: the footer settles on "channel not found", "channel
  offline" or "audience unavailable" when appropriate, and a short rebuffer
  no longer drops a playing tile to 0 live.
- Cleaner shutdown and fewer stray WebView2 processes; relay errors no longer
  fill the crash log.

FIRST RUN / SHARING
-------------------
Proxy Player is one self-contained .exe: the .NET runtime is already inside it,
so there is nothing else to download for .NET.

On a fresh PC the setup wizard opens first. It checks Windows, tests the
network and detects Microsoft's WebView2 runtime. If WebView2 is missing,
press "Install WebView2" and the wizard downloads and runs Microsoft's small
installer automatically. Windows may ask for approval; approve the prompt and
setup continues on its own. On first run the wizard can also add a Desktop
shortcut.

To share Proxy Player, send the "Proxy Player 1.3.1.zip" file. The other person
extracts it and runs "Proxy Player.exe"; the same setup wizard appears. The
Menu also has "Setup wizard / dependencies..." so the checks can be repeated at
any time.

QUICK START
-----------
1. The channel box starts with "a3cdq". Type any other channel name
   (for example: shroud). Full channel links also work.
2. A tested starter pool is already in the proxy box. You can replace or top
   it up at any time:
      - Press "Fetch best" to ask ProxyScrape for its fastest live SOCKS5
        proxies first, then top up from several other public sources.
      - Paste your own list, one proxy per line, up to 300.
      - Use "Import .txt" to load a proxy file.
   Accepted formats:
      host:port
      user:pass@host:port
      socks5://user:pass@host:port
      host:port:user:pass
3. Press Start (or Ctrl+Enter).

   Every proxy is pre-checked through the platform's player, then asked for a real
   playback token, HLS playlist and the first video segment. Blocked, dead,
   non-SOCKS5 and page-only proxies are skipped or kept as last-resort spares.
   The best playable proxies open first; every other verified proxy stays in
   the spare queue.
4. Tiles start one at a time with a short stagger, so four browsers do not
   slam your connection at once. On slow free proxies the first stream can
   take a minute or two to buffer; the panel says exactly what is happening.
5. Tiles start muted (four streams at once would be loud). Click the speaker
   icon in a tile to unmute that stream.
6. Playback is watched per tile. If a proxy loads the page but the video never
   starts, stalls, errors or its browser crashes, that tile re-verifies the
   next spare before switching. If no spare is left, Proxy Player searches a
   fresh batch on its own. Clicking "Try again" retries the slot.

WHY IT PLAYS PROPERLY
---------------------
- Each tile hosts a real 400x300 stream player, then scales it down to fit the
  tile. The platform requires that minimum size for autoplay and view tracking.
- Chromium runs with autoplay enabled, the player starts muted, and Proxy
  Player uses a real (trusted) click when a play overlay or mature-content
  gate needs one.
- Low latency is requested by default. The player prefers 160p when a proxy
  measured under about 900 kbps, and 360p only when there is headroom. Some
  smaller channels only offer source quality; the platform decides which renditions
  exist for each channel.
- Only analytics and crash-reporting hosts are skipped. the platform's ad hosts are
  deliberately left alone: blocking the pre-roll ad can leave the embedded
  player black forever instead of starting the stream.
- The bottom bar and window title show how many tiles are actually playing,
  plus the channel's current viewer count (for example:
  "2 live - 1,204 viewers"). The count refreshes about every 20 seconds.
- While the wall is open, Proxy Player asks Windows to stay awake so the
  streams keep running. Closing all mini browsers releases that request.
- Muted playback still counts as a viewer. the platform itself decides viewer counts
  and can filter what it considers artificial traffic.

KEYS
----
Ctrl+Enter   Start and open the wall
F5           Check proxies only (no browsers opened)
Ctrl+M       Show / hide the setup panel

TIPS
----
- Setup hides automatically after the wall opens. Use "Show setup" at the top
  right to change the channel or proxy list and start again.
- "Menu" includes Fetch best, Reload all mini browsers, Close all mini
  browsers, Clear browser data, Check details, layout (2 x 2 or 4 x 1) and the
  Setup wizard.
- "Check details" (bottom right) lists every proxy, its result and latency,
  fastest first.
- A tile's reload button retries that slot; X closes it.
- At least 4 playable proxies are needed to fill every tile. 12-30 is better,
  because the spares replace any proxy that cannot actually stream. Proxy
  Player finds and verifies replacements in the background when it can.
- Free public proxies come and go quickly. If the wall is not full, press
  "Fetch best" and Start again to test a completely fresh batch. There is no
  way to guarantee that every free proxy will support a live video stream.
- Proxies must allow connections to the platform on port 443 (including its
  video hosts). Slow proxies may pass the page check but still fail the video
  check, in which case the next spare is used automatically.

DEPENDENCIES
------------
- Windows 10 version 1809 or newer, or Windows 11.
- Microsoft Edge WebView2 Runtime. It is already present on Windows 11 and most
  Windows 10 PCs. If it is missing, the setup wizard installs it for you.
- No separate .NET download is needed - the app is published self-contained.

DATA LOCATIONS
--------------
Settings:          %APPDATA%\ProxyPlayer\setup.json
Wizard marker:     %APPDATA%\ProxyPlayer\wizard.ok
Saved proxy pool:  %APPDATA%\ProxyPlayer\pool.json
Browser profiles:  %LOCALAPPDATA%\ProxyPlayer\profiles\slot1 ... slot4
Crash log:         %APPDATA%\ProxyPlayer\crash.log

"Menu > Clear browser data" deletes the isolated browser profiles. "Clear"
next to the proxy list only clears the text box.
