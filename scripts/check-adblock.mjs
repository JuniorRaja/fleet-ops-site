// Checks whether common ad-blocker lists block the Umami analytics on this site.
//
// Run:  npm install --no-save @ghostery/adblocker && npm run check:adblock
//
// It reads the analytics script URL from index.html, downloads the public filter
// lists below, and reports "allowed" or "BLOCKED" (with the rule) for the script
// and for the endpoint that receives the visits. Exit code 1 means something is blocked.

import fs from "node:fs";

let FiltersEngine, Request;
try {
  ({ FiltersEngine, Request } = await import("@ghostery/adblocker"));
} catch {
  console.error("Missing helper. Run: npm install --no-save @ghostery/adblocker");
  process.exit(2);
}

const RAW = "https://raw.githubusercontent.com";
const EP = `${RAW}/easylist/easylist/master/easyprivacy`;
const AG = `${RAW}/AdguardTeam/AdguardFilters/master/SpywareFilter/sections`;

// Each list: the main URL first, then mirrors (all parts) to use if the main URL fails.
const LISTS = [
  { name: "EasyPrivacy", urls: [["https://easylist.to/easylist/easyprivacy.txt"], ["general", "specific", "thirdparty", "trackingservers", "trackingservers_general", "trackingservers_thirdparty"].map((s) => `${EP}/easyprivacy_${s}.txt`)] },
  { name: "EasyList", urls: [["https://easylist.to/easylist/easylist.txt"], ["general_block", "thirdparty", "adservers", "specific_block"].map((s) => `${RAW}/easylist/easylist/master/easylist/easylist_${s}.txt`)] },
  { name: "uBlock filters", urls: [["https://ublockorigin.github.io/uAssets/filters/filters.txt"], [`${RAW}/uBlockOrigin/uAssets/master/filters/filters.txt`]] },
  { name: "uBlock privacy", urls: [["https://ublockorigin.github.io/uAssets/filters/privacy.txt"], [`${RAW}/uBlockOrigin/uAssets/master/filters/privacy.txt`]] },
  { name: "AdGuard Tracking Protection", urls: [["https://filters.adtidy.org/extension/ublock/filters/3.txt"], ["general_url", "tracking_servers", "general_extensions", "specific"].map((s) => `${AG}/${s}.txt`)] },
  { name: "AdGuard DNS", urls: [["https://adguardteam.github.io/AdGuardSDNSFilter/Filters/filter.txt"], [`${RAW}/AdguardTeam/AdGuardSDNSFilter/master/Filters/rules.txt`]] },
  { name: "Brave first-party", urls: [[`${RAW}/brave/adblock-lists/master/brave-lists/brave-firstparty.txt`]] },
  { name: "HaGeZi Pro (DNS)", urls: [[`${RAW}/hagezi/dns-blocklists/main/adblock/pro.txt`]] },
];

async function fetchText(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(60_000) });
  if (!res.ok) throw new Error(`${res.status}`);
  return res.text();
}

async function loadList({ name, urls }) {
  for (const parts of urls) {
    try {
      const texts = await Promise.all(parts.map(fetchText));
      return { name, text: texts.join("\n"), from: parts.length > 1 ? "mirror" : "main" };
    } catch {
      /* try the next source */
    }
  }
  return { name, text: "", from: "FAILED" };
}

const html = fs.readFileSync(new URL("../index.html", import.meta.url), "utf8");
const tag = html.match(/<script[^>]*data-website-id[^>]*>/)?.[0];
const src = tag?.match(/src="([^"]+)"/)?.[1];
if (!src) {
  console.error("Could not find the Umami script tag in index.html.");
  process.exit(2);
}
const page = "https://www.fleetops.in/";
const script = new URL(src, page);
const hostUrl = tag.match(/data-host-url="([^"]+)"/)?.[1];
const base = hostUrl ? new URL(hostUrl, page).href : script.href.slice(0, script.href.lastIndexOf("/"));
const send = `${base.replace(/\/$/, "")}/api/send`;

const lists = await Promise.all(LISTS.map(loadList));
for (const l of lists) console.log(`${l.from === "FAILED" ? "✗" : "✓"} ${l.name}${l.from === "mirror" ? " (mirror)" : ""}${l.from === "FAILED" ? " — could not download" : ""}`);

const engine = FiltersEngine.parse(lists.map((l) => l.text).join("\n"), { loadCosmeticFilters: false });
const checks = [
  ["Analytics script", script.href, "script"],
  ["Visit endpoint", send, "xmlhttprequest"],
  ["Test: umami.js (should be blocked)", "https://cdn.example.com/umami.js", "script"],
];

let blocked = false;
console.log("");
for (const [label, url, type] of checks) {
  const r = engine.match(Request.fromRawDetails({ url, type, sourceUrl: page }));
  const isTest = label.startsWith("Test");
  if (r.match && !isTest) blocked = true;
  console.log(`${label}\n  ${url}\n  ${r.match ? `BLOCKED by ${r.filter?.toString()}` : "allowed"}`);
}
if (lists.some((l) => l.from === "FAILED")) console.log("\nSome lists did not download. The result covers only the others.");
console.log(blocked ? "\nResult: blocked. Time to set up the first-party proxy." : "\nResult: not blocked. No change needed.");
process.exit(blocked ? 1 : 0);
