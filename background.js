"use strict";

const ALARM_NAME = "ubc-workday-activity";
const ACTIVITY_PERIOD_MINUTES = 8;
const UBC_WORKDAY_PATTERN = "https://wd10.myworkday.com/ubc/*";

async function ensureAlarm() {
  const alarm = await chrome.alarms.get(ALARM_NAME);

  if (!alarm) {
    await chrome.alarms.create(ALARM_NAME, {
      delayInMinutes: ACTIVITY_PERIOD_MINUTES,
      periodInMinutes: ACTIVITY_PERIOD_MINUTES
    });
  }
}

async function signalActivity() {
  const tabs = await chrome.tabs.query({
    url: [UBC_WORKDAY_PATTERN]
  });

  const tab = tabs.find((candidate) => Number.isInteger(candidate.id));
  if (!tab) {
    return;
  }

  await chrome.scripting.executeScript({
    target: { tabId: tab.id },
    world: "MAIN",
    func: () => {
      window.dispatchEvent(new MouseEvent("mousemove"));
      console.info("[UBC Workday Keep Alive] Signaled user activity.");
    }
  });
}

chrome.runtime.onInstalled.addListener(ensureAlarm);
chrome.runtime.onStartup.addListener(ensureAlarm);
chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === ALARM_NAME) {
    signalActivity().catch((error) => {
      console.warn("[UBC Workday Keep Alive] Activity signal failed.", error);
    });
  }
});

ensureAlarm();
