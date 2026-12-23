/* ============================================================
   NEXORA — SITE CONTENT. Edit this file only; no HTML changes needed.
   ============================================================ */

/* GAMES — shape options: "shuriken", "shuriken6", "cube", "octa", "ico" */
const GAMES = [
  { title: "Shadow Strike",  genre: "Action", status: "Coming soon", shape: "shuriken",  blurb: "Fast ninja combat. Placeholder title: rename me.", platforms: ["Android","PC"] },
  { title: "Neon Circuit",   genre: "Racing", status: "In development", shape: "ico",    blurb: "Arcade racing on glowing tracks. Placeholder title: rename me.", platforms: ["Android","iOS","PC"] },
  { title: "Void Arena",     genre: "Shooter", status: "Coming soon", shape: "octa",    blurb: "Squad shooter built for short matches. Placeholder title: rename me.", platforms: ["PC"] }
];

/* DOWNLOADS — platform: android | pc | ios | other
   url: link to the file. Leave "" to show "Coming soon".
   TIP: files over 100 MB can't live in the repo. Upload them to
   GitHub Releases and paste the release asset link here.            */
const DOWNLOADS = [
  { platform: "android", name: "Shadow Strike (APK)", version: "v0.1.0", size: "—", url: "" },
  { platform: "android", name: "Neon Circuit (APK)",  version: "v0.1.0", size: "—", url: "" },
  { platform: "pc",      name: "Void Arena (Windows .zip)", version: "v0.1.0", size: "—", url: "" },
  { platform: "ios",     name: "Neon Circuit (TestFlight)", version: "Beta", size: "—", url: "" },
  { platform: "other",   name: "Press kit (logos, screenshots)", version: "2026", size: "—", url: "" }
];

const PLATFORM_NOTES = {
  android: "Android: open the downloaded .apk and allow \"Install unknown apps\" for your browser when asked.",
  pc: "PC: unzip the file, then run the .exe inside. Windows may show a SmartScreen warning for new indie games.",
  ios: "iOS: apps are shared through Apple's TestFlight. Install TestFlight first, then open the link.",
  other: "Press kit and other files for media and partners."
};

/* SOCIALS — leave url "" to hide a link */
const SOCIALS = [
  { name: "YouTube",   url: "" },
  { name: "Instagram", url: "" },
  { name: "TikTok",    url: "" },
  { name: "Facebook",  url: "" },
  { name: "Discord",   url: "" },
  { name: "GitHub",    url: "" }
];

const CONTACT_EMAIL = "nexora.gaming.lab@gmail.com";
