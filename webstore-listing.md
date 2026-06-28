# Chrome Web Store Listing: Unofficial UBC Workday Keep Alive

## Store listing

Name:
Unofficial UBC Workday Keep Alive

Summary:
Keeps open UBC Workday tabs active while Chrome is awake and handles timeout warnings.

Description:
Unofficial UBC Workday Keep Alive helps keep an already-open UBC Workday session active in Chrome. It periodically signals normal browser activity to one open UBC Workday tab and watches Workday tabs for the official "Session Timeout" warning so it can click the official "Reset" button when needed.

This extension only runs on https://wd10.myworkday.com/ubc/*. It does not collect, store, sell, or transmit personal data to the developer.

This extension is not affiliated with, endorsed by, or produced by UBC or Workday.

Category:
Productivity

Language:
English

Visibility:
Unlisted is recommended unless you have permission to use the UBC/Workday marks publicly.

## Privacy tab

Single purpose:
Keep an already-open UBC Workday session active by signaling normal browser activity and handling Workday's official timeout warning.

Permissions justification:

alarms:
Runs a lightweight scheduled activity signal every 8 minutes while Chrome is open and a UBC Workday tab exists.

scripting:
Dispatches one normal activity event in an existing UBC Workday tab so Workday's own session manager can handle session continuity.

Host permission, https://wd10.myworkday.com/ubc/*:
Limits the extension to UBC Workday pages, where it detects the official timeout dialog and signals activity.

Remote code:
No. All executable code is packaged with the extension.

Data collection:
This extension does not collect user data.

Limited use certification:
The extension does not transfer user data to the developer or to third parties. It only interacts with the UBC Workday page in the user's browser to provide its stated purpose.

## Test instructions

1. Install the extension in Chrome.
2. Sign in to UBC Workday at https://wd10.myworkday.com/ubc/.
3. Keep at least one UBC Workday tab open.
4. Wait for the official "Session Timeout" warning or use a reviewer-controlled test environment.
5. Confirm that the extension clicks the official "Reset" button when the warning appears.
6. Confirm that the extension is inactive on non-UBC Workday pages.

