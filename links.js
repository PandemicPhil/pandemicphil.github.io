// Store links for the whole site: index.html (the download page) and get/ (the one link for social posts,
// which sends each phone straight to its store). LAUNCH DAY: set LIVE = true and upload this file -
// nothing else changes.
const LIVE = false;
const APP_STORE_URL = LIVE ? "https://apps.apple.com/app/id6840634734" : "";
const PLAY_STORE_URL = LIVE ? "https://play.google.com/store/apps/details?id=com.gamesmadebyphil.hurdlejump" : "";
const LAUNCH_DATE = "December 15";

// Which store this device uses: "ios", "android" or "" (computer / other).
function deviceStore() {
  const ua = navigator.userAgent || "";
  if (/iPhone|iPad|iPod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)) return "ios";
  if (/Android/i.test(ua)) return "android";
  return "";
}
