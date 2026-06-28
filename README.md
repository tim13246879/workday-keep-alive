# Unofficial UBC Workday Keep Alive

This unofficial Chrome extension keeps an open UBC Workday session active and
handles Workday's official session-timeout warning.

This extension is not affiliated with, endorsed by, or produced by UBC or
Workday.

## Install

1. Open `chrome://extensions`.
2. Turn on **Developer mode**.
3. Click **Load unpacked**.
4. Select the `workday-keep-alive` folder.
5. Reload any open UBC Workday tabs.

The extension only runs on `https://wd10.myworkday.com/ubc/*`.

## How Workday handles sessions

Workday treats mouse movement, clicks, keypresses, and touches as user activity.
Its tabs synchronize activity through Workday's own cross-tab session manager,
so activity in one Workday tab resets the idle timers in the other Workday tabs.

When the session approaches its idle timeout, Workday displays:

- Title: **Session Timeout**
- Message: **Your session is about to expire.**
- Button: **Reset**

Pressing **Reset** refreshes the session through Workday's official session
manager and `/ubc/ping.htmld` request.

## Extension design

### Scheduled activity

A Chrome background alarm runs every 8 minutes while Chrome is running. If at
least one UBC Workday tab is open, it dispatches one harmless `mousemove` event
inside one tab.

Workday explicitly recognizes that event as activity and synchronizes it across
the other Workday tabs. The extension does not call Workday's authenticated ping
endpoint directly or access Workday session tokens.

The alarm does nothing when no UBC Workday tab is open.

### Warning fallback

Every UBC Workday tab watches for the official timeout warning. It clicks
**Reset** only when one dialog contains the exact title, message, and button
listed above.

A `MutationObserver` handles the warning immediately. A lightweight 15-second
check is retained as a fallback if Chrome delays or misses a relevant mutation.

## Chrome throttling

Chrome may delay timers inside hidden tabs to reduce CPU and battery usage.
The scheduled activity uses a Chrome background alarm, which is more dependable
than a timer running inside a hidden Workday page.

Chrome alarms can still run late when the computer sleeps. The warning watcher
provides a second layer when the page resumes.

## Performance

The impact should be negligible:

- One small activity event every 8 minutes when a UBC Workday tab is open.
- An idle DOM observer and a few small checks every 15 seconds per Workday tab.
- No periodic network request initiated directly by the extension.

## Limitations

Chrome must be running, the computer must be awake, and the network must be
available. UBC or Workday may enforce an absolute maximum session duration that
activity cannot extend.
