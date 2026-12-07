import { PH, WHATSAPP_NUMBER } from "@/lib/config";
import { fmtDate, TODAY } from "@/lib/fleet";

export const roles = {
  eyebrow: "Roles",
  heading: "Give every team member the right access.",
  items: [
    { name: "Owner", lines: ["Everything, including profit", "Cost per km and trip money", "Company settings and users"], featured: true },
    { name: "Transport in-charge", lines: ["Trips, papers, fuel and tyres", "Vehicles and drivers", "Profit stays hidden"] },
    { name: "Accountant", lines: ["Trip money and the unbilled list", "Mark trips billed", "Tally export and 14 ready reports in Excel or PDF"] },
  ],
  record: { what: "Closed trip changed", who: "Ravi · Transport in-charge", when: `${fmtDate(TODAY)} · 6:12 PM`, change: "₹18,400 → ₹18,900", reason: "toll receipt added" },
  recordNote: "Change a closed trip and the old value, the new value and the reason stay on record.",
};

export type TilePicture = "profit" | "fuel" | "pay" | "phone" | "tyres" | "service" | "alert" | "log";

interface Tile {
  name: string;
  picture: TilePicture;
  body: string;
  size: "wide" | "tall" | "base" | "phone";
}

export const more = {
  eyebrow: "Everything your fleet team needs",
  heading: "Manage daily fleet work from one place.",
  tiles: [
    { name: "Trip profit", picture: "profit", body: "Profit for every trip and every vehicle, and cost per km. See closed trips not yet invoiced.", size: "wide" },
    { name: "Diesel checks", picture: "fuel", body: "Mileage for every fill. Odd fills get flagged, so leaks show up early.", size: "tall" },
    { name: "Driver pay", picture: "pay", body: "Attendance, monthly pay run, commission and part settlements, with a printed statement.", size: "base" },
    { name: "Works on your phone", picture: "phone", body: "Use Fleet OPS in your phone browser. Nothing needs installing.", size: "phone" },
    { name: "Tyres", picture: "tyres", body: "Stock, fit, rotate, retread and scrap. A tyre diagram and cost per km for each tyre.", size: "base" },
    { name: "Service and workshop", picture: "service", body: "Service reminders by km or days. Garage bill copy and days off road for every vehicle.", size: "wide" },
    { name: "WhatsApp and email alerts", picture: "alert", body: "Paper alert every morning at 8 am, sent to the owner as the date gets close. Owner report every Monday at 8 am: profit, unbilled trips and odd diesel fills.", size: "wide" },
    { name: "Your data, kept apart", picture: "log", body: "Your records are kept apart from every other company. Every money change is logged with who and why.", size: "wide" },
  ] satisfies Tile[],
  alsoTitle: "Also in Fleet OPS",
  also: [
    "RC check that fills vehicle details from VAHAN",
    "e-challan check",
    "Driver licence check with expiry reminders",
    "FASTag statement import",
    "Saved routes with standard expenses and batta",
    "Client enquiries turned into trips, with reasons for lost ones",
    "Container trips, consignor and consignee on each trip",
    "Tally export and 14 ready reports in Excel or PDF",
    "We load your vehicles from your Excel sheet",
    "Old records stay when a vehicle is sold or a driver leaves",
  ],
  soon: ["GST invoice"],
};

export const honest = {
  eyebrow: "Straight answers",
  heading: "Know exactly what Fleet OPS does.",
  nots: ["No GPS box", "No live tracking", "No driver app", "No bus tickets", "No government filing", "Not an accounting package"],
  notsNote: "Need something else? Message us.",
  faq: [
    { q: "Does it track my vehicles?", a: "No. Fleet Ops is office software. There is no GPS, no live map and nothing to fit in your vehicles." },
    { q: "Does it remind me before papers expire?", a: "Yes. It shows every vehicle document in one place and sends WhatsApp or email reminders before expiry." },
    { q: "Does it work for buses?", a: "Yes, for papers, trips, fuel, maintenance and tyres. It does not do tickets, bookings, fares or timetables." },
    { q: "Does it work on my phone?", a: "Yes, in your phone’s web browser. There is no separate app to install." },
    { q: "What does it cost?", a: `Fleet OPS costs ₹499 per truck each month. One-time onboarding is ${PH.onboarding} per vehicle, down from ${PH.onboardingList} for a limited time.` },
  ],
};

export const questionHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi, I have a question about Fleet Ops:")}`;
