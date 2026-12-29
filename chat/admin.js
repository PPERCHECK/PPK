// web/appearance-data.js
var lookDefaults = { theme: "dark", accent: "sky", skin: "oled", icons: "thin", bubbles: "classic", sendIcon: "arrow", navStyle: "solid", wall: "winter", messageMotion: "soft", receipts: "classic", density: "normal", mobileEnter: "line", font: 18, mineColor: null, wallOpacity: 85 };
var lookChoices = {
  theme: [["auto", "\u0421\u0438\u0441\u0442\u0435\u043C\u043D\u0430\u044F"], ["light", "\u0421\u0432\u0435\u0442\u043B\u0430\u044F"], ["dark", "\u0427\u0451\u0440\u043D\u0430\u044F OLED"]],
  accent: [["orange", "\u041E\u0440\u0430\u043D\u0436\u0435\u0432\u044B\u0439"], ["blue", "\u0418\u043D\u0434\u0438\u0433\u043E"], ["mint", "\u041C\u044F\u0442\u0430"], ["sky", "\u041D\u0435\u0431\u043E"], ["rose", "\u0420\u043E\u0437\u0430"], ["violet", "\u0424\u0438\u043E\u043B\u0435\u0442\u043E\u0432\u044B\u0439"], ["gold", "\u042F\u043D\u0442\u0430\u0440\u044C"], ["slate", "\u0413\u0440\u0430\u0444\u0438\u0442"]],
  icons: [["thin", "\u0422\u043E\u043D\u043A\u0438\u0435"], ["raised", "\u041E\u0431\u044A\u0451\u043C\u043D\u044B\u0435"], ["pixel", "\u041F\u0438\u043A\u0441\u0435\u043B\u044C\u043D\u044B\u0435"]],
  bubbles: [["round", "\u041A\u0440\u0443\u0433\u043B\u044B\u0435"], ["classic", "\u041A\u043B\u0430\u0441\u0441\u0438\u043A\u0430"], ["drop", "\u041A\u0430\u043F\u043B\u0438"], ["square", "\u0421\u0442\u0440\u043E\u0433\u0438\u0435"]],
  sendIcon: [["arrow", "\u0421\u0442\u0440\u0435\u043B\u043A\u0430"], ["plane", "\u0421\u0430\u043C\u043E\u043B\u0451\u0442\u0438\u043A"], ["rocket", "\u0420\u0430\u043A\u0435\u0442\u0430"], ["star", "\u0417\u0432\u0435\u0437\u0434\u0430"]],
  navStyle: [["capsule", "\u041A\u0430\u043F\u0441\u0443\u043B\u0430"], ["solid", "\u0421\u043F\u043B\u043E\u0448\u043D\u0430\u044F"]],
  wall: [["pattern", "\u0420\u0438\u0441\u0443\u043D\u043A\u0438"], ["winter", "\u0417\u0438\u043C\u0430"], ["plain", "\u0427\u0438\u0441\u0442\u044B\u0439"], ["dots", "\u0422\u043E\u0447\u043A\u0438"], ["aurora", "\u0421\u0438\u044F\u043D\u0438\u0435"], ["stars", "\u0417\u0432\u0451\u0437\u0434\u044B"], ["rain", "\u0414\u043E\u0436\u0434\u044C"], ["waves", "\u0412\u043E\u043B\u043D\u044B"]],
  messageMotion: [["soft", "\u041F\u0440\u043E\u044F\u0432\u043B\u0435\u043D\u0438\u0435"], ["slide", "\u0412\u044B\u043B\u0435\u0442"], ["spring", "\u041F\u0440\u0443\u0436\u0438\u043D\u043A\u0430"], ["none", "\u0411\u0435\u0437 \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u0438"]],
  receipts: [["subtle", "\u041D\u0435\u0437\u0430\u043C\u0435\u0442\u043D\u044B\u0435"], ["classic", "\u041E\u0431\u044B\u0447\u043D\u044B\u0435"], ["bold", "\u0412\u044B\u0440\u0430\u0437\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0435"]],
  density: [["normal", "\u041E\u0431\u044B\u0447\u043D\u043E"], ["compact", "\u041A\u043E\u043C\u043F\u0430\u043A\u0442\u043D\u043E"]],
  mobileEnter: [["line", "\u041D\u043E\u0432\u0430\u044F \u0441\u0442\u0440\u043E\u043A\u0430"], ["send", "\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C"]],
  font: [[16, "\u041E\u0431\u044B\u0447\u043D\u044B\u0439"], [18, "\u041A\u0440\u0443\u043F\u043D\u044B\u0439"], [20, "\u0411\u043E\u043B\u044C\u0448\u043E\u0439"]]
};
var lookPresets = {
  oled: { name: "OLED", note: "\u0417\u0438\u043C\u043D\u0438\u0439 \u0444\u043E\u043D, \u0433\u043E\u043B\u0443\u0431\u044B\u0435 \u0437\u043D\u0430\u0447\u043A\u0438", values: { ...lookDefaults } },
  cosmos: { name: "\u041A\u043E\u0441\u043C\u043E\u0441", note: "\u0417\u0432\u0451\u0437\u0434\u044B, \u0441\u0438\u0440\u0435\u043D\u044C \u0438 \u043F\u043B\u0430\u0432\u043D\u044B\u0435 \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F", values: { skin: "cosmos", theme: "dark", accent: "violet", icons: "raised", bubbles: "round", sendIcon: "star", navStyle: "capsule", wall: "stars", messageMotion: "soft", receipts: "bold", mineColor: "#50417c" } },
  retro: { name: "\u0420\u0435\u0442\u0440\u043E", note: "\u041F\u0438\u043A\u0441\u0435\u043B\u044C\u043D\u044B\u0435 \u0437\u043D\u0430\u0447\u043A\u0438 \u0438 \u044F\u043D\u0442\u0430\u0440\u043D\u044B\u0435 \u0430\u043A\u0446\u0435\u043D\u0442\u044B", values: { skin: "retro", theme: "dark", accent: "gold", icons: "pixel", bubbles: "square", sendIcon: "rocket", navStyle: "solid", wall: "plain", messageMotion: "slide", receipts: "classic", mineColor: "#514219" } },
  paper: { name: "\u0411\u0443\u043C\u0430\u0433\u0430", note: "\u0421\u0432\u0435\u0442\u043B\u044B\u0439 \u0444\u043E\u043D \u0438 \u043B\u0451\u0433\u043A\u0438\u0435 \u043E\u0431\u043B\u0430\u0447\u043A\u0430", values: { skin: "paper", theme: "light", accent: "sky", icons: "thin", bubbles: "classic", sendIcon: "plane", navStyle: "capsule", wall: "plain", messageMotion: "spring", receipts: "subtle", mineColor: "#d9ebff" } }
};
var lookKey = (user, room2) => "appearance." + user + "." + room2;
var wallKey = (user, room2) => "background." + user + (room2 ? "." + room2 : "");
function readLook(read, user, room2) {
  const local = room2 && user ? read(lookKey(user, room2), {}) || {} : {};
  const result = {};
  for (const [key2, fallback] of Object.entries(lookDefaults)) {
    const raw = Object.hasOwn(local, key2) ? local[key2] : read(key2, fallback);
    result[key2] = lookChoices[key2] ? lookChoices[key2].some(([v]) => String(v) === String(raw)) ? raw : fallback : key2 === "skin" ? Object.hasOwn(lookPresets, raw) ? raw : fallback : key2 === "mineColor" ? /^#[0-9a-f]{6}$/i.test(raw) ? raw : null : key2 === "wallOpacity" ? Math.max(15, Math.min(100, Number(raw) || 85)) : raw;
  }
  const custom = user ? read(wallKey(user, room2), null) : null;
  result.image = custom || (user ? read(wallKey(user), null) : null);
  if (local.wall === "photo" || !Object.hasOwn(local, "wall") && read("wall") === "photo") result.wall = "photo";
  return result;
}
var sendSymbols = { arrow: "arrow-up", plane: "send", rocket: "rocket", star: "star" };
var pixelIcons = {
  "search": '<path d="M4 3h8v2h2v8h-2v2H4v-2H2V5h2ZM14 14h3v3h3v3h2v2h-4v-3h-3v-3h-2"/>',
  "mic": '<path d="M9 2h6v12H9ZM5 10v6h3v3h8v-3h3v-6M12 19v3m-4 0h8"/>',
  "smile": '<path d="M5 2h14v3h3v14h-3v3H5v-3H2V5h3ZM7 8v3m10-3v3M7 15v2h10v-2"/>',
  "messages-square": '<path d="M3 3h18v14H9l-6 5ZM7 8h10M7 12h7"/>',
  "settings-2": '<path d="M2 7h6m6 0h8M8 4h6v6H8ZM2 17h12m6 0h2m-8-3h6v6h-6Z"/>',
  "paperclip": '<path d="M8 18V5h3V2h7v3h3v13h-3v4H6v-4H3V7m9 0v10h4V6"/>',
  "video": '<path d="M2 5h13v14H2Zm13 5h3V7h4v10h-4v-3h-3"/>',
  "phone": '<path d="M2 2h6v6H5v3h3v3h3v3h5v-3h6v7H12v-3H8v-3H5v-3H2Z"/>',
  "arrow-up": '<path d="M12 22V2m-8 9h3V8h3V5h4v3h3v3h3"/>',
  "send": '<path d="M2 2h20v3h-3v3h-3v3h-3v3h-3v3H7v5l-3-7H2Zm2 13h8v7"/>',
  "star": '<path d="M10 2h4v5h3v2h5v5h-5v7h-5v-3H9v3H4v-7H2V9h5V7h3Z"/>',
  "circle-dot": '<path d="M5 2h14v3h3v14h-3v3H5v-3H2V5h3Zm4 6h6v8H9Z"/>'
};

// shared/staff.js
var adminRights = Object.freeze({ overview: 1, suggestions: 2, badges: 4, announcements: 8 });
var allAdminRights = Object.values(adminRights).reduce((mask, right) => mask | right, 0);
var staffBadges = Object.freeze({
  helper: ["sparkle", "\u041F\u043E\u043C\u043E\u0449\u043D\u0438\u043A"],
  creator: ["pen-line", "\u0410\u0432\u0442\u043E\u0440"],
  tester: ["settings", "\u0422\u0435\u0441\u0442\u0438\u0440\u043E\u0432\u0449\u0438\u043A"],
  community: ["heart", "\u0423\u0447\u0430\u0441\u0442\u043D\u0438\u043A \u0441\u043E\u043E\u0431\u0449\u0435\u0441\u0442\u0432\u0430"],
  pioneer: ["rocket", "\u041F\u0435\u0440\u0432\u043E\u043F\u0440\u043E\u0445\u043E\u0434\u0435\u0446"],
  developer: ["laptop", "\u0420\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u0447\u0438\u043A"],
  designer: ["palette", "\u0414\u0438\u0437\u0430\u0439\u043D\u0435\u0440"],
  builder: ["puzzle", "\u0421\u043E\u0437\u0434\u0430\u0442\u0435\u043B\u044C \u043F\u0440\u043E\u0435\u043A\u0442\u043E\u0432"],
  moderator: ["shield-check", "\u041C\u043E\u0434\u0435\u0440\u0430\u0442\u043E\u0440 \u0441\u043E\u043E\u0431\u0449\u0435\u0441\u0442\u0432\u0430"],
  curator: ["compass", "\u041A\u0443\u0440\u0430\u0442\u043E\u0440"],
  event: ["party-popper", "\u041E\u0440\u0433\u0430\u043D\u0438\u0437\u0430\u0442\u043E\u0440"],
  games: ["gamepad-2", "\u0418\u0433\u0440\u043E\u043A"],
  music: ["headphones", "\u041C\u0435\u043B\u043E\u043C\u0430\u043D"],
  idea: ["lightbulb", "\u0410\u0432\u0442\u043E\u0440 \u0438\u0434\u0435\u0438"],
  meticulous: ["search", "\u041D\u0430\u0448\u0451\u043B \u0431\u0430\u0433"],
  contributor: ["gem", "\u0412\u043A\u043B\u0430\u0434 \u0432 ssait"],
  veteran: ["medal", "\u0412\u0435\u0442\u0435\u0440\u0430\u043D"],
  star: ["star", "\u0417\u0432\u0435\u0437\u0434\u0430"],
  lightning: ["zap", "\u041C\u043E\u043B\u043D\u0438\u044F"],
  comet: ["orbit", "\u041A\u043E\u043C\u0435\u0442\u0430"],
  moon: ["moon", "\u041B\u0443\u043D\u0430"],
  flame: ["flame", "\u041E\u0433\u043E\u043D\u0451\u043A"],
  clover: ["clover", "\u041A\u043B\u0435\u0432\u0435\u0440"],
  pixel: ["blocks", "\u041F\u0438\u043A\u0441\u0435\u043B\u044C"],
  lucky: ["dice-5", "\u0423\u0434\u0430\u0447\u0430"],
  sleepy: ["bed", "\u0421\u043E\u043D\u044F"],
  satellite: ["satellite", "\u0421\u043F\u0443\u0442\u043D\u0438\u043A"],
  blueberry: ["cherry", "\u0427\u0435\u0440\u043D\u0438\u043A\u0430"],
  diamond: ["diamond", "\u0411\u0440\u0438\u043B\u043B\u0438\u0430\u043D\u0442"],
  explorer: ["telescope", "\u0418\u0441\u0441\u043B\u0435\u0434\u043E\u0432\u0430\u0442\u0435\u043B\u044C"],
  cinema: ["clapperboard", "\u041A\u0438\u043D\u043E\u043C\u0430\u043D"],
  captain: ["anchor", "\u041A\u0430\u043F\u0438\u0442\u0430\u043D"],
  fox: ["ss-fox", "\u041B\u0438\u0441"],
  cat: ["cat", "\u041A\u043E\u0442"],
  trophy: ["trophy", "\u0427\u0435\u043C\u043F\u0438\u043E\u043D"],
  crown: ["crown", "\u041A\u043E\u0440\u043E\u043D\u0430"],
  frog: ["ss-frog", "\u041B\u044F\u0433\u0443\u0448\u043A\u0430"],
  galaxy: ["orbit", "\u0413\u0430\u043B\u0430\u043A\u0442\u0438\u043A\u0430"],
  owl: ["ss-owl", "\u0421\u043E\u0432\u0430"],
  compass: ["navigation", "\u041D\u0430\u0432\u0438\u0433\u0430\u0442\u043E\u0440"],
  rainbow: ["rainbow", "\u0420\u0430\u0434\u0443\u0433\u0430"],
  shield: ["shield", "\u0417\u0430\u0449\u0438\u0442\u043D\u0438\u043A"],
  cherry: ["cherry", "\u0412\u0438\u0448\u043D\u044F"],
  headphones: ["mic", "\u0413\u043E\u043B\u043E\u0441 \u0441\u043E\u043E\u0431\u0449\u0435\u0441\u0442\u0432\u0430"]
});

// web/glyphs.json
var glyphs_default = { "ss-fox": '<path d="M2 3 9 7h6l7-4-1 12-9 7-9-7zM3 9l8 9h2l8-9M10 19l2-1 2 1"/>', "ss-frog": '<path d="M4 10a4 4 0 1 1 7-3h2a4 4 0 1 1 7 3c5 7-1 11-8 11S-1 17 4 10Z"/><path d="M7 7h.01M17 7h.01M7 14q5 5 10 0"/>', "ss-owl": '<path d="M3 3l5 2q4-1 8 0l5-2v10q-1 8-9 9-8-1-9-9ZM10 15l2 2 2-2"/><circle cx="8" cy="10" r="3"/><circle cx="16" cy="10" r="3"/>', "ss-bear": '<path d="M4 10a4 4 0 1 1 6-5h4a4 4 0 1 1 6 5c4 7-1 12-8 12S0 17 4 10ZM8 11h.01M16 11h.01M11 16h2"/><ellipse cx="12" cy="17" rx="4" ry="3"/>', "ss-board": '<path d="M2 9q1 3 4 3h12q3 0 4-3"/><circle cx="7" cy="16" r="1.5"/><circle cx="17" cy="16" r="1.5"/>', "ss-ball": '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2v20M5 5q8 7 0 14M19 5q-8 7 0 14"/>', "ss-clap": '<path d="M3 14 9 8l3 3 5-5a1.5 1.5 0 0 1 2 2l-5 5 5-5a1.5 1.5 0 0 1 2 2l-5 5 2-2a1.5 1.5 0 0 1 2 2l-4 4q-5 5-9 0zM9 2v2M3 5l2 2M14 3l-1 2"/>', "ss-tear": '<circle cx="12" cy="12" r="10"/><path d="M8 9h.01M16 9h.01M9 17q3-4 6 0M6 12v2"/>', "ss-wow": '<circle cx="12" cy="12" r="10"/><path d="M8 9h.01M16 9h.01"/><ellipse cx="12" cy="15" rx="2" ry="3"/>', "ss-hundred": '<path d="m2 8 3-3v10M3 19l18-1"/><ellipse cx="10.5" cy="10" rx="2.5" ry="5"/><ellipse cx="19" cy="10" rx="2.5" ry="5"/>', activity: '<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" />', anchor: '<path d="M12 22V8" /> <path d="M5 12H2a10 10 0 0 0 20 0h-3" /> <circle cx="12" cy="5" r="3" />', "app-window": '<rect x="2" y="4" width="20" height="16" rx="2" /> <path d="M10 4v4" /> <path d="M2 8h20" /> <path d="M6 4v4" />', archive: '<rect width="20" height="5" x="2" y="3" rx="1" /> <path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" /> <path d="M10 12h4" />', "arrow-down-left": '<path d="M17 7 7 17" /> <path d="M17 17H7V7" />', "arrow-down": '<path d="M12 5v14" /> <path d="m19 12-7 7-7-7" />', "arrow-left": '<path d="m12 19-7-7 7-7" /> <path d="M19 12H5" />', "arrow-right": '<path d="M5 12h14" /> <path d="m12 5 7 7-7 7" />', "arrow-up-right": '<path d="M7 7h10v10" /> <path d="M7 17 17 7" />', "arrow-up": '<path d="m5 12 7-7 7 7" /> <path d="M12 19V5" />', "at-sign": '<circle cx="12" cy="12" r="4" /> <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8" />', "audio-lines": '<path d="M2 10v3" /> <path d="M6 6v11" /> <path d="M10 3v18" /> <path d="M14 8v7" /> <path d="M18 5v13" /> <path d="M22 10v3" />', award: '<path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" /> <circle cx="12" cy="8" r="6" />', badge: '<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" />', ban: '<path d="M4.929 4.929 19.07 19.071" /> <circle cx="12" cy="12" r="10" />', bed: '<path d="M2 4v16" /> <path d="M2 8h18a2 2 0 0 1 2 2v10" /> <path d="M2 17h20" /> <path d="M6 8v9" />', "bell-off": '<path d="M10.268 21a2 2 0 0 0 3.464 0" /> <path d="M17 17H4a1 1 0 0 1-.74-1.673C4.59 13.956 6 12.499 6 8a6 6 0 0 1 .258-1.742" /> <path d="m2 2 20 20" /> <path d="M8.668 3.01A6 6 0 0 1 18 8c0 2.687.77 4.653 1.707 6.05" />', bell: '<path d="M10.268 21a2 2 0 0 0 3.464 0" /> <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />', "biceps-flexed": '<path d="M12.409 13.017A5 5 0 0 1 22 15c0 3.866-4 7-9 7-4.077 0-8.153-.82-10.371-2.462-.426-.316-.631-.832-.62-1.362C2.118 12.723 2.627 2 10 2a3 3 0 0 1 3 3 2 2 0 0 1-2 2c-1.105 0-1.64-.444-2-1" /> <path d="M15 14a5 5 0 0 0-7.584 2" /> <path d="M9.964 6.825C8.019 7.977 9.5 13 8 15" />', bike: '<circle cx="18.5" cy="17.5" r="3.5" /> <circle cx="5.5" cy="17.5" r="3.5" /> <circle cx="15" cy="5" r="1" /> <path d="M12 17.5V14l-3-3 4-3 2 3h2" />', bird: '<path d="M16 7h.01" /> <path d="M3.4 18H12a8 8 0 0 0 8-8V7a4 4 0 0 0-7.28-2.3L2 20" /> <path d="m20 7 2 .5-2 .5" /> <path d="M10 18v3" /> <path d="M14 17.75V21" /> <path d="M7 18a6 6 0 0 0 3.84-10.61" />', blocks: '<path d="M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2" /> <rect x="14" y="2" width="8" height="8" rx="1" />', bold: '<path d="M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8" />', bomb: '<circle cx="11" cy="13" r="9" /> <path d="M14.35 4.65 16.3 2.7a2.41 2.41 0 0 1 3.4 0l1.6 1.6a2.4 2.4 0 0 1 0 3.4l-1.95 1.95" /> <path d="m22 2-1.5 1.5" />', "bookmark-check": '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z" /> <path d="m9 10 2 2 4-4" />', bookmark: '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />', bot: '<path d="M12 8V4H8" /> <rect width="16" height="12" x="4" y="8" rx="2" /> <path d="M2 14h2" /> <path d="M20 14h2" /> <path d="M15 13v2" /> <path d="M9 13v2" />', brain: '<path d="M12 18V5" /> <path d="M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4" /> <path d="M17.598 6.5A3 3 0 1 0 12 5a3 3 0 1 0-5.598 1.5" /> <path d="M17.997 5.125a4 4 0 0 1 2.526 5.77" /> <path d="M18 18a4 4 0 0 0 2-7.464" /> <path d="M19.967 17.483A4 4 0 1 1 12 18a4 4 0 1 1-7.967-.517" /> <path d="M6 18a4 4 0 0 1-2-7.464" /> <path d="M6.003 5.125a4 4 0 0 0-2.526 5.77" />', bubbles: '<path d="M7.2 14.8a2 2 0 0 1 2 2" /> <circle cx="18.5" cy="8.5" r="3.5" /> <circle cx="7.5" cy="16.5" r="5.5" /> <circle cx="7.5" cy="4.5" r="2.5" />', "cake-slice": '<path d="M16 13H3" /> <path d="M16 17H3" /> <path d="m7.2 7.9-3.388 2.5A2 2 0 0 0 3 12.01V20a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-8.654c0-2-2.44-6.026-6.44-8.026a1 1 0 0 0-1.082.057L10.4 5.6" /> <circle cx="9" cy="7" r="2" />', "calendar-clock": '<path d="M16 14v2.2l1.6 1" /> <path d="M16 2v4" /> <path d="M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5" /> <path d="M3 10h5" /> <path d="M8 2v4" /> <circle cx="16" cy="16" r="6" />', camera: '<path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z" /> <circle cx="12" cy="13" r="3" />', cat: '<path d="M12 5c.67 0 1.35.09 2 .26 1.78-2 5.03-2.84 6.42-2.26 1.4.58-.42 7-.42 7 .57 1.07 1 2.24 1 3.44C21 17.9 16.97 21 12 21s-9-3-9-7.56c0-1.25.5-2.4 1-3.44 0 0-1.89-6.42-.5-7 1.39-.58 4.72.23 6.5 2.23A9.04 9.04 0 0 1 12 5Z" /> <path d="M8 14v.5" /> <path d="M16 14v.5" /> <path d="M11.25 16.25h1.5L12 17l-.75-.75Z" />', "chart-no-axes-column": '<path d="M5 21v-6" /> <path d="M12 21V3" /> <path d="M19 21V9" />', "check-check": '<path d="M18 6 7 17l-5-5" /> <path d="m22 10-7.5 7.5L13 16" />', check: '<path d="M20 6 9 17l-5-5" />', cherry: '<path d="M2 17a5 5 0 0 0 10 0c0-2.76-2.5-5-5-3-2.5-2-5 .24-5 3Z" /> <path d="M12 17a5 5 0 0 0 10 0c0-2.76-2.5-5-5-3-2.5-2-5 .24-5 3Z" /> <path d="M7 14c3.22-2.91 4.29-8.75 5-12 1.66 2.38 4.94 9 5 12" /> <path d="M22 9c-4.29 0-7.14-2.33-10-7 5.71 0 10 4.67 10 7Z" />', "chevron-down": '<path d="m6 9 6 6 6-6" />', "chevron-left": '<path d="m15 18-6-6 6-6" />', "chevron-right": '<path d="m9 18 6-6-6-6" />', "chevron-up": '<path d="m18 15-6-6-6 6" />', "circle-check": '<circle cx="12" cy="12" r="10" /> <path d="m9 12 2 2 4-4" />', "circle-dot": '<circle cx="12" cy="12" r="10" /> <circle cx="12" cy="12" r="1" />', "circle-play": '<path d="M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z" /> <circle cx="12" cy="12" r="10" />', "circle-plus": '<circle cx="12" cy="12" r="10" /> <path d="M8 12h8" /> <path d="M12 8v8" />', "circle-question-mark": '<circle cx="12" cy="12" r="10" /> <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /> <path d="M12 17h.01" />', "circle-slash": '<circle cx="12" cy="12" r="10" /> <line x1="9" x2="15" y1="15" y2="9" />', circle: '<circle cx="12" cy="12" r="10" />', clapperboard: '<path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z" /> <path d="m6.2 5.3 3.1 3.9" /> <path d="m12.4 3.4 3.1 4" /> <path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />', "clock-3": '<path d="M12 6v6h4" /> <circle cx="12" cy="12" r="10" />', clock: '<path d="M12 6v6l4 2" /> <circle cx="12" cy="12" r="10" />', "cloud-rain": '<path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" /> <path d="M16 14v6" /> <path d="M8 14v6" /> <path d="M12 16v6" />', cloud: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />', clover: '<path d="M16.17 7.83 2 22" /> <path d="M4.02 12a2.827 2.827 0 1 1 3.81-4.17A2.827 2.827 0 1 1 12 4.02a2.827 2.827 0 1 1 4.17 3.81A2.827 2.827 0 1 1 19.98 12a2.827 2.827 0 1 1-3.81 4.17A2.827 2.827 0 1 1 12 19.98a2.827 2.827 0 1 1-4.17-3.81A1 1 0 1 1 4 12" /> <path d="m7.83 7.83 8.34 8.34" />', coffee: '<path d="M10 2v2" /> <path d="M14 2v2" /> <path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1" /> <path d="M6 2v2" />', coins: '<circle cx="8" cy="8" r="6" /> <path d="M18.09 10.37A6 6 0 1 1 10.34 18" /> <path d="M7 6h1v4" /> <path d="m16.71 13.88.7.71-2.82 2.82" />', compass: '<path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z" /> <circle cx="12" cy="12" r="10" />', "contact-round": '<path d="M16 2v2" /> <path d="M17.915 22a6 6 0 0 0-12 0" /> <path d="M8 2v2" /> <circle cx="12" cy="12" r="4" /> <rect x="3" y="4" width="18" height="18" rx="2" />', contact: '<path d="M16 2v2" /> <path d="M7 22v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2" /> <path d="M8 2v2" /> <circle cx="12" cy="11" r="3" /> <rect x="3" y="4" width="18" height="18" rx="2" />', copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2" /> <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />', cross: '<path d="M4 9a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h4a1 1 0 0 1 1 1v4a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-4a1 1 0 0 1 1-1h4a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-4a1 1 0 0 1-1-1V4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4a1 1 0 0 1-1 1z" />', crown: '<path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z" /> <path d="M5 21h14" />', delete: '<path d="M10 5a2 2 0 0 0-1.344.519l-6.328 5.74a1 1 0 0 0 0 1.481l6.328 5.741A2 2 0 0 0 10 19h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z" /> <path d="m12 9 6 6" /> <path d="m18 9-6 6" />', diamond: '<path d="M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41l-7.59-7.59a2.41 2.41 0 0 0-3.41 0Z" />', "dice-5": '<rect width="18" height="18" x="3" y="3" rx="2" ry="2" /> <path d="M16 8h.01" /> <path d="M8 8h.01" /> <path d="M8 16h.01" /> <path d="M16 16h.01" /> <path d="M12 12h.01" />', dock: '<path d="M2 8h20" /> <rect width="20" height="16" x="2" y="4" rx="2" /> <path d="M6 16h12" />', download: '<path d="M12 15V3" /> <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /> <path d="m7 10 5 5 5-5" />', drama: '<path d="M10 11h.01" /> <path d="M14 6h.01" /> <path d="M18 6h.01" /> <path d="M6.5 13.1h.01" /> <path d="M22 5c0 9-4 12-6 12s-6-3-6-12c0-2 2-3 6-3s6 1 6 3" /> <path d="M17.4 9.9c-.8.8-2 .8-2.8 0" /> <path d="M10.1 7.1C9 7.2 7.7 7.7 6 8.6c-3.5 2-4.7 3.9-3.7 5.6 4.5 7.8 9.5 8.4 11.2 7.4.9-.5 1.9-2.1 1.9-4.7" /> <path d="M9.1 16.5c.3-1.1 1.4-1.7 2.4-1.4" />', droplets: '<path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z" /> <path d="M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97" />', edit: '<path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /> <path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z" />', "ellipsis-vertical": '<circle cx="12" cy="12" r="1" /> <circle cx="12" cy="5" r="1" /> <circle cx="12" cy="19" r="1" />', ellipsis: '<circle cx="12" cy="12" r="1" /> <circle cx="19" cy="12" r="1" /> <circle cx="5" cy="12" r="1" />', eraser: '<path d="M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21" /> <path d="m5.082 11.09 8.828 8.828" />', expand: '<path d="m15 15 6 6" /> <path d="m15 9 6-6" /> <path d="M21 16v5h-5" /> <path d="M21 8V3h-5" /> <path d="M3 16v5h5" /> <path d="m3 21 6-6" /> <path d="M3 8V3h5" /> <path d="M9 9 3 3" />', "eye-off": '<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" /> <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" /> <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" /> <path d="m2 2 20 20" />', eye: '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" /> <circle cx="12" cy="12" r="3" />', "file-down": '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" /> <path d="M14 2v4a2 2 0 0 0 2 2h4" /> <path d="M12 18v-6" /> <path d="m9 15 3 3 3-3" />', file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" /> <path d="M14 2v4a2 2 0 0 0 2 2h4" />', files: '<path d="M15 2a2 2 0 0 1 1.414.586l4 4A2 2 0 0 1 21 8v7a2 2 0 0 1-2 2h-8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" /> <path d="M15 2v4a2 2 0 0 0 2 2h4" /> <path d="M5 7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 1.732-1" />', filter: '<path d="M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z" />', flag: '<path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528" />', flame: '<path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4" />', "flower-2": '<path d="M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1" /> <circle cx="12" cy="8" r="2" /> <path d="M12 10v12" /> <path d="M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z" /> <path d="M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z" />', flower: '<circle cx="12" cy="12" r="3" /> <path d="M12 16.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 1 1 12 7.5a4.5 4.5 0 1 1 4.5 4.5 4.5 4.5 0 1 1-4.5 4.5" /> <path d="M12 7.5V9" /> <path d="M7.5 12H9" /> <path d="M16.5 12H15" /> <path d="M12 16.5V15" /> <path d="m8 8 1.88 1.88" /> <path d="M14.12 9.88 16 8" /> <path d="m8 16 1.88-1.88" /> <path d="M14.12 14.12 16 16" />', folder: '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />', forward: '<path d="m15 17 5-5-5-5" /> <path d="M4 18v-2a4 4 0 0 1 4-4h12" />', frame: '<line x1="22" x2="2" y1="6" y2="6" /> <line x1="22" x2="2" y1="18" y2="18" /> <line x1="6" x2="6" y1="2" y2="22" /> <line x1="18" x2="18" y1="2" y2="22" />', "gamepad-2": '<line x1="6" x2="10" y1="11" y2="11" /> <line x1="8" x2="8" y1="9" y2="13" /> <line x1="15" x2="15.01" y1="12" y2="12" /> <line x1="18" x2="18.01" y1="10" y2="10" /> <path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z" />', gem: '<path d="M10.5 3 8 9l4 13 4-13-2.5-6" /> <path d="M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z" /> <path d="M2 9h20" />', ghost: '<path d="M9 10h.01" /> <path d="M15 10h.01" /> <path d="M12 2a8 8 0 0 0-8 8v12l3-3 2.5 2.5L12 19l2.5 2.5L17 19l3 3V10a8 8 0 0 0-8-8z" />', gift: '<rect x="3" y="8" width="18" height="4" rx="1" /> <path d="M12 8v13" /> <path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" /> <path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5" />', "glass-water": '<path d="M5.116 4.104A1 1 0 0 1 6.11 3h11.78a1 1 0 0 1 .994 1.105L17.19 20.21A2 2 0 0 1 15.2 22H8.8a2 2 0 0 1-2-1.79z" /> <path d="M6 12a5 5 0 0 1 6 0 5 5 0 0 0 6 0" />', glasses: '<circle cx="6" cy="15" r="4" /> <circle cx="18" cy="15" r="4" /> <path d="M14 15a2 2 0 0 0-2-2 2 2 0 0 0-2 2" /> <path d="M2.5 13 5 7c.7-1.3 1.4-2 3-2" /> <path d="M21.5 13 19 7c-.7-1.3-1.5-2-3-2" />', globe: '<circle cx="12" cy="12" r="10" /> <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /> <path d="M2 12h20" />', "grid-2x2": '<path d="M12 3v18" /> <path d="M3 12h18" /> <rect x="3" y="3" width="18" height="18" rx="2" />', "grid-3x3": '<rect width="18" height="18" x="3" y="3" rx="2" /> <path d="M3 9h18" /> <path d="M3 15h18" /> <path d="M9 3v18" /> <path d="M15 3v18" />', group: '<path d="M3 7V5c0-1.1.9-2 2-2h2" /> <path d="M17 3h2c1.1 0 2 .9 2 2v2" /> <path d="M21 17v2c0 1.1-.9 2-2 2h-2" /> <path d="M7 21H5c-1.1 0-2-.9-2-2v-2" /> <rect width="7" height="5" x="7" y="7" rx="1" /> <rect width="7" height="5" x="10" y="12" rx="1" />', "hand-heart": '<path d="M11 14h2a2 2 0 0 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16" /> <path d="m14.45 13.39 5.05-4.694C20.196 8 21 6.85 21 5.75a2.75 2.75 0 0 0-4.797-1.837.276.276 0 0 1-.406 0A2.75 2.75 0 0 0 11 5.75c0 1.2.802 2.248 1.5 2.946L16 11.95" /> <path d="m2 15 6 6" /> <path d="m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a1 1 0 0 0-2.75-2.91" />', "hand-metal": '<path d="M18 12.5V10a2 2 0 0 0-2-2a2 2 0 0 0-2 2v1.4" /> <path d="M14 11V9a2 2 0 1 0-4 0v2" /> <path d="M10 10.5V5a2 2 0 1 0-4 0v9" /> <path d="m7 15-1.76-1.76a2 2 0 0 0-2.83 2.82l3.6 3.6C7.5 21.14 9.2 22 12 22h2a8 8 0 0 0 8-8V7a2 2 0 1 0-4 0v5" />', hand: '<path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2" /> <path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2" /> <path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8" /> <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />', handshake: '<path d="m11 17 2 2a1 1 0 1 0 3-3" /> <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" /> <path d="m21 3 1 11h-2" /> <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" /> <path d="M3 4h8" />', hash: '<line x1="4" x2="20" y1="9" y2="9" /> <line x1="4" x2="20" y1="15" y2="15" /> <line x1="10" x2="8" y1="3" y2="21" /> <line x1="16" x2="14" y1="3" y2="21" />', headphones: '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" />', "heart-crack": '<path d="M12.409 5.824c-.702.792-1.15 1.496-1.415 2.166l2.153 2.156a.5.5 0 0 1 0 .707l-2.293 2.293a.5.5 0 0 0 0 .707L12 15" /> <path d="M13.508 20.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5a5.5 5.5 0 0 1 9.591-3.677.6.6 0 0 0 .818.001A5.5 5.5 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5z" />', "heart-handshake": '<path d="M19.414 14.414C21 12.828 22 11.5 22 9.5a5.5 5.5 0 0 0-9.591-3.676.6.6 0 0 1-.818.001A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.535 5.362a2 2 0 0 0 2.879.052 2.12 2.12 0 0 0-.004-3 2.124 2.124 0 1 0 3-3 2.124 2.124 0 0 0 3.004 0 2 2 0 0 0 0-2.828l-1.881-1.882a2.41 2.41 0 0 0-3.409 0l-1.71 1.71a2 2 0 0 1-2.828 0 2 2 0 0 1 0-2.828l2.823-2.762" />', "heart-plus": '<path d="m14.479 19.374-.971.939a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5a5.2 5.2 0 0 1-.219 1.49" /> <path d="M15 15h6" /> <path d="M18 12v6" />', "heart-pulse": '<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" /> <path d="M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27" />', heart: '<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />', history: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /> <path d="M3 3v5h5" /> <path d="M12 7v5l4 2" />', home: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" /> <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />', hourglass: '<path d="M5 22h14" /> <path d="M5 2h14" /> <path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22" /> <path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2" />', image: '<rect width="18" height="18" x="3" y="3" rx="2" ry="2" /> <circle cx="9" cy="9" r="2" /> <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />', images: '<path d="m22 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16" /> <path d="M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2" /> <circle cx="13" cy="7" r="1" fill="currentColor" /> <rect x="8" y="2" width="14" height="14" rx="2" />', inbox: '<polyline points="22 12 16 12 14 15 10 15 8 12 2 12" /> <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />', info: '<circle cx="12" cy="12" r="10" /> <path d="M12 16v-4" /> <path d="M12 8h.01" />', "key-round": '<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" /> <circle cx="16.5" cy="7.5" r=".5" fill="currentColor" />', key: '<path d="m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4" /> <path d="m21 2-9.6 9.6" /> <circle cx="7.5" cy="15.5" r="5.5" />', keyboard: '<path d="M10 8h.01" /> <path d="M12 12h.01" /> <path d="M14 8h.01" /> <path d="M16 12h.01" /> <path d="M18 8h.01" /> <path d="M6 8h.01" /> <path d="M7 16h10" /> <path d="M8 12h.01" /> <rect width="20" height="16" x="2" y="4" rx="2" />', landmark: '<path d="M10 18v-7" /> <path d="M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949z" /> <path d="M14 18v-7" /> <path d="M18 18v-7" /> <path d="M3 22h18" /> <path d="M6 18v-7" />', laptop: '<path d="M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z" /> <path d="M20.054 15.987H3.946" />', laugh: '<circle cx="12" cy="12" r="10" /> <path d="M18 13a6 6 0 0 1-6 5 6 6 0 0 1-6-5h12Z" /> <line x1="9" x2="9.01" y1="9" y2="9" /> <line x1="15" x2="15.01" y1="9" y2="9" />', layers: '<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" /> <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" /> <path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" />', "library-big": '<rect width="8" height="18" x="3" y="3" rx="1" /> <path d="M7 3v18" /> <path d="M20.4 18.9c.2.5-.1 1.1-.6 1.3l-1.9.7c-.5.2-1.1-.1-1.3-.6L11.1 5.1c-.2-.5.1-1.1.6-1.3l1.9-.7c.5-.2 1.1.1 1.3.6Z" />', library: '<path d="m16 6 4 14" /> <path d="M12 6v14" /> <path d="M8 8v12" /> <path d="M4 4v16" />', lightbulb: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" /> <path d="M9 18h6" /> <path d="M10 22h4" />', link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" /> <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />', list: '<path d="M3 5h.01" /> <path d="M3 12h.01" /> <path d="M3 19h.01" /> <path d="M8 5h13" /> <path d="M8 12h13" /> <path d="M8 19h13" />', "loader-circle": '<path d="M21 12a9 9 0 1 1-6.219-8.56" />', "lock-keyhole": '<circle cx="12" cy="16" r="1" /> <rect x="3" y="10" width="18" height="12" rx="2" /> <path d="M7 10V7a5 5 0 0 1 10 0v3" />', "log-out": '<path d="m16 17 5-5-5-5" /> <path d="M21 12H9" /> <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />', "map-pin": '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" /> <circle cx="12" cy="10" r="3" />', map: '<path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z" /> <path d="M15 5.764v15" /> <path d="M9 3.236v15" />', "maximize-2": '<path d="M15 3h6v6" /> <path d="m21 3-7 7" /> <path d="m3 21 7-7" /> <path d="M9 21H3v-6" />', maximize: '<path d="M8 3H5a2 2 0 0 0-2 2v3" /> <path d="M21 8V5a2 2 0 0 0-2-2h-3" /> <path d="M3 16v3a2 2 0 0 0 2 2h3" /> <path d="M16 21h3a2 2 0 0 0 2-2v-3" />', medal: '<path d="M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15" /> <path d="M11 12 5.12 2.2" /> <path d="m13 12 5.88-9.8" /> <path d="M8 7h8" /> <circle cx="12" cy="17" r="5" /> <path d="M12 18v-2h-.5" />', megaphone: '<path d="M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" /> <path d="M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14" /> <path d="M8 6v8" />', menu: '<path d="M4 5h16" /> <path d="M4 12h16" /> <path d="M4 19h16" />', "message-circle-more": '<path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" /> <path d="M8 12h.01" /> <path d="M12 12h.01" /> <path d="M16 12h.01" />', "message-circle-plus": '<path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" /> <path d="M8 12h8" /> <path d="M12 8v8" />', "message-circle": '<path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />', "message-square": '<path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />', "messages-square": '<path d="M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" /> <path d="M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1" />', "mic-off": '<path d="M12 19v3" /> <path d="M15 9.34V5a3 3 0 0 0-5.68-1.33" /> <path d="M16.95 16.95A7 7 0 0 1 5 12v-2" /> <path d="M18.89 13.23A7 7 0 0 0 19 12v-2" /> <path d="m2 2 20 20" /> <path d="M9 9v3a3 3 0 0 0 5.12 2.12" />', mic: '<path d="M12 19v3" /> <path d="M19 10v2a7 7 0 0 1-14 0v-2" /> <rect x="9" y="2" width="6" height="13" rx="3" />', "minimize-2": '<path d="m14 10 7-7" /> <path d="M20 10h-6V4" /> <path d="m3 21 7-7" /> <path d="M4 14h6v6" />', "monitor-down": '<path d="M12 13V7" /> <path d="m15 10-3 3-3-3" /> <rect width="20" height="14" x="2" y="3" rx="2" /> <path d="M12 17v4" /> <path d="M8 21h8" />', "monitor-smartphone": '<path d="M18 8V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h8" /> <path d="M10 19v-3.96 3.15" /> <path d="M7 19h5" /> <rect width="6" height="10" x="16" y="12" rx="2" />', monitor: '<rect width="20" height="14" x="2" y="3" rx="2" /> <line x1="8" x2="16" y1="21" y2="21" /> <line x1="12" x2="12" y1="17" y2="21" />', moon: '<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />', mountain: '<path d="m8 3 4 8 5-5 5 15H2L8 3z" />', music: '<path d="M9 18V5l12-2v13" /> <circle cx="6" cy="18" r="3" /> <circle cx="18" cy="16" r="3" />', navigation: '<polygon points="3 11 22 2 13 21 11 13 3 11" />', network: '<rect x="16" y="16" width="6" height="6" rx="1" /> <rect x="2" y="16" width="6" height="6" rx="1" /> <rect x="9" y="2" width="6" height="6" rx="1" /> <path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3" /> <path d="M12 12V8" />', orbit: '<path d="M20.341 6.484A10 10 0 0 1 10.266 21.85" /> <path d="M3.659 17.516A10 10 0 0 1 13.74 2.152" /> <circle cx="12" cy="12" r="3" /> <circle cx="19" cy="5" r="2" /> <circle cx="5" cy="19" r="2" />', "package-check": '<path d="m16 16 2 2 4-4" /> <path d="M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14" /> <path d="m7.5 4.27 9 5.15" /> <polyline points="3.29 7 12 12 20.71 7" /> <line x1="12" x2="12" y1="22" y2="12" />', paintbrush: '<path d="m14.622 17.897-10.68-2.913" /> <path d="M18.376 2.622a1 1 0 1 1 3.002 3.002L17.36 9.643a.5.5 0 0 0 0 .707l.944.944a2.41 2.41 0 0 1 0 3.408l-.944.944a.5.5 0 0 1-.707 0L8.354 7.348a.5.5 0 0 1 0-.707l.944-.944a2.41 2.41 0 0 1 3.408 0l.944.944a.5.5 0 0 0 .707 0z" /> <path d="M9 8c-1.804 2.71-3.97 3.46-6.583 3.948a.507.507 0 0 0-.302.819l7.32 8.883a1 1 0 0 0 1.185.204C12.735 20.405 16 16.792 16 15" />', palette: '<path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z" /> <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" /> <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" /> <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" /> <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />', panda: '<path d="M11.25 17.25h1.5L12 18z" /> <path d="m15 12 2 2" /> <path d="M18 6.5a.5.5 0 0 0-.5-.5" /> <path d="M20.69 9.67a4.5 4.5 0 1 0-7.04-5.5 8.35 8.35 0 0 0-3.3 0 4.5 4.5 0 1 0-7.04 5.5C2.49 11.2 2 12.88 2 14.5 2 19.47 6.48 22 12 22s10-2.53 10-7.5c0-1.62-.48-3.3-1.3-4.83" /> <path d="M6 6.5a.495.495 0 0 1 .5-.5" /> <path d="m9 12-2 2" />', paperclip: '<path d="m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551" />', "party-popper": '<path d="M5.8 11.3 2 22l10.7-3.79" /> <path d="M4 3h.01" /> <path d="M22 8h.01" /> <path d="M15 2h.01" /> <path d="M22 20h.01" /> <path d="m22 2-2.24.75a2.9 2.9 0 0 0-1.96 3.12c.1.86-.57 1.63-1.45 1.63h-.38c-.86 0-1.6.6-1.76 1.44L14 10" /> <path d="m22 13-.82-.33c-.86-.34-1.82.2-1.98 1.11c-.11.7-.72 1.22-1.43 1.22H17" /> <path d="m11 2 .33.82c.34.86-.2 1.82-1.11 1.98C9.52 4.9 9 5.52 9 6.23V7" /> <path d="M11 13c1.93 1.93 2.83 4.17 2 5-.83.83-3.07-.07-5-2-1.93-1.93-2.83-4.17-2-5 .83-.83 3.07.07 5 2Z" />', pause: '<rect x="14" y="3" width="5" height="18" rx="1" /> <rect x="5" y="3" width="5" height="18" rx="1" />', "paw-print": '<circle cx="11" cy="4" r="2" /> <circle cx="18" cy="8" r="2" /> <circle cx="20" cy="16" r="2" /> <path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z" />', "pen-line": '<path d="M13 21h8" /> <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />', pen: '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />', pencil: '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" /> <path d="m15 5 4 4" />', "phone-call": '<path d="M13 2a9 9 0 0 1 9 9" /> <path d="M13 6a5 5 0 0 1 5 5" /> <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />', "phone-missed": '<path d="m16 2 6 6" /> <path d="m22 2-6 6" /> <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />', "phone-off": '<path d="M10.1 13.9a14 14 0 0 0 3.732 2.668 1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2 18 18 0 0 1-12.728-5.272" /> <path d="M22 2 2 22" /> <path d="M4.76 13.582A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 .244.473" />', phone: '<path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />', pin: '<path d="M12 17v5" /> <path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z" />', pizza: '<path d="m12 14-1 1" /> <path d="m13.75 18.25-1.25 1.42" /> <path d="M17.775 5.654a15.68 15.68 0 0 0-12.121 12.12" /> <path d="M18.8 9.3a1 1 0 0 0 2.1 7.7" /> <path d="M21.964 20.732a1 1 0 0 1-1.232 1.232l-18-5a1 1 0 0 1-.695-1.232A19.68 19.68 0 0 1 15.732 2.037a1 1 0 0 1 1.232.695z" />', plane: '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />', play: '<path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />', plus: '<path d="M5 12h14" /> <path d="M12 5v14" />', popcorn: '<path d="M18 8a2 2 0 0 0 0-4 2 2 0 0 0-4 0 2 2 0 0 0-4 0 2 2 0 0 0-4 0 2 2 0 0 0 0 4" /> <path d="M10 22 9 8" /> <path d="m14 22 1-14" /> <path d="M20 8c.5 0 .9.4.8 1l-2.6 12c-.1.5-.7 1-1.2 1H7c-.6 0-1.1-.4-1.2-1L3.2 9c-.1-.6.3-1 .8-1Z" />', puzzle: '<path d="M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z" />', "qr-code": '<rect width="5" height="5" x="3" y="3" rx="1" /> <rect width="5" height="5" x="16" y="3" rx="1" /> <rect width="5" height="5" x="3" y="16" rx="1" /> <path d="M21 16h-3a2 2 0 0 0-2 2v3" /> <path d="M21 21v.01" /> <path d="M12 7v3a2 2 0 0 1-2 2H7" /> <path d="M3 12h.01" /> <path d="M12 3h.01" /> <path d="M12 16v.01" /> <path d="M16 12h1" /> <path d="M21 12v.01" /> <path d="M12 21v-1" />', quote: '<path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" /> <path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />', radio: '<path d="M16.247 7.761a6 6 0 0 1 0 8.478" /> <path d="M19.075 4.933a10 10 0 0 1 0 14.134" /> <path d="M4.925 19.067a10 10 0 0 1 0-14.134" /> <path d="M7.753 16.239a6 6 0 0 1 0-8.478" /> <circle cx="12" cy="12" r="2" />', rainbow: '<path d="M22 17a10 10 0 0 0-20 0" /> <path d="M6 17a6 6 0 0 1 12 0" /> <path d="M10 17a2 2 0 0 1 4 0" />', "refresh-cw": '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" /> <path d="M21 3v5h-5" /> <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" /> <path d="M8 16H3v5" />', repeat: '<path d="m17 2 4 4-4 4" /> <path d="M3 11v-1a4 4 0 0 1 4-4h14" /> <path d="m7 22-4-4 4-4" /> <path d="M21 13v1a4 4 0 0 1-4 4H3" />', reply: '<path d="M20 18v-2a4 4 0 0 0-4-4H4" /> <path d="m9 17-5-5 5-5" />', rocket: '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" /> <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" /> <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" /> <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />', rose: '<path d="M17 10h-1a4 4 0 1 1 4-4v.534" /> <path d="M17 6h1a4 4 0 0 1 1.42 7.74l-2.29.87a6 6 0 0 1-5.339-10.68l2.069-1.31" /> <path d="M4.5 17c2.8-.5 4.4 0 5.5.8s1.8 2.2 2.3 3.7c-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2" /> <path d="M9.77 12C4 15 2 22 2 22" /> <circle cx="17" cy="8" r="2" />', "rotate-ccw": '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /> <path d="M3 3v5h5" />', route: '<circle cx="6" cy="19" r="3" /> <path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15" /> <circle cx="18" cy="5" r="3" />', satellite: '<path d="m13.5 6.5-3.148-3.148a1.205 1.205 0 0 0-1.704 0L6.352 5.648a1.205 1.205 0 0 0 0 1.704L9.5 10.5" /> <path d="M16.5 7.5 19 5" /> <path d="m17.5 10.5 3.148 3.148a1.205 1.205 0 0 1 0 1.704l-2.296 2.296a1.205 1.205 0 0 1-1.704 0L13.5 14.5" /> <path d="M9 21a6 6 0 0 0-6-6" /> <path d="M9.352 10.648a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l4.296-4.296a1.205 1.205 0 0 0 0-1.704l-2.296-2.296a1.205 1.205 0 0 0-1.704 0z" />', save: '<path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" /> <path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7" /> <path d="M7 3v4a1 1 0 0 0 1 1h7" />', "scan-face": '<path d="M3 7V5a2 2 0 0 1 2-2h2" /> <path d="M17 3h2a2 2 0 0 1 2 2v2" /> <path d="M21 17v2a2 2 0 0 1-2 2h-2" /> <path d="M7 21H5a2 2 0 0 1-2-2v-2" /> <path d="M8 14s1.5 2 4 2 4-2 4-2" /> <path d="M9 9h.01" /> <path d="M15 9h.01" />', scissors: '<circle cx="6" cy="6" r="3" /> <path d="M8.12 8.12 12 12" /> <path d="M20 4 8.12 15.88" /> <circle cx="6" cy="18" r="3" /> <path d="M14.8 14.8 20 20" />', "screen-share-off": '<path d="M13 3H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-3" /> <path d="M8 21h8" /> <path d="M12 17v4" /> <path d="m22 3-5 5" /> <path d="m17 3 5 5" />', "screen-share": '<path d="M13 3H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-3" /> <path d="M8 21h8" /> <path d="M12 17v4" /> <path d="m17 8 5-5" /> <path d="M17 3h5v5" />', scroll: '<path d="M19 17V5a2 2 0 0 0-2-2H4" /> <path d="M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3" />', search: '<path d="m21 21-4.34-4.34" /> <circle cx="11" cy="11" r="8" />', section: '<path d="M16 5a4 3 0 0 0-8 0c0 4 8 3 8 7a4 3 0 0 1-8 0" /> <path d="M8 19a4 3 0 0 0 8 0c0-4-8-3-8-7a4 3 0 0 1 8 0" />', send: '<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" /> <path d="m21.854 2.147-10.94 10.939" />', "settings-2": '<path d="M14 17H5" /> <path d="M19 7h-9" /> <circle cx="17" cy="17" r="3" /> <circle cx="7" cy="7" r="3" />', settings: '<path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" /> <circle cx="12" cy="12" r="3" />', "share-2": '<circle cx="18" cy="5" r="3" /> <circle cx="6" cy="12" r="3" /> <circle cx="18" cy="19" r="3" /> <line x1="8.59" x2="15.42" y1="13.51" y2="17.49" /> <line x1="15.41" x2="8.59" y1="6.51" y2="10.49" />', share: '<path d="M12 2v13" /> <path d="m16 6-4-4-4 4" /> <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />', "shield-check": '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /> <path d="m9 12 2 2 4-4" />', "shield-off": '<path d="m2 2 20 20" /> <path d="M5 5a1 1 0 0 0-1 1v7c0 5 3.5 7.5 7.67 8.94a1 1 0 0 0 .67.01c2.35-.82 4.48-1.97 5.9-3.71" /> <path d="M9.309 3.652A12.252 12.252 0 0 0 11.24 2.28a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1v7a9.784 9.784 0 0 1-.08 1.264" />', shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />', "shopping-bag": '<path d="M16 10a4 4 0 0 1-8 0" /> <path d="M3.103 6.034h17.794" /> <path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z" />', shrink: '<path d="m15 15 6 6m-6-6v4.8m0-4.8h4.8" /> <path d="M9 19.8V15m0 0H4.2M9 15l-6 6" /> <path d="M15 4.2V9m0 0h4.8M15 9l6-6" /> <path d="M9 4.2V9m0 0H4.2M9 9 3 3" />', signal: '<path d="M2 20h.01" /> <path d="M7 20v-4" /> <path d="M12 20v-8" /> <path d="M17 20V8" /> <path d="M22 4v16" />', "sliders-horizontal": '<path d="M10 5H3" /> <path d="M12 19H3" /> <path d="M14 3v4" /> <path d="M16 17v4" /> <path d="M21 12h-9" /> <path d="M21 19h-5" /> <path d="M21 5h-7" /> <path d="M8 10v4" /> <path d="M8 12H3" />', smartphone: '<rect width="14" height="20" x="5" y="2" rx="2" ry="2" /> <path d="M12 18h.01" />', "smile-plus": '<path d="M22 11v1a10 10 0 1 1-9-10" /> <path d="M8 14s1.5 2 4 2 4-2 4-2" /> <line x1="9" x2="9.01" y1="9" y2="9" /> <line x1="15" x2="15.01" y1="9" y2="9" /> <path d="M16 5h6" /> <path d="M19 2v6" />', smile: '<circle cx="12" cy="12" r="10" /> <path d="M8 14s1.5 2 4 2 4-2 4-2" /> <line x1="9" x2="9.01" y1="9" y2="9" /> <line x1="15" x2="15.01" y1="9" y2="9" />', space: '<path d="M22 17v1c0 .5-.5 1-1 1H3c-.5 0-1-.5-1-1v-1" />', sparkle: '<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />', sparkles: '<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" /> <path d="M20 2v4" /> <path d="M22 4h-4" /> <circle cx="4" cy="20" r="2" />', "square-pen": '<path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /> <path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z" />', "square-plus": '<rect width="18" height="18" x="3" y="3" rx="2" /> <path d="M8 12h8" /> <path d="M12 8v8" />', square: '<rect width="18" height="18" x="3" y="3" rx="2" />', squircle: '<path d="M12 3c7.2 0 9 1.8 9 9s-1.8 9-9 9-9-1.8-9-9 1.8-9 9-9" />', star: '<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />', stars: '<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" /> <path d="M20 2v4" /> <path d="M22 4h-4" /> <circle cx="4" cy="20" r="2" />', sticker: '<path d="M15.5 3H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2V8.5L15.5 3Z" /> <path d="M14 3v4a2 2 0 0 0 2 2h4" /> <path d="M8 13h.01" /> <path d="M16 13h.01" /> <path d="M10 16s.8 1 2 1c1.3 0 2-1 2-1" />', "sun-medium": '<circle cx="12" cy="12" r="4" /> <path d="M12 3v1" /> <path d="M12 20v1" /> <path d="M3 12h1" /> <path d="M20 12h1" /> <path d="m18.364 5.636-.707.707" /> <path d="m6.343 17.657-.707.707" /> <path d="m5.636 5.636.707.707" /> <path d="m17.657 17.657.707.707" />', sun: '<circle cx="12" cy="12" r="4" /> <path d="M12 2v2" /> <path d="M12 20v2" /> <path d="m4.93 4.93 1.41 1.41" /> <path d="m17.66 17.66 1.41 1.41" /> <path d="M2 12h2" /> <path d="M20 12h2" /> <path d="m6.34 17.66-1.41 1.41" /> <path d="m19.07 4.93-1.41 1.41" />', sunset: '<path d="M12 10V2" /> <path d="m4.93 10.93 1.41 1.41" /> <path d="M2 18h2" /> <path d="M20 18h2" /> <path d="m19.07 10.93-1.41 1.41" /> <path d="M22 22H2" /> <path d="m16 6-4 4-4-4" /> <path d="M16 18a4 4 0 0 0-8 0" />', "switch-camera": '<path d="M11 19H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5" /> <path d="M13 5h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-5" /> <circle cx="12" cy="12" r="3" /> <path d="m18 22-3-3 3-3" /> <path d="m6 2 3 3-3 3" />', "tablet-smartphone": '<rect width="10" height="14" x="3" y="8" rx="2" /> <path d="M5 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2h-2.4" /> <path d="M8 18h.01" />', target: '<circle cx="12" cy="12" r="10" /> <circle cx="12" cy="12" r="6" /> <circle cx="12" cy="12" r="2" />', telescope: '<path d="m10.065 12.493-6.18 1.318a.934.934 0 0 1-1.108-.702l-.537-2.15a1.07 1.07 0 0 1 .691-1.265l13.504-4.44" /> <path d="m13.56 11.747 4.332-.924" /> <path d="m16 21-3.105-6.21" /> <path d="M16.485 5.94a2 2 0 0 1 1.455-2.425l1.09-.272a1 1 0 0 1 1.212.727l1.515 6.06a1 1 0 0 1-.727 1.213l-1.09.272a2 2 0 0 1-2.425-1.455z" /> <path d="m6.158 8.633 1.114 4.456" /> <path d="m8 21 3.105-6.21" /> <circle cx="12" cy="13" r="2" />', text: '<path d="M21 5H3" /> <path d="M15 12H3" /> <path d="M17 19H3" />', "thumbs-down": '<path d="M17 14V2" /> <path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z" />', "thumbs-up": '<path d="M7 10v12" /> <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" />', timer: '<line x1="10" x2="14" y1="2" y2="2" /> <line x1="12" x2="15" y1="14" y2="11" /> <circle cx="12" cy="14" r="8" />', "trash-2": '<path d="M10 11v6" /> <path d="M14 11v6" /> <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" /> <path d="M3 6h18" /> <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />', trophy: '<path d="M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978" /> <path d="M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978" /> <path d="M18 9h1.5a1 1 0 0 0 0-5H18" /> <path d="M4 22h16" /> <path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z" /> <path d="M6 9H4.5a1 1 0 0 1 0-5H6" />', "undo-2": '<path d="M9 14 4 9l5-5" /> <path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11" />', upload: '<path d="M12 3v12" /> <path d="m17 8-5-5-5 5" /> <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />', "user-minus": '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /> <circle cx="9" cy="7" r="4" /> <line x1="22" x2="16" y1="11" y2="11" />', "user-plus": '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /> <circle cx="9" cy="7" r="4" /> <line x1="19" x2="19" y1="8" y2="14" /> <line x1="22" x2="16" y1="11" y2="11" />', "user-round": '<circle cx="12" cy="8" r="5" /> <path d="M20 21a8 8 0 0 0-16 0" />', user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /> <circle cx="12" cy="7" r="4" />', "users-round": '<path d="M18 21a8 8 0 0 0-16 0" /> <circle cx="10" cy="8" r="5" /> <path d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3" />', users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /> <path d="M16 3.128a4 4 0 0 1 0 7.744" /> <path d="M22 21v-2a4 4 0 0 0-3-3.87" /> <circle cx="9" cy="7" r="4" />', verified: '<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" /> <path d="m9 12 2 2 4-4" />', "video-off": '<path d="M10.66 6H14a2 2 0 0 1 2 2v2.5l5.248-3.062A.5.5 0 0 1 22 7.87v8.196" /> <path d="M16 16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2" /> <path d="m2 2 20 20" />', video: '<path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5" /> <rect x="2" y="6" width="14" height="12" rx="2" />', "volume-2": '<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" /> <path d="M16 9a5 5 0 0 1 0 6" /> <path d="M19.364 18.364a9 9 0 0 0 0-12.728" />', vote: '<path d="m9 12 2 2 4-4" /> <path d="M5 7c0-1.1.9-2 2-2h10a2 2 0 0 1 2 2v12H5V7Z" /> <path d="M22 19H2" />', waves: '<path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" /> <path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" /> <path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />', "wifi-off": '<path d="M12 20h.01" /> <path d="M8.5 16.429a5 5 0 0 1 7 0" /> <path d="M5 12.859a10 10 0 0 1 5.17-2.69" /> <path d="M19 12.859a10 10 0 0 0-2.007-1.523" /> <path d="M2 8.82a15 15 0 0 1 4.177-2.643" /> <path d="M22 8.82a15 15 0 0 0-11.288-3.764" /> <path d="m2 2 20 20" />', x: '<path d="M18 6 6 18" /> <path d="m6 6 12 12" />', zap: '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />' };

// shared/reactions.js
var reactions = [
  "\u2764\uFE0F",
  "\u{1F44D}",
  "\u{1F525}",
  "\u{1F44F}",
  "\u{1F602}",
  "\u{1F622}",
  "\u{1F914}",
  "\u{1F44E}",
  "\u{1F389}",
  "\u{1F62E}",
  "\u{1F4AF}",
  "\u{1F440}",
  "\u{1F91D}",
  "\u26A1",
  "\u{1F601}",
  "\u{1F970}",
  "\u{1FAF6}",
  "\u{1F499}",
  "\u{1F49C}",
  "\u2B50",
  "\u{1F923}",
  "\u{1F60D}",
  "\u{1F929}",
  "\u{1F60E}",
  "\u{1F64C}",
  "\u{1F4AA}",
  "\u{1FAE1}",
  "\u{1F62D}",
  "\u{1FAE0}",
  "\u{1F92F}",
  "\u{1F90D}",
  "\u{1F9E1}",
  "\u{1F973}",
  "\u2728",
  "\u{1F438}",
  "\u{1F5FF}",
  "\u{1F44F}\u{1F3FB}",
  "\u{1F634}",
  "\u{1F31A}",
  "\u2615",
  "\u{1F680}",
  "\u{1F37F}",
  "\u{1F64F}",
  "\u2705",
  "\u{1F494}",
  "\u{1F937}",
  "\u{1F928}",
  "\u{1F605}"
];

// web/symbols.js
var roomSymbols = /* @__PURE__ */ new Map([
  ["\u{1F4AC}", ["message-circle-more", "\u0414\u0438\u0430\u043B\u043E\u0433"]],
  ["\u{1F30A}", ["waves", "\u0412\u043E\u043B\u043D\u044B"]],
  ["\u{1F525}", ["flame", "\u041E\u0433\u043E\u043D\u044C"]],
  ["\u{1FA90}", ["orbit", "\u041E\u0440\u0431\u0438\u0442\u0430"]],
  ["\u{1F319}", ["moon", "\u041B\u0443\u043D\u0430"]],
  ["\u{1F338}", ["flower", "\u0426\u0432\u0435\u0442\u043E\u043A"]],
  ["\u{1F98A}", ["ss-fox", "\u041B\u0438\u0441"]],
  ["\u{1F408}", ["cat", "\u041A\u043E\u0442"]],
  ["\u{1F43C}", ["panda", "\u041F\u0430\u043D\u0434\u0430"]],
  ["\u{1F438}", ["ss-frog", "\u041B\u044F\u0433\u0443\u0448\u043A\u0430"]],
  ["\u{1F43E}", ["paw-print", "\u041B\u0430\u043F\u0430"]],
  ["\u{1F352}", ["cherry", "\u0412\u0438\u0448\u043D\u0438"]],
  ["\u26A1", ["zap", "\u041C\u043E\u043B\u043D\u0438\u044F"]],
  ["\u{1F3C6}", ["trophy", "\u041A\u0443\u0431\u043E\u043A"]],
  ["\u{1F3AE}", ["gamepad-2", "\u0413\u0435\u0439\u043C\u043F\u0430\u0434"]],
  ["\u{1F3A7}", ["headphones", "\u041D\u0430\u0443\u0448\u043D\u0438\u043A\u0438"]],
  ["\u{1F4DA}", ["library-big", "\u041A\u043D\u0438\u0433\u0438"]],
  ["\u{1F680}", ["rocket", "\u0420\u0430\u043A\u0435\u0442\u0430"]],
  ["\u{1F9E1}", ["heart", "\u0421\u0435\u0440\u0434\u0446\u0435"]],
  ["\u{1F48E}", ["gem", "\u041A\u0440\u0438\u0441\u0442\u0430\u043B\u043B"]],
  ["\u{1F3A8}", ["palette", "\u041F\u0430\u043B\u0438\u0442\u0440\u0430"]],
  ["\u{1F6F9}", ["ss-board", "\u0421\u043A\u0435\u0439\u0442"]],
  ["\u{1F3C0}", ["ss-ball", "\u0411\u0430\u0441\u043A\u0435\u0442\u0431\u043E\u043B"]],
  ["\u{1F3AC}", ["clapperboard", "\u041A\u0438\u043D\u043E"]]
]);
var moodChoices = [
  ["headphones", "\u0421\u043B\u0443\u0448\u0430\u044E \u043C\u0443\u0437\u044B\u043A\u0443"],
  ["moon", "\u041E\u0442\u0434\u044B\u0445\u0430\u044E"],
  ["laptop", "\u0420\u0430\u0431\u043E\u0442\u0430\u044E"],
  ["coffee", "\u041F\u0435\u0440\u0435\u0440\u044B\u0432"],
  ["gamepad-2", "\u0418\u0433\u0440\u0430\u044E"],
  ["zap", "\u041D\u0430 \u0441\u0432\u044F\u0437\u0438"],
  ["pencil", "\u0417\u0430\u043D\u0438\u043C\u0430\u044E\u0441\u044C \u0442\u0432\u043E\u0440\u0447\u0435\u0441\u0442\u0432\u043E\u043C"],
  ["waves", "\u0412 \u043E\u0442\u043F\u0443\u0441\u043A\u0435"]
];
var reactionsArt = [
  ["heart", "\u041D\u0440\u0430\u0432\u0438\u0442\u0441\u044F", "#eb5770"],
  ["thumbs-up", "\u041A\u043B\u0430\u0441\u0441"],
  ["flame", "\u041E\u0433\u043E\u043D\u044C", "#ff7744"],
  ["ss-clap", "\u0410\u043F\u043B\u043E\u0434\u0438\u0441\u043C\u0435\u043D\u0442\u044B"],
  ["laugh", "\u0414\u043E \u0441\u043B\u0451\u0437"],
  ["ss-tear", "\u0413\u0440\u0443\u0441\u0442\u043D\u043E"],
  ["brain", "\u041D\u0430\u0434\u043E \u043F\u043E\u0434\u0443\u043C\u0430\u0442\u044C"],
  ["thumbs-down", "\u041D\u0435 \u043D\u0440\u0430\u0432\u0438\u0442\u0441\u044F"],
  ["party-popper", "\u041F\u043E\u0437\u0434\u0440\u0430\u0432\u043B\u044F\u044E"],
  ["ss-wow", "\u0423\u0434\u0438\u0432\u043B\u0435\u043D\u0438\u0435"],
  ["ss-hundred", "\u041D\u0430 \u0432\u0441\u0435 \u0441\u0442\u043E", "#e95061"],
  ["eye", "\u0412\u0438\u0436\u0443"],
  ["handshake", "\u0414\u043E\u0433\u043E\u0432\u043E\u0440\u0438\u043B\u0438\u0441\u044C"],
  ["zap", "\u041C\u043E\u043B\u043D\u0438\u044F", "#eab134"],
  ["smile", "\u0423\u043B\u044B\u0431\u043A\u0430"],
  ["heart-pulse", "\u0421 \u043B\u044E\u0431\u043E\u0432\u044C\u044E"],
  ["hand-heart", "\u0421\u043F\u0430\u0441\u0438\u0431\u043E"],
  ["heart", "\u0421\u0438\u043D\u0435\u0435 \u0441\u0435\u0440\u0434\u0446\u0435", "#468dff"],
  ["heart", "\u0424\u0438\u043E\u043B\u0435\u0442\u043E\u0432\u043E\u0435 \u0441\u0435\u0440\u0434\u0446\u0435", "#a478ff"],
  ["star", "\u0417\u0432\u0435\u0437\u0434\u0430", "#e9b733"],
  ["drama", "\u0423\u043C\u043E\u0440\u0430"],
  ["heart-plus", "\u041E\u0431\u043E\u0436\u0430\u044E"],
  ["stars", "\u0412 \u0432\u043E\u0441\u0442\u043E\u0440\u0433\u0435"],
  ["glasses", "\u041A\u0440\u0443\u0442\u043E"],
  ["hand-metal", "\u0423\u0440\u0430"],
  ["biceps-flexed", "\u0421\u0438\u043B\u0430"],
  ["hand", "\u0415\u0441\u0442\u044C"],
  ["cloud-rain", "\u041F\u043B\u0430\u0447\u0443"],
  ["droplets", "\u0422\u0430\u044E"],
  ["bomb", "\u0412\u0437\u0440\u044B\u0432 \u043C\u043E\u0437\u0433\u0430"],
  ["heart", "\u0411\u0435\u043B\u043E\u0435 \u0441\u0435\u0440\u0434\u0446\u0435", "#bcbec9"],
  ["heart", "\u041E\u0440\u0430\u043D\u0436\u0435\u0432\u043E\u0435 \u0441\u0435\u0440\u0434\u0446\u0435", "#ff8a42"],
  ["cake-slice", "\u041F\u0440\u0430\u0437\u0434\u043D\u0438\u043A"],
  ["sparkles", "\u0411\u043B\u0435\u0441\u043A"],
  ["ss-frog", "\u041B\u044F\u0433\u0443\u0448\u043A\u0430"],
  ["landmark", "\u041A\u0430\u043C\u0435\u043D\u043D\u043E\u0435 \u043B\u0438\u0446\u043E"],
  ["ss-clap", "\u0411\u0440\u0430\u0432\u043E", "#f6af83"],
  ["bed", "\u0421\u043F\u043B\u044E"],
  ["moon", "\u041B\u0443\u043D\u0430"],
  ["coffee", "\u041A\u043E\u0444\u0435"],
  ["rocket", "\u0420\u0430\u043A\u0435\u0442\u0430"],
  ["popcorn", "\u0416\u0434\u0443 \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0435\u043D\u0438\u044F"],
  ["heart-handshake", "\u0411\u043B\u0430\u0433\u043E\u0434\u0430\u0440\u044E"],
  ["circle-check", "\u0413\u043E\u0442\u043E\u0432\u043E"],
  ["heart-crack", "\u0420\u0430\u0437\u0431\u0438\u0442\u043E\u0435 \u0441\u0435\u0440\u0434\u0446\u0435"],
  ["circle-question-mark", "\u041D\u0435 \u0437\u043D\u0430\u044E"],
  ["scan-face", "\u0421\u043E\u043C\u043D\u0435\u0432\u0430\u044E\u0441\u044C"],
  ["smile-plus", "\u041D\u0435\u043B\u043E\u0432\u043A\u043E"]
];
var reactionSymbols = new Map(reactions.map((value, i) => [value, reactionsArt[i]]));

// web/connection.js
var hosts = [
  "https://ssait-chat.neighborlybush64.chatgpt.site/api",
  "https://api.ssait.ru/api"
];
var selected;
var pending;
async function probe(url, deadline) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), deadline);
  try {
    const response = await fetch(url, {
      method: "POST",
      credentials: "omit",
      cache: "no-store",
      redirect: "error",
      headers: { "Content-Type": "application/json" },
      body: '{"action":"sync"}',
      signal: controller.signal
    });
    if (!response.ok || (await response.json()).login !== true)
      throw new Error("\u0421\u0435\u0440\u0432\u0435\u0440 \u043D\u0435 \u043E\u0442\u0432\u0435\u0442\u0438\u043B");
    return url;
  } finally {
    clearTimeout(timeout);
  }
}
function connection() {
  if (selected) return selected;
  if (!pending) {
    pending = probe(hosts[0], 3500).catch(() => probe(hosts[1], 6500)).then((url) => selected = url).finally(() => {
      pending = null;
    });
  }
  return pending;
}
function disconnect(url) {
  if (selected === url) selected = null;
}
window.addEventListener("online", () => {
  selected = null;
});

// web/ui.js
var $ = (selector, root2 = document) => root2.querySelector(selector);
var $$ = (selector, root2 = document) => [
  ...root2.querySelectorAll(selector)
];
var h = (s) => String(s ?? "").replace(
  /[&<>"']/g,
  (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]
);
var iconBody = (name) => {
  const real = name === "send-message" ? sendSymbols[document.documentElement.dataset.sendIcon] || "arrow-up" : name;
  return document.documentElement.dataset.icons === "pixel" && pixelIcons[real] || glyphs_default[real] || "";
};
var I = (name, size = 21) => `<svg data-icon="${h(name)}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconBody(name)}</svg>`;
var btn = (id, label, icon = "", cls = "btn") => `<button type="button" class="${cls}" id="${id}" aria-label="${h(label)}" title="${h(label)}">${icon ? I(icon) : ""}${cls.includes("circle") ? "" : h(label)}</button>`;
var circle = (id, label, icon, cls = "") => btn(id, label, icon, "circle " + cls);
var column = (title, text, marks = "") => `<span class="column">${marks ? `<span class="titleLine"><b>${h(title)}</b>${marks}</span>` : `<b>${h(title)}</b>`}<small>${h(text)}</small></span>`;
var entry = (id, title, icon, sub = "", cls = "") => `<button type="button" id="${id}" class="entry ${cls}">${I(icon)}${column(title, sub)}${I("chevron-right", 17)}</button>`;
var logo = '<a class="brand" href="/" aria-label="\u041D\u0430 \u0433\u043B\u0430\u0432\u043D\u0443\u044E ssait"><img width="31" height="31" src="./holiday.svg" alt="">ssait</a>';
var root = $("#root");
var modal = $("#modal");
var sessionKey = "ssait.chat.session";
var state = {
  me: null,
  rooms: [],
  active: null,
  chat: [],
  calls: [],
  view: "chats",
  filter: "all",
  contacts: [],
  blocked: [],
  book: [],
  vapid: "",
  online: true
};
function staffMark(key2, full = false) {
  if (!Object.hasOwn(staffBadges, key2)) return "";
  const [icon, label] = staffBadges[key2];
  return `<span class="staffMark" title="${h(label)}" aria-label="${h(label)}">${I(icon, 16)}${full ? " " + h(label) : ""}</span>`;
}
var clock = (t) => new Date(t).toLocaleTimeString("ru-RU", {
  hour: "2-digit",
  minute: "2-digit"
});
var brief = (t) => new Date(t).toLocaleDateString("ru-RU", { day: "numeric", month: "short" });
function day(t) {
  const date2 = new Date(t), today = /* @__PURE__ */ new Date(), prev = /* @__PURE__ */ new Date();
  prev.setDate(today.getDate() - 1);
  if (date2.toDateString() === today.toDateString()) return "\u0421\u0435\u0433\u043E\u0434\u043D\u044F";
  if (date2.toDateString() === prev.toDateString()) return "\u0412\u0447\u0435\u0440\u0430";
  return date2.toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "long",
    year: date2.getFullYear() === today.getFullYear() ? void 0 : "numeric"
  });
}
var online = (p) => p.presence && Date.now() - p.presence < 78e3;
var statusLine = (p) => online(p) ? "\u0412 \u0441\u0435\u0442\u0438" : p.presence ? "\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439 \u0432\u0438\u0437\u0438\u0442: " + day(p.presence).toLowerCase() + " \u0432 " + clock(p.presence) : "@" + p.nick;
function checkmark(value) {
  if (value !== "blue" && value !== "gold") return "";
  const label = value === "gold" ? "\u0417\u043E\u043B\u043E\u0442\u0430\u044F \u0433\u0430\u043B\u043E\u0447\u043A\u0430" : "\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0451\u043D\u043D\u044B\u0439 \u043F\u0440\u043E\u0444\u0438\u043B\u044C";
  return `<span class="verifiedCheck ${value}" role="img" aria-label="${label}" title="${label}">${I("check", 13)}</span>`;
}
var initials = (s) => Array.from((s || "?").trim())[0]?.toUpperCase() || "?";
var avatar = (p, size = "") => {
  const kind = p.kind === "saved" ? "bookmark" : p.kind === "channel" ? "megaphone" : p.kind === "group" ? "users-round" : null;
  const color = Array.from(p.nick || p.name || "").reduce(
    (n, c) => n + c.charCodeAt(0),
    0
  ) % 7;
  const stories = p.nick && state.stories?.filter((story) => story.nick === p.nick && story.expires > Date.now() + (state.clockOffset || 0));
  const ring = stories?.length ? " hasStory " + (stories.some((story) => !story.seen) ? "newStoryRing" : "seenStoryRing") : "";
  const owner = stories?.[0]?.owner;
  return `<span style="${/^#[0-9a-f]{6}$/i.test(p.tint) ? "--tintColor:" + p.tint : ""}" class="avatar ${p.tint === "#67bdff" ? "printSky" : p.tint === "#9164fa" ? "printViolet" : p.tint === "#f96235" ? "printOrange" : ""} tone${color} ${p.tint ? "personalized" : ""} ${h(p.shape)} ${size} ${kind ? "symbol" : ""} ${online(p) ? "live" : ""}${ring}" ${owner ? 'data-story-owner="' + owner + '"' : ""} aria-hidden="true">${kind && p.badge ? '<span class="roomBadge">' + I(roomSymbols.get(p.badge)?.[0] || kind, 25) + "</span>" : kind ? I(kind) : h(initials(p.name))}${p.avatar ? `<img loading="lazy" alt="" data-photo="${h(p.avatar)}">` : ""}</span>`;
};
var errorText = (e) => e?.status || e?.show ? e.message : e?.name === "NotAllowedError" ? "\u041D\u0435\u0442 \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u044F. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0434\u043E\u0441\u0442\u0443\u043F \u0432 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430\u0445 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430." : e?.name === "NotFoundError" ? "\u041A\u0430\u043C\u0435\u0440\u0430 \u0438\u043B\u0438 \u043C\u0438\u043A\u0440\u043E\u0444\u043E\u043D \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u044B." : e?.name === "AbortError" ? "\u041E\u043F\u0435\u0440\u0430\u0446\u0438\u044F \u043F\u0440\u0435\u0440\u0432\u0430\u043D\u0430. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0435\u0449\u0451 \u0440\u0430\u0437." : "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u044C\u0441\u044F \u043A \u0441\u0435\u0440\u0432\u0435\u0440\u0443. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0441\u0435\u0442\u044C \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435.";
var problem = (text) => Object.assign(Error(text), { show: true });
async function api(action, fields = {}, file = null, signal) {
  const route = connection();
  const endpoint = typeof route === "string" ? route : await route;
  const ctl = new AbortController(), timeout = setTimeout(
    () => ctl.abort(),
    file || action === "download" || action === "storyFile" ? 12e4 : 18e3
  );
  if (signal?.aborted) {
    clearTimeout(timeout);
    throw new DOMException("\u041E\u0442\u043C\u0435\u043D\u0435\u043D\u043E", "AbortError");
  }
  if (signal) {
    if (signal.aborted) ctl.abort();
    else signal.addEventListener("abort", () => ctl.abort(), { once: true });
  }
  const json = JSON.stringify({
    ...fields,
    action,
    session: localStorage.getItem(sessionKey)
  });
  let body = json, headers = { "Content-Type": "application/json" };
  if (file) {
    body = new FormData();
    body.set("fields", json);
    body.set("file", file);
    headers = {};
  }
  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers,
      body,
      redirect: "error",
      credentials: "omit",
      cache: "no-store",
      signal: ctl.signal,
      keepalive: ["hangup", "decline", "pushTest"].includes(action)
    });
    if (res.ok && (action === "photo" || action === "download" || action === "storyFile" || action === "stickerPackFile" || action === "stickerFavoriteFile" || action === "announcementFile"))
      return await res.blob();
    const out = await res.json();
    if ((out.login || res.status === 401 && out.error?.startsWith("\u0421\u0435\u0430\u043D\u0441")) && state.me) {
      signout();
      throw problem("\u0421\u0435\u0430\u043D\u0441 \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D");
    }
    if (!res.ok)
      throw Object.assign(Error(out.error || "\u041E\u0448\u0438\u0431\u043A\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0430"), {
        status: res.status
      });
    return out;
  } catch (e) {
    if (!signal?.aborted && (!e.status || e.status >= 500)) disconnect(endpoint);
    throw e;
  } finally {
    clearTimeout(timeout);
  }
}
function signout() {
  sessionStorage.removeItem("ssait.chat.drafts");
  localStorage.removeItem(sessionKey);
  if (location.hash.startsWith("#room="))
    history.replaceState(null, "", location.pathname);
  location.reload();
}
var prefs = (key2, fallback = null) => {
  try {
    return JSON.parse(localStorage.getItem("ssait.msg." + key2) ?? "null") ?? fallback;
  } catch {
    return fallback;
  }
};
var setPref = (key2, value) => {
  try {
    localStorage.setItem("ssait.msg." + key2, JSON.stringify(value));
  } catch {
  }
};
function applyTheme({ appearanceRoom = state.active } = {}) {
  const look = readLook(prefs, state.me?.id, appearanceRoom);
  const mode = look.theme;
  const dark = mode === "auto" ? matchMedia("(prefers-color-scheme: dark)").matches : mode === "dark";
  document.documentElement.dataset.mode = dark ? "dark" : "light";
  document.documentElement.dataset.accent = look.accent;
  const root2 = document.documentElement;
  const image = look.image;
  root2.dataset.bubbles = look.bubbles;
  root2.dataset.density = look.density;
  const mine = look.mineColor;
  root2.style.removeProperty("--customMine");
  root2.style.removeProperty("--mineText");
  if (/^#[a-f0-9]{6}$/i.test(mine)) {
    root2.style.setProperty("--customMine", mine);
    const rgb = mine.slice(1).match(/../g).map((v) => (0.78 * parseInt(v, 16) + 0.22 * (dark ? 24 : 255)) / 255).map((v) => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
    root2.style.setProperty("--mineText", rgb[0] * 0.2126 + rgb[1] * 0.7152 + rgb[2] * 0.0722 > 0.21 ? "#132233" : "#ffffff");
  }
  root2.dataset.wall = look.wall;
  root2.style.removeProperty("--photoWall");
  root2.style.setProperty("--wall-opacity", look.wallOpacity / 100);
  if (root2.dataset.wall === "photo") {
    if (typeof image === "string" && /^data:image\/(webp|png|jpeg);base64,[A-Za-z0-9+/=]+$/.test(image))
      root2.style.setProperty("--photoWall", 'url("' + image + '")');
    else root2.dataset.wall = "pattern";
  }
  document.documentElement.style.setProperty("--msg", look.font + "px");
  for (const key2 of ["skin", "icons", "sendIcon", "navStyle", "messageMotion", "receipts", "mobileEnter"]) root2.dataset[key2] = look[key2];
  for (const svg of $$("svg[data-icon]")) svg.innerHTML = iconBody(svg.dataset.icon);
  $("meta[name=theme-color]").content = dark ? "#000000" : "#ffffff";
}
matchMedia("(prefers-color-scheme: dark)").addEventListener?.(
  "change",
  applyTheme
);
applyTheme();
var toastTimer;
function toast(text) {
  const el = $("#toast");
  clearTimeout(toastTimer);
  el.hidden = false;
  el.textContent = text;
  toastTimer = setTimeout(() => el.hidden = true, 3500);
}
function warn(e) {
  const target = modal.open && $(".error", modal) || $(".auth .error");
  if (target) {
    target.textContent = errorText(e);
    target.scrollIntoView({ block: "nearest" });
  } else toast(errorText(e));
}
function safe(fn) {
  return async function(e) {
    try {
      await fn.call(this, e);
    } catch (ex) {
      warn(ex);
    }
  };
}
function bind(id, fn) {
  const b = document.getElementById(id);
  if (!b) return;
  b.onclick = safe(async (e) => {
    if (b.disabled) return;
    b.disabled = true;
    try {
      await fn(e);
    } finally {
      b.disabled = false;
    }
  });
}
var submit = (label, icon = "") => `<button type="submit" class="btn primary">${h(label)}${icon ? I(icon) : ""}</button>`;
function form(fn, selector = "form", parent = modal) {
  const el = $(selector, parent);
  el.onsubmit = safe(async (e) => {
    e.preventDefault();
    const button = $("[type=submit]", el);
    if (button.disabled) return;
    button.disabled = true;
    el.setAttribute("aria-busy", "true");
    const error = $(".error", parent);
    if (error) error.textContent = "";
    try {
      await fn(Object.fromEntries(new FormData(el)), el);
    } finally {
      button.disabled = false;
      el.removeAttribute("aria-busy");
    }
  });
}
var cleanup;
function close() {
  if (modal.open) modal.close();
  if (cleanup) {
    cleanup();
    cleanup = null;
  }
  modal.replaceChildren();
  if (document.body.dataset.adminPage && state.me) location.reload();
}
modal.addEventListener("cancel", (e) => {
  e.preventDefault();
  close();
});
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    const r = modal.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
      close();
  }
});
function sheet(title, body, cls = "", dispose = null) {
  if (cleanup) cleanup();
  cleanup = dispose;
  modal.className = cls;
  modal.innerHTML = `<div class="sheetHead"><h2 id="modalTitle">${h(title)}</h2>${circle("close", "\u0417\u0430\u043A\u0440\u044B\u0442\u044C", "x")}</div><div class="sheetBody stack">${body}<p class="error" role="alert"></p></div>`;
  bind("close", close);
  const handle = $(".sheetHead", modal);
  if (!modal.matches(".storyViewer,.gallery,.adminConsole")) {
    let drag;
    const finish = (e, cancel = false) => {
      if (!drag || drag.id !== e.pointerId) return;
      const distance = e.clientY - drag.y;
      drag = null;
      modal.style.removeProperty("transform");
      if (!cancel && distance > Math.min(100, modal.clientHeight * 0.25)) close();
    };
    handle.onpointerdown = (e) => {
      if (!e.isPrimary || e.button !== 0 || e.target.closest("button")) return;
      drag = { y: e.clientY, id: e.pointerId };
      handle.setPointerCapture(e.pointerId);
    };
    handle.onpointermove = (e) => {
      if (e.pointerId === drag?.id) modal.style.transform = "translateY(" + Math.max(0, e.clientY - drag.y) + "px)";
    };
    handle.onpointerup = (e) => finish(e);
    handle.onpointercancel = (e) => finish(e, true);
  }
  modal.style.removeProperty("transform");
  if (document.body.dataset.adminPage) modal.hidden = false;
  else if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
}
function confirmBox(title, detail, label, fn, destructive = true) {
  sheet(
    title,
    `<p class="muted">${h(detail)}</p>${btn("yes", label, "", "btn " + (destructive ? "danger" : "primary"))}${btn("no", "\u041E\u0442\u043C\u0435\u043D\u0430")}`
  );
  bind("no", close);
  bind("yes", async () => {
    await fn();
    if ($("#yes")) close();
  });
}
async function copy(text) {
  try {
    await navigator.clipboard.writeText(text);
    close();
    toast("\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u043E");
  } catch {
    sheet("\u0421\u043A\u043E\u043F\u0438\u0440\u0443\u0439\u0442\u0435 \u0432\u0440\u0443\u0447\u043D\u0443\u044E", '<textarea readonly id="manual"></textarea>');
    $("#manual").value = text;
    $("#manual").select();
  }
}
var linkFor = (key2, v) => "https://ssait.ru/chat/#" + key2 + "=" + encodeURIComponent(v);
var personInput = '<label>\u041D\u0438\u043A<input required name="nick" placeholder="@\u043D\u0438\u043A" autocapitalize="off" autocomplete="off" maxlength="25"></label>';
function install() {
  if (window.ssaitInstall?.available()) return window.ssaitInstall.request();
  location.href = "./install.html" + location.hash;
}

// web/phone-input.js
var phonePrefix = "+7 9";
function formatPhoneNumber(value = "") {
  const raw = String(value).trim();
  const digits = raw.replace(/\D/g, "");
  let rest;
  if (!digits) return phonePrefix;
  if (digits.startsWith("79")) rest = digits.slice(2);
  else if (digits.length === 11 && digits.startsWith("89")) rest = digits.slice(2);
  else if (digits.length === 10 && digits.startsWith("9")) rest = digits.slice(1);
  else if (!raw.startsWith("+") && digits.length <= 9) rest = digits;
  else return raw;
  if (rest.length > 9) return raw;
  return phonePrefix + rest.slice(0, 2) + (rest.length > 2 ? " " + rest.slice(2, 5) : "") + (rest.length > 5 ? "-" + rest.slice(5, 7) : "") + (rest.length > 7 ? "-" + rest.slice(7, 9) : "");
}
function bindPhoneInput(input) {
  if (!input || input.dataset.phoneBound) return;
  input.dataset.phoneBound = "true";
  input.value = formatPhoneNumber(input.value);
  input.addEventListener("keydown", (e) => {
    const start = input.selectionStart, end = input.selectionEnd;
    if (start === end && (e.key === "Backspace" && start <= 4 || e.key === "Delete" && start < 4)) e.preventDefault();
  });
  input.addEventListener("input", () => {
    const old = input.value, caret = input.selectionStart;
    const count = old.slice(0, caret).replace(/\D/g, "").length;
    input.value = formatPhoneNumber(old);
    if (caret === old.length) return input.setSelectionRange(input.value.length, input.value.length);
    let seen = 0, pos = 0;
    while (pos < input.value.length && seen < count) {
      if (/\d/.test(input.value[pos])) seen++;
      pos++;
    }
    pos = Math.max(4, pos);
    input.setSelectionRange(pos, pos);
  });
}

// shared/sticker-index.json
var sticker_index_default = {
  w0: [
    "biscuit",
    "\u041F\u0440\u0438\u0432\u0435\u0442!",
    "\u043F\u0435\u0447\u0435\u043D\u044C\u0435 \u043F\u0435\u0447\u0435\u043D\u044C\u043A\u0430 \u0441\u0441\u0430\u0438\u0442 \u0445\u0430\u0439 \u0437\u0434\u043E\u0440\u043E\u0432\u043E \u0437\u0434\u0430\u0440\u043E\u0432\u0430 \u0434\u043E\u0431\u0440\u044B\u0439 \u0434\u0435\u043D\u044C"
  ],
  w1: [
    "biscuit",
    "\u0421\u043F\u0430\u0441\u0438\u0431\u043E",
    "\u043F\u0435\u0447\u0435\u043D\u044C\u0435 \u043F\u0435\u0447\u0435\u043D\u044C\u043A\u0430 \u0441\u0441\u0430\u0438\u0442 \u0431\u043B\u0430\u0433\u043E\u0434\u0430\u0440\u044E \u0441\u043F\u0441 \u0441\u043F\u0430\u0441\u0438\u0431\u043E \u0431\u043E\u043B\u044C\u0448\u043E\u0435"
  ],
  w2: [
    "biscuit",
    "\u041B\u044E\u0431\u043B\u044E",
    "\u043F\u0435\u0447\u0435\u043D\u044C\u0435 \u043F\u0435\u0447\u0435\u043D\u044C\u043A\u0430 \u0441\u0441\u0430\u0438\u0442 \u043B\u044E\u0431\u043E\u0432\u044C \u0441\u0435\u0440\u0434\u0446\u0435 \u043B\u044E\u0431\u043B\u044E \u0442\u0435\u0431\u044F \u043E\u0431\u043D\u0438\u043C\u0430\u044E"
  ],
  w3: [
    "biscuit",
    "\u0421 \u041D\u043E\u0432\u044B\u043C \u0433\u043E\u0434\u043E\u043C!",
    "\u043F\u0435\u0447\u0435\u043D\u044C\u0435 \u043F\u0435\u0447\u0435\u043D\u044C\u043A\u0430 \u0441\u0441\u0430\u0438\u0442 \u043F\u0440\u0430\u0437\u0434\u043D\u0438\u043A \u0437\u0438\u043C\u0430 \u043F\u043E\u0437\u0434\u0440\u0430\u0432\u043B\u044F\u044E \u043D\u043E\u0432\u044B\u0439 \u0433\u043E\u0434 \u0451\u043B\u043A\u0430"
  ],
  w4: [
    "biscuit",
    "\u0414\u043E\u0431\u0440\u043E\u0435 \u0443\u0442\u0440\u043E",
    "\u043F\u0435\u0447\u0435\u043D\u044C\u0435 \u043F\u0435\u0447\u0435\u043D\u044C\u043A\u0430 \u0441\u0441\u0430\u0438\u0442 \u0434\u043E\u0431\u0440\u043E\u0433\u043E \u0443\u0442\u0440\u0430 \u043F\u0440\u043E\u0441\u043D\u0443\u043B\u0441\u044F"
  ],
  w5: [
    "biscuit",
    "\u0421\u043F\u043E\u043A\u043E\u0439\u043D\u043E\u0439 \u043D\u043E\u0447\u0438",
    "\u043F\u0435\u0447\u0435\u043D\u044C\u0435 \u043F\u0435\u0447\u0435\u043D\u044C\u043A\u0430 \u0441\u0441\u0430\u0438\u0442 \u0441\u043F\u0430\u0442\u044C \u0438\u0434\u0443 \u0441\u043F\u043E\u043A\u0438 \u0441\u043E\u043D \u0443\u0441\u0442\u0430\u043B"
  ],
  w6: [
    "biscuit",
    "\u0410\u0425\u0410\u0425\u0410",
    "\u043F\u0435\u0447\u0435\u043D\u044C\u0435 \u043F\u0435\u0447\u0435\u043D\u044C\u043A\u0430 \u0441\u0441\u0430\u0438\u0442 \u0445\u0430\u0445\u0430 \u0441\u043C\u0435\u0445 \u0441\u043C\u0435\u0448\u043D\u043E \u0440\u0436\u0443"
  ],
  w7: [
    "biscuit",
    "\u042F \u0442\u0443\u0442",
    "\u043F\u0435\u0447\u0435\u043D\u044C\u0435 \u043F\u0435\u0447\u0435\u043D\u044C\u043A\u0430 \u0441\u0441\u0430\u0438\u0442 \u0437\u0434\u0435\u0441\u044C \u043F\u0440\u0438\u0448\u0435\u043B \u043D\u0430 \u043C\u0435\u0441\u0442\u0435"
  ],
  w8: [
    "biscuit",
    "\u041E\u041A",
    "\u043F\u0435\u0447\u0435\u043D\u044C\u0435 \u043F\u0435\u0447\u0435\u043D\u044C\u043A\u0430 \u0441\u0441\u0430\u0438\u0442 \u043E\u043A\u0435\u0439 \u043B\u0430\u0434\u043D\u043E \u0445\u043E\u0440\u043E\u0448\u043E \u0434\u043E\u0433\u043E\u0432\u043E\u0440\u0438\u043B\u0438\u0441\u044C"
  ],
  w9: [
    "biscuit",
    "\u041D\u0443 \u0438 \u043D\u0443",
    "\u043F\u0435\u0447\u0435\u043D\u044C\u0435 \u043F\u0435\u0447\u0435\u043D\u044C\u043A\u0430 \u0441\u0441\u0430\u0438\u0442 \u043D\u0435\u043E\u0436\u0438\u0434\u0430\u043D\u043D\u043E \u0448\u043E\u043A \u043E\u0433\u043E"
  ],
  w10: [
    "biscuit",
    "\u041C\u0438\u043D\u0443\u0442\u043A\u0443",
    "\u043F\u0435\u0447\u0435\u043D\u044C\u0435 \u043F\u0435\u0447\u0435\u043D\u044C\u043A\u0430 \u0441\u0441\u0430\u0438\u0442 \u043F\u043E\u0434\u043E\u0436\u0434\u0438 \u0441\u0435\u043A\u0443\u043D\u0434\u0443 \u0441\u043A\u043E\u0440\u043E"
  ],
  w11: [
    "biscuit",
    "\u0421\u043E\u0440\u0440\u0438",
    "\u043F\u0435\u0447\u0435\u043D\u044C\u0435 \u043F\u0435\u0447\u0435\u043D\u044C\u043A\u0430 \u0441\u0441\u0430\u0438\u0442 \u0438\u0437\u0432\u0438\u043D\u0438 \u043F\u0440\u043E\u0441\u0442\u0438 \u0441\u043E\u0440\u0438"
  ],
  w12: [
    "biscuit",
    "\u041E\u0431\u043D\u044F\u043B",
    "\u043F\u0435\u0447\u0435\u043D\u044C\u0435 \u043F\u0435\u0447\u0435\u043D\u044C\u043A\u0430 \u0441\u0441\u0430\u0438\u0442 \u043E\u0431\u043D\u0438\u043C\u0430\u044E \u043E\u0431\u043D\u044F\u0442\u044C \u043E\u0431\u043D\u0438\u043C\u0430\u0448\u043A\u0438"
  ],
  w13: [
    "biscuit",
    "\u0423\u0440\u0430!",
    "\u043F\u0435\u0447\u0435\u043D\u044C\u0435 \u043F\u0435\u0447\u0435\u043D\u044C\u043A\u0430 \u0441\u0441\u0430\u0438\u0442 \u0443\u0440\u0430\u0430\u0430 \u043F\u043E\u0437\u0434\u0440\u0430\u0432\u043B\u044F\u044E \u043F\u043E\u0431\u0435\u0434\u0430"
  ],
  w14: [
    "biscuit",
    "\u0423\u0436\u0435 \u0435\u0434\u0443",
    "\u043F\u0435\u0447\u0435\u043D\u044C\u0435 \u043F\u0435\u0447\u0435\u043D\u044C\u043A\u0430 \u0441\u0441\u0430\u0438\u0442 \u0432 \u043F\u0443\u0442\u0438 \u0432\u044B\u0435\u0445\u0430\u043B \u0438\u0434\u0443 \u0431\u0435\u0433\u0443"
  ],
  w15: [
    "biscuit",
    "\u0421\u043F\u043E\u043A\u0438",
    "\u043F\u0435\u0447\u0435\u043D\u044C\u0435 \u043F\u0435\u0447\u0435\u043D\u044C\u043A\u0430 \u0441\u0441\u0430\u0438\u0442 \u0441\u043E\u043D \u0441\u043F\u043E\u043A\u043E\u0439\u043D\u043E\u0439 \u043D\u043E\u0447\u0438 \u043F\u043E\u043A\u0430"
  ],
  w16: [
    "biscuit",
    "\u041A\u043B\u0430\u0441\u0441!",
    "\u043F\u0435\u0447\u0435\u043D\u044C\u0435 \u043F\u0435\u0447\u0435\u043D\u044C\u043A\u0430 \u0441\u0441\u0430\u0438\u0442 \u0441\u0443\u043F\u0435\u0440 \u043A\u0440\u0443\u0442\u043E \u043E\u0442\u043B\u0438\u0447\u043D\u043E \u043D\u0440\u0430\u0432\u0438\u0442\u0441\u044F \u043A\u0430\u0439\u0444"
  ],
  w17: [
    "biscuit",
    "\u0427\u0422\u041E?",
    "\u043F\u0435\u0447\u0435\u043D\u044C\u0435 \u043F\u0435\u0447\u0435\u043D\u044C\u043A\u0430 \u0441\u0441\u0430\u0438\u0442 \u0447\u0435\u0433\u043E \u043F\u043E\u0447\u0435\u043C\u0443 \u0432\u043E\u043F\u0440\u043E\u0441"
  ],
  w18: [
    "biscuit",
    "\u0413\u0440\u0443\u0441\u0442\u044C",
    "\u043F\u0435\u0447\u0435\u043D\u044C\u0435 \u043F\u0435\u0447\u0435\u043D\u044C\u043A\u0430 \u0441\u0441\u0430\u0438\u0442 \u0433\u0440\u0443\u0441\u0442\u043D\u043E \u043F\u0435\u0447\u0430\u043B\u044C \u043F\u043B\u0430\u0447\u0443 \u0441\u043B\u0451\u0437\u044B"
  ],
  w19: [
    "biscuit",
    "\u041F\u043E\u043A\u0430!",
    "\u043F\u0435\u0447\u0435\u043D\u044C\u0435 \u043F\u0435\u0447\u0435\u043D\u044C\u043A\u0430 \u0441\u0441\u0430\u0438\u0442 \u0434\u043E \u0437\u0430\u0432\u0442\u0440\u0430 \u043F\u043E\u043A\u0430 \u0443\u0432\u0438\u0434\u0438\u043C\u0441\u044F"
  ],
  w20: [
    "biscuit",
    "\u041F\u043E\u0433\u043D\u0430\u043B\u0438",
    "\u043F\u0435\u0447\u0435\u043D\u044C\u0435 \u043F\u0435\u0447\u0435\u043D\u044C\u043A\u0430 \u0441\u0441\u0430\u0438\u0442 \u0434\u0430\u0432\u0430\u0439 \u043F\u043E\u0448\u043B\u0438 \u0433\u043E"
  ],
  w21: [
    "biscuit",
    "\u0421 \u0434\u043D\u0451\u043C \u0440\u043E\u0436\u0434\u0435\u043D\u0438\u044F",
    "\u043F\u0435\u0447\u0435\u043D\u044C\u0435 \u043F\u0435\u0447\u0435\u043D\u044C\u043A\u0430 \u0441\u0441\u0430\u0438\u0442 \u043F\u043E\u0437\u0434\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0434\u0440 \u043F\u0440\u0430\u0437\u0434\u043D\u0438\u043A"
  ],
  w22: [
    "biscuit",
    "\u0421\u043E\u0433\u043B\u0430\u0441\u0435\u043D",
    "\u043F\u0435\u0447\u0435\u043D\u044C\u0435 \u043F\u0435\u0447\u0435\u043D\u044C\u043A\u0430 \u0441\u0441\u0430\u0438\u0442 \u0441\u043E\u0433\u043B \u0434\u0430 \u043E\u043A \u0441\u043E\u0433\u043B\u0430\u0441\u043D\u0430"
  ],
  w23: [
    "biscuit",
    "\u041D\u0443 \u0431\u043B\u0438\u043D",
    "\u043F\u0435\u0447\u0435\u043D\u044C\u0435 \u043F\u0435\u0447\u0435\u043D\u044C\u043A\u0430 \u0441\u0441\u0430\u0438\u0442 \u0440\u0430\u0441\u0441\u0442\u0440\u043E\u0435\u043D \u0436\u0430\u043B\u044C \u043E\u0431\u0438\u0434\u043D\u043E"
  ],
  xwave: [
    "blobfox",
    "\u041F\u0440\u0438\u0432\u0435\u0442 \u043F\u043E\u043A\u0430 \u0437\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439 \u0432\u0441\u0442\u0440\u0435\u0447\u0430 \u0445\u0430\u0439",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 wave"
  ],
  xsanta: [
    "blobfox",
    "\u0421 \u041D\u043E\u0432\u044B\u043C \u0433\u043E\u0434\u043E\u043C \u0441\u0430\u043D\u0442\u0430 \u043C\u043E\u0440\u043E\u0437 \u043F\u0440\u0430\u0437\u0434\u043D\u0438\u043A \u0434\u0435\u043A\u0430\u0431\u0440\u044C \u0441\u043D\u0435\u0433 \u0437\u0438\u043C\u0430",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 santa"
  ],
  xheart: [
    "blobfox",
    "\u041B\u044E\u0431\u043B\u044E \u0441\u0435\u0440\u0434\u0435\u0447\u043A\u043E \u043B\u044E\u0431\u043E\u0432\u044C \u0441\u043F\u0430\u0441\u0438\u0431\u043E",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 heart"
  ],
  xhappy: [
    "blobfox",
    "\u0421\u0447\u0430\u0441\u0442\u044C\u0435 \u0443\u043B\u044B\u0431\u043A\u0430 \u0440\u0430\u0434\u043E\u0441\u0442\u044C \u0443\u0440\u0430",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 happy"
  ],
  xcofe: [
    "blobfox",
    "\u0414\u043E\u0431\u0440\u043E\u0435 \u0443\u0442\u0440\u043E \u043A\u043E\u0444\u0435 \u043A\u043E\u0444\u0435\u0439\u043A\u0443",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 cofe"
  ],
  xcry: [
    "blobfox",
    "\u041F\u043B\u0430\u0447\u0443 \u0441\u043B\u0451\u0437\u044B \u0433\u0440\u0443\u0441\u0442\u044C \u0433\u0440\u0443\u0441\u0442\u043D\u043E",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 cry"
  ],
  xthumbsup: [
    "blobfox",
    "\u0421\u0443\u043F\u0435\u0440 \u043A\u043B\u0430\u0441\u0441 \u043A\u0440\u0443\u0442\u043E \u043E\u043A \u0434\u0430 \u0445\u043E\u0440\u043E\u0448\u043E",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 thumbsup"
  ],
  xthumbsdown: [
    "blobfox",
    "\u041D\u0435\u0442 \u043F\u043B\u043E\u0445\u043E \u043D\u0435 \u043D\u0440\u0430\u0432\u0438\u0442\u0441\u044F",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 thumbsdown"
  ],
  xsleep: [
    "blobfox",
    "\u0421\u043F\u043E\u043A\u043E\u0439\u043D\u043E\u0439 \u043D\u043E\u0447\u0438 \u0441\u043E\u043D \u0441\u043F\u0430\u0442\u044C \u0443\u0441\u0442\u0430\u043B",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 sleep"
  ],
  xangry: [
    "blobfox",
    "\u0417\u043B\u044E\u0441\u044C \u0437\u043B\u043E\u0441\u0442\u044C \u0431\u0435\u0441\u0438\u0442",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 angry"
  ],
  xthink: [
    "blobfox",
    "\u0414\u0443\u043C\u0430\u044E \u0432\u043E\u043F\u0440\u043E\u0441 \u0438\u043D\u0442\u0435\u0440\u0435\u0441\u043D\u043E",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 think"
  ],
  xaww: [
    "blobfox",
    "\u041C\u0438\u043B\u043E \u043D\u0435\u0436\u043D\u043E\u0441\u0442\u044C \u0443\u043C\u0438\u043B\u0435\u043D\u0438\u0435",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 aww"
  ],
  xheadphones: [
    "blobfox",
    "\u0421\u043B\u0443\u0448\u0430\u044E \u043C\u0443\u0437\u044B\u043A\u0443 \u043D\u0430\u0443\u0448\u043D\u0438\u043A\u0438",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 headphones"
  ],
  xwink: [
    "blobfox",
    "\u041F\u043E\u0434\u043C\u0438\u0433\u0438\u0432\u0430\u044E \u043F\u0440\u0438\u0432\u0435\u0442",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 wink"
  ],
  xlaugh: [
    "blobfox",
    "\u0421\u043C\u0435\u0448\u043D\u043E \u0441\u043C\u0435\u0445 \u0430\u0445\u0430\u0445 \u0445\u0430 \u0445\u0430 \u0448\u0443\u0442\u043A\u0430",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 laugh"
  ],
  xcrylaugh: [
    "blobfox",
    "\u0421\u043C\u0435\u0445 \u0434\u043E \u0441\u043B\u0451\u0437 \u0440\u0436\u0443 \u0430\u0445\u0430\u0445",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 crylaugh"
  ],
  xsurprised: [
    "blobfox",
    "\u0423\u0434\u0438\u0432\u043B\u0435\u043D\u0438\u0435 \u043E\u0433\u043E \u0432\u0430\u0443",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 surprised"
  ],
  xshocked: [
    "blobfox",
    "\u0428\u043E\u043A \u043E\u0444\u0438\u0433\u0435\u0442\u044C \u043E\u0433\u043E",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 shocked"
  ],
  xcookie: [
    "blobfox",
    "\u041F\u0435\u0447\u0435\u043D\u044C\u0435 \u043F\u0435\u0447\u0435\u043D\u044C\u043A\u0430 \u0441\u043B\u0430\u0434\u043E\u0441\u0442\u0438",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 cookie"
  ],
  xsnuggle: [
    "blobfox",
    "\u041E\u0431\u044A\u044F\u0442\u0438\u044F \u043E\u0431\u043D\u0438\u043C\u0430\u044E \u043E\u0431\u043D\u044F\u0442\u044C \u0442\u0435\u043F\u043B\u043E",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 snuggle"
  ],
  xflower: [
    "blobfox",
    "\u0426\u0432\u0435\u0442\u043E\u043A \u043F\u043E\u0434\u0430\u0440\u043E\u043A \u0432\u0435\u0441\u043D\u0430",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 flower"
  ],
  xnomburger: [
    "blobfox",
    "\u0411\u0443\u0440\u0433\u0435\u0440 \u0433\u043E\u043B\u043E\u0434 \u0435\u0434\u0430",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 nomburger"
  ],
  xnompizza: [
    "blobfox",
    "\u041F\u0438\u0446\u0446\u0430 \u0432\u043A\u0443\u0441\u043D\u043E \u0435\u0434\u0430 \u043A\u0443\u0448\u0430\u0442\u044C",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 nompizza"
  ],
  xnomdonut: [
    "blobfox",
    "\u041F\u043E\u043D\u0447\u0438\u043A \u0441\u043B\u0430\u0434\u043A\u043E\u0435 \u0435\u0434\u0430",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 nomdonut"
  ],
  xnomicecream: [
    "blobfox",
    "\u041C\u043E\u0440\u043E\u0436\u0435\u043D\u043E\u0435 \u043B\u0435\u0442\u043E",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 nomicecream"
  ],
  xnomstrawberry: [
    "blobfox",
    "\u041A\u043B\u0443\u0431\u043D\u0438\u043A\u0430 \u044F\u0433\u043E\u0434\u0430 \u043B\u0435\u0442\u043E \u0435\u0434\u0430",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 nomstrawberry"
  ],
  xnombread: [
    "blobfox",
    "\u0425\u043B\u0435\u0431 \u0437\u0430\u0432\u0442\u0440\u0430\u043A \u0435\u0434\u0430",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 nombread"
  ],
  xnomcookie: [
    "blobfox",
    "\u041F\u0435\u0447\u0435\u043D\u044C\u043A\u0430 \u0435\u043C \u0435\u0434\u0430",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 nomcookie"
  ],
  xnomcake: [
    "blobfox",
    "\u0422\u043E\u0440\u0442 \u0434\u0435\u043D\u044C \u0440\u043E\u0436\u0434\u0435\u043D\u0438\u044F \u0435\u0434\u0430 \u043F\u0440\u0430\u0437\u0434\u043D\u0438\u043A",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 nomcake"
  ],
  xnommelon: [
    "blobfox",
    "\u0410\u0440\u0431\u0443\u0437 \u043B\u0435\u0442\u043E \u0436\u0430\u0440\u0430",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 nommelon"
  ],
  xnomegg: [
    "blobfox",
    "\u042F\u0439\u0446\u043E \u0437\u0430\u0432\u0442\u0440\u0430\u043A",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 nomegg"
  ],
  xtea: [
    "blobfox",
    "\u0427\u0430\u0439 \u0434\u043E\u0431\u0440\u043E\u0435 \u0443\u0442\u0440\u043E",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 tea"
  ],
  xcomfy: [
    "blobfox",
    "\u0423\u044E\u0442 \u043F\u043B\u0435\u0434 \u0432\u0435\u0447\u0435\u0440 \u0442\u0435\u043F\u043B\u043E",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 comfy"
  ],
  xcomfyhappy: [
    "blobfox",
    "\u0422\u0435\u043F\u043B\u043E \u043F\u043B\u0435\u0434 \u0440\u0430\u0434\u043E\u0441\u0442\u044C",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 comfyhappy"
  ],
  xcomfycofe: [
    "blobfox",
    "\u0423\u0442\u0440\u043E \u043A\u043E\u0444\u0435 \u0443\u044E\u0442",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 comfycofe"
  ],
  xcomfytea: [
    "blobfox",
    "\u0412\u0435\u0447\u0435\u0440 \u0447\u0430\u0439 \u0434\u043E\u043C\u0430",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 comfytea"
  ],
  xcomfycomputer: [
    "blobfox",
    "\u041A\u043E\u043C\u043F\u044C\u044E\u0442\u0435\u0440 \u0440\u0430\u0431\u043E\u0442\u0430 \u0434\u043E\u043C\u0430",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 comfycomputer"
  ],
  xcomputer: [
    "blobfox",
    "\u0420\u0430\u0431\u043E\u0442\u0430 \u043A\u043E\u043C\u043F\u044C\u044E\u0442\u0435\u0440 \u0437\u0430\u043D\u044F\u0442",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 computer"
  ],
  xcamera: [
    "blobfox",
    "\u0424\u043E\u0442\u043E \u043A\u0430\u043C\u0435\u0440\u0430 \u0441\u0435\u043B\u0444\u0438",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 camera"
  ],
  xartist: [
    "blobfox",
    "\u0425\u0443\u0434\u043E\u0436\u043D\u0438\u043A \u0440\u0438\u0441\u0443\u044E \u0442\u0432\u043E\u0440\u0447\u0435\u0441\u0442\u0432\u043E",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 artist"
  ],
  xastronout: [
    "blobfox",
    "\u041A\u043E\u0441\u043C\u043E\u0441 \u043A\u043E\u0441\u043C\u043E\u043D\u0430\u0432\u0442",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 astronout"
  ],
  xread: [
    "blobfox",
    "\u041A\u043D\u0438\u0433\u0438 \u0447\u0438\u0442\u0430\u044E \u0443\u0447\u0451\u0431\u0430",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 read"
  ],
  xscience: [
    "blobfox",
    "\u041D\u0430\u0443\u043A\u0430 \u0443\u0447\u0451\u0431\u0430 \u044D\u043A\u0441\u043F\u0435\u0440\u0438\u043C\u0435\u043D\u0442",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 science"
  ],
  xdetective: [
    "blobfox",
    "\u0414\u0435\u0442\u0435\u043A\u0442\u0438\u0432 \u043F\u043E\u0438\u0441\u043A",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 detective"
  ],
  xconfused: [
    "blobfox",
    "\u041D\u0435 \u043F\u043E\u043D\u044F\u043B \u0447\u0442\u043E \u0432\u043E\u043F\u0440\u043E\u0441 \u043D\u0435\u043F\u043E\u043D\u044F\u0442\u043D\u043E",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 confused"
  ],
  xsignyes: [
    "blobfox",
    "\u0414\u0430 \u0441\u043E\u0433\u043B\u0430\u0441\u0435\u043D \u043E\u043A",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 signyes"
  ],
  xsignno: [
    "blobfox",
    "\u041D\u0435\u0442 \u043D\u0435 \u0445\u043E\u0447\u0443",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 signno"
  ],
  xsignthx: [
    "blobfox",
    "\u0421\u043F\u0430\u0441\u0438\u0431\u043E \u0431\u043B\u0430\u0433\u043E\u0434\u0430\u0440\u044E",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 signthx"
  ],
  xfacepalm: [
    "blobfox",
    "\u0420\u0443\u043A\u0430\u043B\u0438\u0446\u043E \u0431\u043B\u0438\u043D \u0441\u0442\u044B\u0434",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 facepalm"
  ],
  xdoubt: [
    "blobfox",
    "\u0421\u043E\u043C\u043D\u0435\u043D\u0438\u0435 \u0441\u043E\u043C\u043D\u0435\u0432\u0430\u044E\u0441\u044C",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 doubt"
  ],
  xdizzy: [
    "blobfox",
    "\u0413\u043E\u043B\u043E\u0432\u0430 \u043A\u0440\u0443\u0433\u043E\u043C \u0443\u0441\u0442\u0430\u043B",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 dizzy"
  ],
  xshy: [
    "blobfox",
    "\u0421\u0442\u0435\u0441\u043D\u044F\u044E\u0441\u044C \u0441\u0442\u044B\u0434 \u0441\u043C\u0443\u0449\u0435\u043D\u0438\u0435",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 shy"
  ],
  xblush: [
    "blobfox",
    "\u041A\u0440\u0430\u0441\u043D\u0435\u044E \u0441\u043C\u0443\u0449\u0435\u043D\u0438\u0435",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 blush"
  ],
  xblushmore: [
    "blobfox",
    "\u0417\u0430\u0441\u043C\u0443\u0449\u0430\u043B\u0441\u044F \u0441\u043C\u0443\u0449\u0435\u043D\u0438\u0435 \u043B\u044E\u0431\u043E\u0432\u044C",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 blushmore"
  ],
  xheartcute: [
    "blobfox",
    "\u0421\u0435\u0440\u0434\u0435\u0447\u043A\u043E \u043B\u044E\u0431\u043B\u044E \u043B\u044E\u0431\u043E\u0432\u044C \u043E\u0431\u043E\u0436\u0430\u044E",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 heartcute"
  ],
  xsmug: [
    "blobfox",
    "\u0414\u043E\u0432\u043E\u043B\u0435\u043D \u0443\u0445\u043C\u044B\u043B\u043A\u0430 \u0445\u0438\u0442\u0440\u043E",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 smug"
  ],
  xsmirk: [
    "blobfox",
    "\u0425\u0438\u0442\u0440\u044B\u0439 \u0443\u043B\u044B\u0431\u043A\u0430",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 smirk"
  ],
  xmlem: [
    "blobfox",
    "\u042F\u0437\u044B\u043A \u0434\u0440\u0430\u0437\u043D\u044E",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 mlem"
  ],
  xcute: [
    "blobfox",
    "\u041C\u0438\u043B\u0430\u0448\u043A\u0430 \u043C\u0438\u043B\u043E",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 cute"
  ],
  xuwu: [
    "blobfox",
    "\u041C\u0438\u043B\u0430\u0448\u043A\u0430 \u0443\u043B\u044B\u0431\u043A\u0430",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 uwu"
  ],
  xowo: [
    "blobfox",
    "\u0423\u0434\u0438\u0432\u043B\u0435\u043D\u0438\u0435 \u0433\u043B\u0430\u0437\u0430",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 owo"
  ],
  xbonk: [
    "blobfox",
    "\u0411\u0443\u043C \u0441\u0442\u0443\u043A",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 bonk"
  ],
  xboop: [
    "blobfox",
    "\u0422\u044B\u043A \u043D\u043E\u0441\u0438\u043A \u043F\u0440\u0438\u0432\u0435\u0442",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 boop"
  ],
  xboopcute: [
    "blobfox",
    "\u0422\u044B\u043A \u043C\u0438\u043B\u043E",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 boopcute"
  ],
  xboopblush: [
    "blobfox",
    "\u0422\u044B\u043A \u0441\u043C\u0443\u0449\u0435\u043D\u0438\u0435",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 boopblush"
  ],
  xbox: [
    "blobfox",
    "\u041A\u043E\u0440\u043E\u0431\u043A\u0430 \u0441\u044E\u0440\u043F\u0440\u0438\u0437",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 box"
  ],
  xcat: [
    "blobfox",
    "\u041A\u043E\u0442 \u043A\u043E\u0442\u0438\u043A \u043A\u043E\u0448\u043A\u0430",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 cat"
  ],
  xcatsnuggle: [
    "blobfox",
    "\u041A\u043E\u0442\u0438\u043A \u043E\u0431\u043D\u0438\u043C\u0430\u044E \u043A\u043E\u0442 \u043B\u044E\u0431\u043E\u0432\u044C",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 catsnuggle"
  ],
  xcactus: [
    "blobfox",
    "\u041A\u0430\u043A\u0442\u0443\u0441 \u0440\u0430\u0441\u0442\u0435\u043D\u0438\u0435 \u043A\u043E\u043B\u044E\u0447\u0438\u0439",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 cactus"
  ],
  xbongo: [
    "blobfox",
    "\u041C\u0443\u0437\u044B\u043A\u0430 \u0431\u0430\u0440\u0430\u0431\u0430\u043D",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 bongo"
  ],
  xcheer: [
    "blobfox",
    "\u0423\u0440\u0430 \u0440\u0430\u0434\u043E\u0441\u0442\u044C \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0430 \u043F\u043E\u0431\u0435\u0434\u0430",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 cheer"
  ],
  xcheck: [
    "blobfox",
    "\u0413\u043E\u0442\u043E\u0432\u043E \u0433\u0430\u043B\u043E\u0447\u043A\u0430 \u043E\u043A",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 check"
  ],
  xeyes: [
    "blobfox",
    "\u0413\u043B\u0430\u0437\u0430 \u0441\u043C\u043E\u0442\u0440\u044E \u0432\u0438\u0436\u0443",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 eyes"
  ],
  xgoogly: [
    "blobfox",
    "\u0411\u043E\u043B\u044C\u0448\u0438\u0435 \u0433\u043B\u0430\u0437\u0430 \u0443\u0434\u0438\u0432\u043B\u0435\u043D\u0438\u0435",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 googly"
  ],
  xworried: [
    "blobfox",
    "\u0412\u043E\u043B\u043D\u0443\u044E\u0441\u044C \u0442\u0440\u0435\u0432\u043E\u0433\u0430 \u043F\u0435\u0440\u0435\u0436\u0438\u0432\u0430\u044E",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 worried"
  ],
  xsad: [
    "blobfox",
    "\u0413\u0440\u0443\u0441\u0442\u043D\u043E \u0433\u0440\u0443\u0441\u0442\u044C \u043F\u0435\u0447\u0430\u043B\u044C",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 sad"
  ],
  xscared: [
    "blobfox",
    "\u0421\u0442\u0440\u0430\u0448\u043D\u043E \u0441\u0442\u0440\u0430\u0445 \u0431\u043E\u044E\u0441\u044C",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 scared"
  ],
  xterrified: [
    "blobfox",
    "\u0423\u0436\u0430\u0441 \u0441\u0442\u0440\u0430\u0448\u043D\u043E \u0431\u043E\u044E\u0441\u044C",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 terrified"
  ],
  xangrylaugh: [
    "blobfox",
    "\u0417\u043B\u043E\u0439 \u0441\u043C\u0435\u0445",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 angrylaugh"
  ],
  xannoyed: [
    "blobfox",
    "\u0420\u0430\u0437\u0434\u0440\u0430\u0436\u0435\u043D\u0438\u0435 \u0437\u043B\u043E\u0441\u0442\u044C",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 annoyed"
  ],
  xnotamused: [
    "blobfox",
    "\u041D\u0435 \u0441\u043C\u0435\u0448\u043D\u043E \u0441\u043A\u0443\u0447\u043D\u043E",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 notamused"
  ],
  xthinking: [
    "blobfox",
    "\u0417\u0430\u0434\u0443\u043C\u0430\u043B\u0441\u044F \u0434\u0443\u043C\u0430\u044E \u043C\u044B\u0441\u043B\u044C",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 thinking"
  ],
  xsnug: [
    "blobfox",
    "\u041F\u043B\u0435\u0434 \u0443\u044E\u0442 \u0441\u043E\u043D",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 snug"
  ],
  xmelt: [
    "blobfox",
    "\u0422\u0430\u044E \u0436\u0430\u0440\u0430 \u0443\u0441\u0442\u0430\u043B",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 melt"
  ],
  xmelthappy: [
    "blobfox",
    "\u0422\u0430\u044E \u043B\u044E\u0431\u043E\u0432\u044C \u043C\u0438\u043B\u043E",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 melthappy"
  ],
  xlaughsweat: [
    "blobfox",
    "\u041D\u0435\u043B\u043E\u0432\u043A\u043E \u0441\u043C\u0435\u0445",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 laughsweat"
  ],
  xsweating: [
    "blobfox",
    "\u0412\u043E\u043B\u043D\u0443\u044E\u0441\u044C \u0436\u0430\u0440\u0430",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 sweating"
  ],
  xlurk: [
    "blobfox",
    "\u041F\u043E\u0434\u0433\u043B\u044F\u0434\u044B\u0432\u0430\u044E \u0441\u043C\u043E\u0442\u0440\u044E",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 lurk"
  ],
  xlurkaww: [
    "blobfox",
    "\u0412\u044B\u0433\u043B\u044F\u0434\u044B\u0432\u0430\u044E \u043C\u0438\u043B\u043E",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 lurkaww"
  ],
  xpeek: [
    "blobfox",
    "\u041A\u0443 \u043F\u0440\u0438\u0432\u0435\u0442 \u0432\u044B\u0433\u043B\u044F\u0434\u044B\u0432\u0430\u044E",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 peek"
  ],
  xwater: [
    "blobfox",
    "\u0412\u043E\u0434\u0430 \u043F\u0438\u0442\u044C",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 water"
  ],
  xwet: [
    "blobfox",
    "\u041C\u043E\u043A\u0440\u044B\u0439 \u0434\u043E\u0436\u0434\u044C \u0432\u043E\u0434\u0430",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 wet"
  ],
  xsip: [
    "blobfox",
    "\u041F\u044C\u044E \u0447\u0430\u0439 \u043A\u043E\u0444\u0435",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 sip"
  ],
  xghost: [
    "blobfox",
    "\u041F\u0440\u0438\u0432\u0438\u0434\u0435\u043D\u0438\u0435 \u0431\u0443",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 ghost"
  ],
  xupset: [
    "blobfox",
    "\u0420\u0430\u0441\u0441\u0442\u0440\u043E\u0435\u043D \u043E\u0431\u0438\u0434\u0430",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 upset"
  ],
  xdealwithit: [
    "blobfox",
    "\u041A\u0440\u0443\u0442\u043E \u043E\u0447\u043A\u0438",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 dealwithit"
  ],
  xnerd: [
    "blobfox",
    "\u0423\u043C\u043D\u0438\u043A \u043E\u0447\u043A\u0438",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 nerd"
  ],
  xflowerhair: [
    "blobfox",
    "\u0426\u0432\u0435\u0442\u044B \u0432\u0435\u0441\u043D\u0430 \u043C\u0438\u043B\u043E",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 flowerhair"
  ],
  xhyper: [
    "blobfox",
    "\u0412\u043E\u0441\u0442\u043E\u0440\u0433 \u0443\u0440\u0430",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 hyper"
  ],
  xwhaaaat: [
    "blobfox",
    "\u0427\u0442\u043E \u043E\u0433\u043E \u0443\u0434\u0438\u0432\u043B\u0435\u043D\u0438\u0435",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 whaaaat"
  ],
  xwhoaa: [
    "blobfox",
    "\u041E\u0433\u043E \u0432\u0430\u0443",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 whoaa"
  ],
  xtableflip: [
    "blobfox",
    "\u0421\u0442\u043E\u043B \u0437\u043B\u043E\u0441\u0442\u044C \u0445\u0432\u0430\u0442\u0438\u0442",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 tableflip"
  ],
  xupsidedown: [
    "blobfox",
    "\u0412\u0432\u0435\u0440\u0445 \u043D\u043E\u0433\u0430\u043C\u0438 \u0448\u0443\u0442\u043A\u0430",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 upsidedown"
  ],
  x0_0: [
    "blobfox",
    "\u0411\u043E\u043B\u044C\u0448\u0438\u0435 \u0433\u043B\u0430\u0437\u0430 \u0447\u0442\u043E",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 0_0"
  ],
  xfloof: [
    "blobfox",
    "\u041F\u0443\u0448\u0438\u0441\u0442\u044B\u0439 \u0434\u0440\u0443\u0433",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 floof"
  ],
  xfloofcute: [
    "blobfox",
    "\u041F\u0443\u0448\u0438\u0441\u0442\u0438\u043A \u043C\u0438\u043B\u043E",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 floofcute"
  ],
  xfloofcofe: [
    "blobfox",
    "\u041F\u0443\u0448\u0438\u0441\u0442\u0438\u043A \u0443\u0442\u0440\u043E \u043A\u043E\u0444\u0435",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 floofcofe"
  ],
  xnombook: [
    "blobfox",
    "\u041A\u043D\u0438\u0433\u0430 \u0443\u0447\u0451\u0431\u0430",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 nombook"
  ],
  xprelurkdonut: [
    "blobfox",
    "\u041F\u043E\u043D\u0447\u0438\u043A \u0441\u043B\u0430\u0434\u043A\u043E\u0435",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 prelurkdonut"
  ],
  xprelurkcofe: [
    "blobfox",
    "\u041A\u043E\u0444\u0435 \u0434\u043E\u0431\u0440\u043E\u0435 \u0443\u0442\u0440\u043E",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 prelurkcofe"
  ],
  xbase: [
    "blobfox",
    "\u041F\u0440\u0438\u0432\u0435\u0442 \u0434\u0440\u0443\u0433",
    "\u041B\u0438\u0441 \u043B\u0438\u0441\u0430 \u043B\u0438\u0441\u0451\u043D\u043E\u043A \u043B\u0438\u0441\u0438\u0447\u043A\u0430 "
  ],
  bheart: [
    "bunhd",
    "\u041B\u044E\u0431\u043B\u044E \u0441\u0435\u0440\u0434\u0435\u0447\u043A\u043E \u043B\u044E\u0431\u043E\u0432\u044C \u0441\u043F\u0430\u0441\u0438\u0431\u043E",
    "\u0417\u0430\u044F\u0446 \u0437\u0430\u0439\u0447\u0438\u043A \u043A\u0440\u043E\u043B\u0438\u043A \u0437\u0430\u044F heart"
  ],
  bhappy: [
    "bunhd",
    "\u0421\u0447\u0430\u0441\u0442\u044C\u0435 \u0443\u043B\u044B\u0431\u043A\u0430 \u0440\u0430\u0434\u043E\u0441\u0442\u044C \u0443\u0440\u0430",
    "\u0417\u0430\u044F\u0446 \u0437\u0430\u0439\u0447\u0438\u043A \u043A\u0440\u043E\u043B\u0438\u043A \u0437\u0430\u044F happy"
  ],
  bcry: [
    "bunhd",
    "\u041F\u043B\u0430\u0447\u0443 \u0441\u043B\u0451\u0437\u044B \u0433\u0440\u0443\u0441\u0442\u044C \u0433\u0440\u0443\u0441\u0442\u043D\u043E",
    "\u0417\u0430\u044F\u0446 \u0437\u0430\u0439\u0447\u0438\u043A \u043A\u0440\u043E\u043B\u0438\u043A \u0437\u0430\u044F cry"
  ],
  bsleep: [
    "bunhd",
    "\u0421\u043F\u043E\u043A\u043E\u0439\u043D\u043E\u0439 \u043D\u043E\u0447\u0438 \u0441\u043E\u043D \u0441\u043F\u0430\u0442\u044C \u0443\u0441\u0442\u0430\u043B",
    "\u0417\u0430\u044F\u0446 \u0437\u0430\u0439\u0447\u0438\u043A \u043A\u0440\u043E\u043B\u0438\u043A \u0437\u0430\u044F sleep"
  ],
  bangry: [
    "bunhd",
    "\u0417\u043B\u044E\u0441\u044C \u0437\u043B\u043E\u0441\u0442\u044C \u0431\u0435\u0441\u0438\u0442",
    "\u0417\u0430\u044F\u0446 \u0437\u0430\u0439\u0447\u0438\u043A \u043A\u0440\u043E\u043B\u0438\u043A \u0437\u0430\u044F angry"
  ],
  bthink: [
    "bunhd",
    "\u0414\u0443\u043C\u0430\u044E \u0432\u043E\u043F\u0440\u043E\u0441 \u0438\u043D\u0442\u0435\u0440\u0435\u0441\u043D\u043E",
    "\u0417\u0430\u044F\u0446 \u0437\u0430\u0439\u0447\u0438\u043A \u043A\u0440\u043E\u043B\u0438\u043A \u0437\u0430\u044F think"
  ],
  baww: [
    "bunhd",
    "\u041C\u0438\u043B\u043E \u043D\u0435\u0436\u043D\u043E\u0441\u0442\u044C \u0443\u043C\u0438\u043B\u0435\u043D\u0438\u0435",
    "\u0417\u0430\u044F\u0446 \u0437\u0430\u0439\u0447\u0438\u043A \u043A\u0440\u043E\u043B\u0438\u043A \u0437\u0430\u044F aww"
  ],
  bcomfy: [
    "bunhd",
    "\u0423\u044E\u0442 \u043F\u043B\u0435\u0434 \u0432\u0435\u0447\u0435\u0440 \u0442\u0435\u043F\u043B\u043E",
    "\u0417\u0430\u044F\u0446 \u0437\u0430\u0439\u0447\u0438\u043A \u043A\u0440\u043E\u043B\u0438\u043A \u0437\u0430\u044F comfy"
  ],
  bcomfysleep: [
    "bunhd",
    "\u0421\u043F\u0430\u0442\u044C \u0443\u044E\u0442\u043D\u043E \u0441\u043E\u043D \u0443\u0441\u0442\u0430\u043B",
    "\u0417\u0430\u044F\u0446 \u0437\u0430\u0439\u0447\u0438\u043A \u043A\u0440\u043E\u043B\u0438\u043A \u0437\u0430\u044F comfysleep"
  ],
  bcomfyhappy: [
    "bunhd",
    "\u0422\u0435\u043F\u043B\u043E \u043F\u043B\u0435\u0434 \u0440\u0430\u0434\u043E\u0441\u0442\u044C",
    "\u0417\u0430\u044F\u0446 \u0437\u0430\u0439\u0447\u0438\u043A \u043A\u0440\u043E\u043B\u0438\u043A \u0437\u0430\u044F comfyhappy"
  ],
  bsmug: [
    "bunhd",
    "\u0414\u043E\u0432\u043E\u043B\u0435\u043D \u0443\u0445\u043C\u044B\u043B\u043A\u0430 \u0445\u0438\u0442\u0440\u043E",
    "\u0417\u0430\u044F\u0446 \u0437\u0430\u0439\u0447\u0438\u043A \u043A\u0440\u043E\u043B\u0438\u043A \u0437\u0430\u044F smug"
  ],
  bmlem: [
    "bunhd",
    "\u042F\u0437\u044B\u043A \u0434\u0440\u0430\u0437\u043D\u044E",
    "\u0417\u0430\u044F\u0446 \u0437\u0430\u0439\u0447\u0438\u043A \u043A\u0440\u043E\u043B\u0438\u043A \u0437\u0430\u044F mlem"
  ],
  buwu: [
    "bunhd",
    "\u041C\u0438\u043B\u0430\u0448\u043A\u0430 \u0443\u043B\u044B\u0431\u043A\u0430",
    "\u0417\u0430\u044F\u0446 \u0437\u0430\u0439\u0447\u0438\u043A \u043A\u0440\u043E\u043B\u0438\u043A \u0437\u0430\u044F uwu"
  ],
  bowo: [
    "bunhd",
    "\u0423\u0434\u0438\u0432\u043B\u0435\u043D\u0438\u0435 \u0433\u043B\u0430\u0437\u0430",
    "\u0417\u0430\u044F\u0446 \u0437\u0430\u0439\u0447\u0438\u043A \u043A\u0440\u043E\u043B\u0438\u043A \u0437\u0430\u044F owo"
  ],
  bgoogly: [
    "bunhd",
    "\u0411\u043E\u043B\u044C\u0448\u0438\u0435 \u0433\u043B\u0430\u0437\u0430 \u0443\u0434\u0438\u0432\u043B\u0435\u043D\u0438\u0435",
    "\u0417\u0430\u044F\u0446 \u0437\u0430\u0439\u0447\u0438\u043A \u043A\u0440\u043E\u043B\u0438\u043A \u0437\u0430\u044F googly"
  ],
  bgrumpy: [
    "bunhd",
    "\u0425\u043C\u0443\u0440\u044B\u0439 \u043D\u0435\u0434\u043E\u0432\u043E\u043B\u0435\u043D \u043E\u0431\u0438\u0434\u0430",
    "\u0417\u0430\u044F\u0446 \u0437\u0430\u0439\u0447\u0438\u043A \u043A\u0440\u043E\u043B\u0438\u043A \u0437\u0430\u044F grumpy"
  ],
  bsad: [
    "bunhd",
    "\u0413\u0440\u0443\u0441\u0442\u043D\u043E \u0433\u0440\u0443\u0441\u0442\u044C \u043F\u0435\u0447\u0430\u043B\u044C",
    "\u0417\u0430\u044F\u0446 \u0437\u0430\u0439\u0447\u0438\u043A \u043A\u0440\u043E\u043B\u0438\u043A \u0437\u0430\u044F sad"
  ],
  bthinking: [
    "bunhd",
    "\u0417\u0430\u0434\u0443\u043C\u0430\u043B\u0441\u044F \u0434\u0443\u043C\u0430\u044E \u043C\u044B\u0441\u043B\u044C",
    "\u0417\u0430\u044F\u0446 \u0437\u0430\u0439\u0447\u0438\u043A \u043A\u0440\u043E\u043B\u0438\u043A \u0437\u0430\u044F thinking"
  ],
  blurk: [
    "bunhd",
    "\u041F\u043E\u0434\u0433\u043B\u044F\u0434\u044B\u0432\u0430\u044E \u0441\u043C\u043E\u0442\u0440\u044E",
    "\u0417\u0430\u044F\u0446 \u0437\u0430\u0439\u0447\u0438\u043A \u043A\u0440\u043E\u043B\u0438\u043A \u0437\u0430\u044F lurk"
  ],
  blurkaww: [
    "bunhd",
    "\u0412\u044B\u0433\u043B\u044F\u0434\u044B\u0432\u0430\u044E \u043C\u0438\u043B\u043E",
    "\u0417\u0430\u044F\u0446 \u0437\u0430\u0439\u0447\u0438\u043A \u043A\u0440\u043E\u043B\u0438\u043A \u0437\u0430\u044F lurkaww"
  ],
  bpeek: [
    "bunhd",
    "\u041A\u0443 \u043F\u0440\u0438\u0432\u0435\u0442 \u0432\u044B\u0433\u043B\u044F\u0434\u044B\u0432\u0430\u044E",
    "\u0417\u0430\u044F\u0446 \u0437\u0430\u0439\u0447\u0438\u043A \u043A\u0440\u043E\u043B\u0438\u043A \u0437\u0430\u044F peek"
  ],
  bidle: [
    "bunhd",
    "\u0416\u0434\u0443 \u0442\u0438\u0445\u043E",
    "\u0417\u0430\u044F\u0446 \u0437\u0430\u0439\u0447\u0438\u043A \u043A\u0440\u043E\u043B\u0438\u043A \u0437\u0430\u044F idle"
  ],
  bprelurkdonut: [
    "bunhd",
    "\u041F\u043E\u043D\u0447\u0438\u043A \u0441\u043B\u0430\u0434\u043A\u043E\u0435",
    "\u0417\u0430\u044F\u0446 \u0437\u0430\u0439\u0447\u0438\u043A \u043A\u0440\u043E\u043B\u0438\u043A \u0437\u0430\u044F prelurkdonut"
  ],
  bprelurkcofe: [
    "bunhd",
    "\u041A\u043E\u0444\u0435 \u0434\u043E\u0431\u0440\u043E\u0435 \u0443\u0442\u0440\u043E",
    "\u0417\u0430\u044F\u0446 \u0437\u0430\u0439\u0447\u0438\u043A \u043A\u0440\u043E\u043B\u0438\u043A \u0437\u0430\u044F prelurkcofe"
  ],
  bbase: [
    "bunhd",
    "\u041F\u0440\u0438\u0432\u0435\u0442 \u0434\u0440\u0443\u0433",
    "\u0417\u0430\u044F\u0446 \u0437\u0430\u0439\u0447\u0438\u043A \u043A\u0440\u043E\u043B\u0438\u043A \u0437\u0430\u044F "
  ],
  h1: [
    "helen",
    "\u0421\u043C\u0435\u0445 \u0441\u043C\u0435\u0448\u043D\u043E \u0440\u0436\u0443 \u0430\u0445\u0430\u0445",
    "\u0425\u0435\u043B\u0435\u043D \u042D\u043B\u0435\u043D \u0434\u0435\u0432\u0443\u0448\u043A\u0430 \u043D\u0435\u0439\u0440\u043E"
  ],
  h2: [
    "helen",
    "\u0427\u0442\u043E \u043E\u0433\u043E \u0432\u043E\u043F\u0440\u043E\u0441",
    "\u0425\u0435\u043B\u0435\u043D \u042D\u043B\u0435\u043D \u0434\u0435\u0432\u0443\u0448\u043A\u0430 \u043D\u0435\u0439\u0440\u043E"
  ],
  h3: [
    "helen",
    "\u041E\u0439 \u0431\u043B\u0438\u043D \u043B\u0438\u0446\u043E",
    "\u0425\u0435\u043B\u0435\u043D \u042D\u043B\u0435\u043D \u0434\u0435\u0432\u0443\u0448\u043A\u0430 \u043D\u0435\u0439\u0440\u043E"
  ],
  h4: [
    "helen",
    "\u041F\u043E\u0433\u043D\u0430\u043B\u0438 \u0434\u0430\u0432\u0430\u0439",
    "\u0425\u0435\u043B\u0435\u043D \u042D\u043B\u0435\u043D \u0434\u0435\u0432\u0443\u0448\u043A\u0430 \u043D\u0435\u0439\u0440\u043E"
  ],
  h5: [
    "helen",
    "\u0421\u0435\u0440\u0434\u0435\u0447\u043A\u043E \u043B\u044E\u0431\u043B\u044E \u043B\u044E\u0431\u043E\u0432\u044C",
    "\u0425\u0435\u043B\u0435\u043D \u042D\u043B\u0435\u043D \u0434\u0435\u0432\u0443\u0448\u043A\u0430 \u043D\u0435\u0439\u0440\u043E"
  ],
  h6: [
    "helen",
    "\u041F\u043E\u043C\u043E\u0433\u0438\u0442\u0435 \u043F\u0430\u043D\u0438\u043A\u0430",
    "\u0425\u0435\u043B\u0435\u043D \u042D\u043B\u0435\u043D \u0434\u0435\u0432\u0443\u0448\u043A\u0430 \u043D\u0435\u0439\u0440\u043E"
  ],
  h7: [
    "helen",
    "\u0421\u043F\u043B\u044E \u0441\u043E\u043D \u043D\u043E\u0447\u044C \u0443\u0441\u0442\u0430\u043B\u0430",
    "\u0425\u0435\u043B\u0435\u043D \u042D\u043B\u0435\u043D \u0434\u0435\u0432\u0443\u0448\u043A\u0430 \u043D\u0435\u0439\u0440\u043E"
  ],
  h8: [
    "helen",
    "\u0414\u0443\u043C\u0430\u044E \u0438\u043D\u0442\u0435\u0440\u0435\u0441\u043D\u043E",
    "\u0425\u0435\u043B\u0435\u043D \u042D\u043B\u0435\u043D \u0434\u0435\u0432\u0443\u0448\u043A\u0430 \u043D\u0435\u0439\u0440\u043E"
  ],
  h9: [
    "helen",
    "\u0414\u0430 \u0443\u0440\u0430 \u043E\u0442\u043B\u0438\u0447\u043D\u043E",
    "\u0425\u0435\u043B\u0435\u043D \u042D\u043B\u0435\u043D \u0434\u0435\u0432\u0443\u0448\u043A\u0430 \u043D\u0435\u0439\u0440\u043E"
  ],
  h10: [
    "helen",
    "\u041D\u0435 \u0443\u0432\u0435\u0440\u0435\u043D\u0430 \u0441\u043E\u043C\u043D\u0435\u043D\u0438\u0435",
    "\u0425\u0435\u043B\u0435\u043D \u042D\u043B\u0435\u043D \u0434\u0435\u0432\u0443\u0448\u043A\u0430 \u043D\u0435\u0439\u0440\u043E"
  ],
  h11: [
    "helen",
    "\u0421\u043F\u0430\u0441\u0438\u0431\u043E \u0431\u043B\u0430\u0433\u043E\u0434\u0430\u0440\u044E",
    "\u0425\u0435\u043B\u0435\u043D \u042D\u043B\u0435\u043D \u0434\u0435\u0432\u0443\u0448\u043A\u0430 \u043D\u0435\u0439\u0440\u043E"
  ],
  h12: [
    "helen",
    "\u041E \u043D\u0435\u0442 \u0433\u0440\u0443\u0441\u0442\u044C",
    "\u0425\u0435\u043B\u0435\u043D \u042D\u043B\u0435\u043D \u0434\u0435\u0432\u0443\u0448\u043A\u0430 \u043D\u0435\u0439\u0440\u043E"
  ],
  h13: [
    "helen",
    "\u0412\u0441\u0451 \u0445\u043E\u0440\u043E\u0448\u043E \u043F\u0440\u0438\u0432\u0435\u0442",
    "\u0425\u0435\u043B\u0435\u043D \u042D\u043B\u0435\u043D \u0434\u0435\u0432\u0443\u0448\u043A\u0430 \u043D\u0435\u0439\u0440\u043E"
  ],
  h14: [
    "helen",
    "\u0425\u0432\u0430\u0442\u0438\u0442 \u0441\u0442\u043E\u043F",
    "\u0425\u0435\u043B\u0435\u043D \u042D\u043B\u0435\u043D \u0434\u0435\u0432\u0443\u0448\u043A\u0430 \u043D\u0435\u0439\u0440\u043E"
  ],
  h15: [
    "helen",
    "\u041D\u0435 \u0437\u043D\u0430\u044E",
    "\u0425\u0435\u043B\u0435\u043D \u042D\u043B\u0435\u043D \u0434\u0435\u0432\u0443\u0448\u043A\u0430 \u043D\u0435\u0439\u0440\u043E"
  ],
  h16: [
    "helen",
    "\u0418\u0434\u0435\u044F \u043F\u0440\u0438\u0434\u0443\u043C\u0430\u043B\u0430",
    "\u0425\u0435\u043B\u0435\u043D \u042D\u043B\u0435\u043D \u0434\u0435\u0432\u0443\u0448\u043A\u0430 \u043D\u0435\u0439\u0440\u043E"
  ],
  h19: [
    "helen",
    "\u0420\u0430\u0441\u0441\u043A\u0430\u0437\u044B\u0432\u0430\u0439 \u0441\u043B\u0443\u0448\u0430\u044E",
    "\u0425\u0435\u043B\u0435\u043D \u042D\u043B\u0435\u043D \u0434\u0435\u0432\u0443\u0448\u043A\u0430 \u043D\u0435\u0439\u0440\u043E"
  ],
  h21: [
    "helen",
    "\u0418\u0434\u0435\u0430\u043B\u044C\u043D\u043E \u043A\u043B\u0430\u0441\u0441",
    "\u0425\u0435\u043B\u0435\u043D \u042D\u043B\u0435\u043D \u0434\u0435\u0432\u0443\u0448\u043A\u0430 \u043D\u0435\u0439\u0440\u043E"
  ],
  h22: [
    "helen",
    "\u0421\u043F\u043E\u043A\u043E\u0439\u043D\u043E \u0441\u043F\u043E\u043A\u043E\u0439\u043D\u043E",
    "\u0425\u0435\u043B\u0435\u043D \u042D\u043B\u0435\u043D \u0434\u0435\u0432\u0443\u0448\u043A\u0430 \u043D\u0435\u0439\u0440\u043E"
  ],
  h23: [
    "helen",
    "\u042F \u0436\u0435 \u0433\u043E\u0432\u043E\u0440\u0438\u043B\u0430 \u043E\u0447\u043A\u0438",
    "\u0425\u0435\u043B\u0435\u043D \u042D\u043B\u0435\u043D \u0434\u0435\u0432\u0443\u0448\u043A\u0430 \u043D\u0435\u0439\u0440\u043E"
  ],
  h25: [
    "helen",
    "\u041D\u0435 \u0431\u0443\u0434\u0443 \u0441\u043C\u0435\u044F\u0442\u044C\u0441\u044F \u0441\u043C\u0435\u0445",
    "\u0425\u0435\u043B\u0435\u043D \u042D\u043B\u0435\u043D \u0434\u0435\u0432\u0443\u0448\u043A\u0430 \u043D\u0435\u0439\u0440\u043E"
  ],
  h27: [
    "helen",
    "\u041F\u044F\u0442\u043D\u0438\u0446\u0430 \u0432\u044B\u0445\u043E\u0434\u043D\u044B\u0435",
    "\u0425\u0435\u043B\u0435\u043D \u042D\u043B\u0435\u043D \u0434\u0435\u0432\u0443\u0448\u043A\u0430 \u043D\u0435\u0439\u0440\u043E"
  ],
  h29: [
    "helen",
    "\u0417\u0430\u0441\u043B\u0443\u0436\u0438\u043B\u0430 \u043D\u0430\u0433\u0440\u0430\u0434\u0430",
    "\u0425\u0435\u043B\u0435\u043D \u042D\u043B\u0435\u043D \u0434\u0435\u0432\u0443\u0448\u043A\u0430 \u043D\u0435\u0439\u0440\u043E"
  ],
  h30: [
    "helen",
    "\u041D\u0443 \u0438 \u0434\u0435\u043D\u044C \u0434\u043E\u0436\u0434\u044C \u0437\u043E\u043D\u0442",
    "\u0425\u0435\u043B\u0435\u043D \u042D\u043B\u0435\u043D \u0434\u0435\u0432\u0443\u0448\u043A\u0430 \u043D\u0435\u0439\u0440\u043E"
  ],
  h35: [
    "helen",
    "\u041F\u043B\u0435\u0447\u0438 \u043D\u0435 \u0437\u043D\u0430\u044E",
    "\u0425\u0435\u043B\u0435\u043D \u042D\u043B\u0435\u043D \u0434\u0435\u0432\u0443\u0448\u043A\u0430 \u043D\u0435\u0439\u0440\u043E"
  ],
  h37: [
    "helen",
    "\u0412\u043E\u0434\u0430",
    "\u0425\u0435\u043B\u0435\u043D \u042D\u043B\u0435\u043D \u0434\u0435\u0432\u0443\u0448\u043A\u0430 \u043D\u0435\u0439\u0440\u043E"
  ],
  h38: [
    "helen",
    "\u0428\u0430\u0445\u043C\u0430\u0442\u044B \u0438\u0433\u0440\u0430",
    "\u0425\u0435\u043B\u0435\u043D \u042D\u043B\u0435\u043D \u0434\u0435\u0432\u0443\u0448\u043A\u0430 \u043D\u0435\u0439\u0440\u043E"
  ],
  h39: [
    "helen",
    "\u0421\u043E\u043C\u043D\u0435\u043D\u0438\u0435 \u043D\u0435 \u043F\u043E\u043D\u044F\u043B\u0430",
    "\u0425\u0435\u043B\u0435\u043D \u042D\u043B\u0435\u043D \u0434\u0435\u0432\u0443\u0448\u043A\u0430 \u043D\u0435\u0439\u0440\u043E"
  ]
};

// web/catalog.js
var libraryKeys = Object.keys(sticker_index_default);
var stickerMeta = (key2) => Object.hasOwn(sticker_index_default, key2) ? sticker_index_default[key2] : null;
var requests = /* @__PURE__ */ new Map();
async function libraryImage(key2) {
  const [pack] = stickerMeta(key2) || [];
  if (!pack) throw problem("\u0421\u0442\u0438\u043A\u0435\u0440 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D");
  if (!requests.has(pack)) requests.set(pack, fetch("./pack-" + pack + ".json").then(async (res) => {
    if (!res.ok) throw problem("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u044C \u043D\u0430\u0431\u043E\u0440");
    return await res.json();
  }).catch((e) => {
    requests.delete(pack);
    throw e;
  }));
  const image = (await requests.get(pack))[key2];
  if (typeof image !== "string" || !/^[a-z0-9+/=]+$/i.test(image)) throw problem("\u0421\u0442\u0438\u043A\u0435\u0440 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D");
  return "data:image/" + (pack === "helen" || pack === "biscuit" ? "webp" : "png") + ";base64," + image;
}
async function libraryFile(key2) {
  const [header, data] = (await libraryImage(key2)).split(",");
  const type = header.includes("webp") ? "image/webp" : "image/png";
  return new File([Uint8Array.from(atob(data), (c) => c.charCodeAt(0))], key2 + "." + type.slice(6), { type });
}

// shared/rewards.js
var wheelRewards = Object.freeze([
  { key: "bear", icon: "ss-bear", label: "\u041C\u0438\u0448\u043A\u0430", type: "badge", color: "#f7bc9a", chance: 16 },
  { key: "star", icon: "star", label: "\u0417\u0432\u0435\u0437\u0434\u0430", type: "badge", color: "#ffe29b", chance: 16 },
  { key: "green", icon: "paintbrush", label: "\u0417\u0435\u043B\u0451\u043D\u044B\u0439 \u043D\u0438\u043A", type: "color", color: "#a9e3b2", chance: 12 },
  { key: "bouquet", icon: "flower-2", label: "\u0411\u0443\u043A\u0435\u0442", type: "badge", color: "#f1b6d5", chance: 12 },
  { key: "rocket", icon: "rocket", label: "\u0420\u0430\u043A\u0435\u0442\u0430", type: "badge", color: "#abd8ff", chance: 10 },
  { key: "fox", icon: "ss-fox", label: "\u041B\u0438\u0441", type: "badge", color: "#f8d2a3", chance: 10 },
  { key: "lightning", icon: "zap", label: "\u041C\u043E\u043B\u043D\u0438\u044F", type: "badge", color: "#f8eab9", chance: 9 },
  { key: "moon", icon: "moon", label: "\u041B\u0443\u043D\u0430", type: "badge", color: "#d6d3ff", chance: 8 },
  { key: "frog", icon: "ss-frog", label: "\u041B\u044F\u0433\u0443\u0448\u043A\u0430", type: "badge", color: "#d1e89b", chance: 5 },
  { key: "galaxy", icon: "orbit", label: "\u0413\u0430\u043B\u0430\u043A\u0442\u0438\u043A\u0430", type: "cover", color: "#c5b6eb", chance: 2 }
]);
var wheelDailyLimit = 3;
var wheelReward = (key2) => wheelRewards.find((reward) => reward.key === key2);

// web/rewards.js
var sector = 360 / wheelRewards.length;
var stops = wheelRewards.map((reward, i) => `${reward.color} ${i * sector}deg ${(i + 1) * sector}deg`).join(",");
function rewardIcon(key2, full = false) {
  const reward = wheelReward(key2);
  if (reward?.type !== "badge") return "";
  return `<span class="rewardBadge" title="${h(reward.label)}" aria-label="${h(reward.label)}">${I(reward.icon, 16)}${full ? " " + h(reward.label) : ""}</span>`;
}
function nameMarks(p) {
  return rewardIcon(p.rewardBadge) + checkmark(p.verification) + staffMark(p.staffBadge);
}
function equipped(reward) {
  if (reward.type === "badge") return state.me.rewardBadge === reward.key;
  return Boolean(reward.type === "color" ? state.me.rewardGreen : state.me.rewardGalaxy);
}
async function rewardWheel(back) {
  sheet("\u041A\u043E\u043B\u0435\u0441\u043E \u0444\u043E\u0440\u0442\u0443\u043D\u044B", '<p id="wheelLoading" role="status">\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043C \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044E\u2026</p>');
  const loading = $("#wheelLoading");
  let status = await api("profileRewards");
  if (!loading.isConnected) return;
  sheet("\u041A\u043E\u043B\u0435\u0441\u043E \u0444\u043E\u0440\u0442\u0443\u043D\u044B", `
    <div class="rewardPanel">
      <div class="wheelStage" aria-hidden="true">
        <i class="wheelPointer"></i>
        <div class="prizeWheel" id="prizeWheel" style="--wheel-stops:${stops}">
          ${wheelRewards.map((reward, i) => {
    const angle = (i + 0.5) * sector;
    return `<span style="--angle:${angle}deg;--inverse:${-angle}deg">${I(reward.icon, 24)}</span>`;
  }).join("")}
        </div><span class="wheelHub" aria-hidden="true">${I("star", 21)}</span>
      </div>
      <p class="muted wheelInfo">\u0414\u043E ${wheelDailyLimit} \u0431\u0435\u0441\u043F\u043B\u0430\u0442\u043D\u044B\u0445 \u043F\u0440\u043E\u043A\u0440\u0443\u0442\u043E\u043A \u0432 \u0434\u0435\u043D\u044C. \u041D\u0430\u0433\u0440\u0430\u0434\u044B \u043C\u043E\u0433\u0443\u0442 \u043F\u043E\u0432\u0442\u043E\u0440\u044F\u0442\u044C\u0441\u044F.</p>
      <div id="wheelResult" class="wheelResult" role="status"></div>
      ${btn("spinRewards", "\u041F\u0440\u043E\u043A\u0440\u0443\u0442\u0438\u0442\u044C \u043A\u043E\u043B\u0435\u0441\u043E", "sparkles", "btn primary")}
      <details class="rewardOdds"><summary>\u0428\u0430\u043D\u0441\u044B \u0432\u044B\u043F\u0430\u0434\u0435\u043D\u0438\u044F</summary>
        <dl>${wheelRewards.map((p) => `<div><dt>${I(p.icon, 17)} ${h(p.label)}</dt><dd>${p.chance}%</dd></div>`).join("")}</dl>
      </details>
      <div id="rewardCollection" class="rewardCollection"></div>
      ${back ? btn("backFromWheel", "\u041A \u043F\u0440\u043E\u0444\u0438\u043B\u044E", "arrow-left") : ""}
    </div>`);
  const wheel = $("#prizeWheel");
  const spin = $("#spinRewards");
  const collection = $("#rewardCollection");
  const result = $("#wheelResult");
  let request, rotation = 0, motion;
  function renderCollection() {
    collection.innerHTML = `<h3>\u041A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044F \xB7 ${status.awards.length} \u0438\u0437 ${wheelRewards.length}</h3>
      <div class="rewardTiles">${wheelRewards.map((reward) => {
      const owned = status.awards.includes(reward.key);
      const active = owned && equipped(reward);
      return `<div class="rewardTile ${owned ? "owned" : ""}" style="--prize:${reward.color}">
          <span class="rewardTileIcon">${I(reward.icon, 24)}</span><b>${h(reward.label)}</b>
          ${owned ? btn("reward-" + reward.key, active ? "\u0421\u043D\u044F\u0442\u044C" : reward.type === "badge" ? "\u041D\u0430\u0434\u0435\u0442\u044C" : "\u041F\u0440\u0438\u043C\u0435\u043D\u0438\u0442\u044C") : "<small>\u0417\u0430\u043A\u0440\u044B\u0442\u043E</small>"}</div>`;
    }).join("")}</div>`;
    for (const reward of wheelRewards) bind("reward-" + reward.key, async () => {
      await api("equipReward", { key: reward.key, enabled: !equipped(reward) });
      await state.sync();
      if (collection.isConnected) renderCollection();
      toast("\u041E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u0435 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u043E");
    });
  }
  function showState() {
    spin.hidden = !(status.remaining ?? 0);
    const prize = wheelReward(status.drawn || status.today);
    const reopen = status.nextAt && new Date(status.nextAt).toLocaleString("ru-RU", {
      day: "numeric",
      month: "long",
      hour: "2-digit",
      minute: "2-digit"
    });
    result.innerHTML = prize ? `<strong>${I(prize.icon, 21)} ${h(prize.label)}</strong>` : "";
    if (reopen)
      result.insertAdjacentHTML("beforeend", `<small>\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u043F\u0440\u043E\u043A\u0440\u0443\u0442 \xB7 ${h(reopen)}</small>`);
    else result.insertAdjacentHTML("beforeend", `<small>\u041E\u0441\u0442\u0430\u043B\u043E\u0441\u044C \u0441\u0435\u0433\u043E\u0434\u043D\u044F: ${status.remaining ?? 0} \u0438\u0437 ${wheelDailyLimit}</small>`);
    renderCollection();
  }
  showState();
  bind("backFromWheel", back || (() => {
  }));
  bind("spinRewards", async () => {
    result.textContent = "\u0412\u044B\u0431\u0438\u0440\u0430\u0435\u043C \u043D\u0430\u0433\u0440\u0430\u0434\u0443\u2026";
    request ||= crypto.randomUUID();
    status = await api("spinReward", { request });
    request = void 0;
    if (!wheel.isConnected) return;
    const index = wheelRewards.findIndex((reward) => reward.key === status.drawn);
    if (index >= 0) {
      const angle = Math.floor(rotation / 360) * 360 + 360 * 5 - (index + 0.5) * sector;
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches && wheel.animate) {
        motion?.cancel();
        motion = wheel.animate(
          [{ transform: `rotate(${rotation}deg)` }, { transform: `rotate(${angle}deg)` }],
          { duration: 2550, easing: "cubic-bezier(.14,.66,.16,1)", fill: "forwards" }
        );
        try {
          await motion.finished;
        } catch {
        }
      } else {
        wheel.style.transform = `rotate(${angle}deg)`;
      }
      rotation = angle;
    }
    if (wheel.isConnected) showState();
  });
}

// shared/games.js
var gamesCatalog = [["ttt", "\u041A\u0440\u0435\u0441\u0442\u0438\u043A\u0438-\u043D\u043E\u043B\u0438\u043A\u0438", "\u0421 \u0434\u0440\u0443\u0433\u043E\u043C \xB7 \u043E\u0434\u0438\u043D \u043D\u0430 \u043E\u0434\u0438\u043D", "grid-3x3"], ["snake", "\u0417\u043C\u0435\u0439\u043A\u0430", "\u0421\u043E\u0431\u0438\u0440\u0430\u0439\u0442\u0435 \u044F\u0431\u043B\u043E\u043A\u0438", "activity"], ["2048", "2048", "\u041E\u0431\u044A\u0435\u0434\u0438\u043D\u044F\u0439\u0442\u0435 \u043F\u043B\u0438\u0442\u043A\u0438", "layers"], ["rps", "\u041A\u0430\u043C\u0435\u043D\u044C, \u043D\u043E\u0436\u043D\u0438\u0446\u044B, \u0431\u0443\u043C\u0430\u0433\u0430", "\u0421 \u0434\u0440\u0443\u0433\u043E\u043C \xB7 \u0434\u043E \u0434\u0432\u0443\u0445 \u043F\u043E\u0431\u0435\u0434", "hand"], ["reaction", "\u0420\u0435\u0430\u043A\u0446\u0438\u044F", "\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043F\u043E \u0441\u0438\u0433\u043D\u0430\u043B\u0443", "zap"], ["quiz", "\u0412\u0438\u043A\u0442\u043E\u0440\u0438\u043D\u0430", "\u041F\u044F\u0442\u044C \u0432\u043E\u043F\u0440\u043E\u0441\u043E\u0432 \u043D\u0430 \u043A\u0440\u0443\u0433\u043E\u0437\u043E\u0440", "brain"]];

// web/games.js
var names = Object.fromEntries(gamesCatalog.map((g) => [g[0], g[1]]));
names.chips = "\u0427\u0438\u043F\u0441\u044B \u0441 \u0441\u043E\u0443\u0441\u043E\u043C";

// web/stickers.js
var symbolStickers = [
  ["coffee", "\u041A\u043E\u0444\u0435"],
  ["bird", "\u041F\u0442\u0438\u0446\u0430"],
  ["moon", "\u041B\u0443\u043D\u0430"],
  ["smile", "\u0423\u043B\u044B\u0431\u043A\u0430"],
  ["eye", "\u0412\u0438\u0436\u0443"],
  ["clock", "\u0427\u0430\u0441\u044B"],
  ["crown", "\u041A\u043E\u0440\u043E\u043D\u0430"],
  ["glass-water", "\u041D\u0430\u043F\u0438\u0442\u043E\u043A"],
  ["hand", "\u041F\u0440\u0438\u0432\u0435\u0442"],
  ["cat", "\u041A\u043E\u0442"],
  ["popcorn", "\u041F\u043E\u043F\u043A\u043E\u0440\u043D"],
  ["glasses", "\u041E\u0447\u043A\u0438"],
  ["ss-fox", "\u041B\u0438\u0441"],
  ["rocket", "\u0420\u0430\u043A\u0435\u0442\u0430"],
  ["brain", "\u041C\u044B\u0441\u043B\u044C"],
  ["landmark", "\u041F\u0430\u043C\u044F\u0442\u043D\u0438\u043A"],
  ["ss-wow", "\u0423\u0434\u0438\u0432\u043B\u0435\u043D\u0438\u0435"],
  ["bed", "\u041E\u0442\u0434\u044B\u0445"],
  ["handshake", "\u0414\u043E\u0433\u043E\u0432\u043E\u0440\u0438\u043B\u0438\u0441\u044C"],
  ["ss-frog", "\u041B\u044F\u0433\u0443\u0448\u043A\u0430"],
  ["flame", "\u041E\u0433\u043E\u043D\u044C"],
  ["heart", "\u0421\u0435\u0440\u0434\u0446\u0435"],
  ["zap", "\u041C\u043E\u043B\u043D\u0438\u044F"],
  ["pizza", "\u041F\u0438\u0446\u0446\u0430"]
];
function symbolSticker(i) {
  const name = symbolStickers[i]?.[0];
  if (!name) return "";
  const orange = i % 4 === 0 || i % 4 === 3;
  const color = orange ? "#ff7026" : "#9868ff", light = orange ? "#ffd3ac" : "#dfceff";
  return `<svg xmlns="http://www.w3.org/2000/svg" width="384" height="384" viewBox="0 0 96 96" aria-hidden="true">
    <defs><linearGradient id="stamp${i}" x2="95%" y2="68%"><stop stop-color="${color}"/>
      <stop offset=".46" stop-color="${light}"/><stop offset=".7" stop-color="#fff"/><stop offset="1" stop-color="${color}"/></linearGradient></defs>
    <circle cx="48" cy="50" r="44" fill="${color}"/><circle cx="48" cy="45" r="43" fill="url(#stamp${i})"/>
    <g transform="translate(21 18)" color="#16121e">${I(name, 54)}</g>
  </svg>`;
}
var reactions2 = { r0: "\u0421\u043C\u0443\u0449\u0435\u043D\u0438\u0435", r1: "YOU!!", r2: "\u041A\u043B\u0430\u0441\u0441", r3: "\u041D\u0430 \u0442\u0440\u0435\u043D\u0438\u0440\u043E\u0432\u043A\u0435" };
var storage = () => "stickers." + state.me?.id;
var saved = () => prefs(storage() + ".favorites", []);
var recent = () => prefs(storage() + ".recent", []);
function stickerKeys(tab) {
  return tab === "favorites" ? saved() : tab === "recent" ? recent() : [...Object.keys(reactions2), ...libraryKeys, ...Array.from({ length: 12 }, (_, i) => "s" + (i + 1))];
}
function setList(key2, value) {
  setPref(key2, value);
  if (prefs(key2, []).join(",") !== value.join(",")) throw problem("\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u0441\u043C\u043E\u0433 \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0441\u0442\u0438\u043A\u0435\u0440\u044B");
}
async function toggleFavorite(key2) {
  const values = saved();
  if (!key2.startsWith("f")) await api("stickerFavorite", { key: key2, value: !values.includes(key2) });
  if (values.includes(key2)) {
    setList(storage() + ".favorites", values.filter((value) => value !== key2));
    if (key2.startsWith("c")) setList(storage() + ".recent", recent().filter((value) => value !== key2));
  } else {
    if (values.length >= 60) throw problem("\u0412 \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u043C \u043F\u043E\u043C\u0435\u0449\u0430\u0435\u0442\u0441\u044F \u0434\u043E 60 \u0441\u0442\u0438\u043A\u0435\u0440\u043E\u0432");
    setList(storage() + ".favorites", [key2, ...values]);
  }
}
function stickersTransaction(mode, action) {
  return new Promise((resolve, reject) => {
    const opening = indexedDB.open("ssait-stickers", 1);
    opening.onupgradeneeded = () => opening.result.createObjectStore("files");
    opening.onerror = () => reject(problem("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0445\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0435 \u0441\u0442\u0438\u043A\u0435\u0440\u043E\u0432"));
    opening.onsuccess = () => {
      const db = opening.result;
      const tx = db.transaction("files", mode);
      const request = action(tx.objectStore("files"));
      tx.oncomplete = () => {
        db.close();
        resolve(request.result);
      };
      tx.onabort = () => {
        db.close();
        reject(problem("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0441\u0442\u0438\u043A\u0435\u0440"));
      };
    };
  });
}
async function keepSticker(file) {
  if (saved().length >= 60) throw problem("\u0412 \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u043C \u043F\u043E\u043C\u0435\u0449\u0430\u0435\u0442\u0441\u044F \u0434\u043E 60 \u0441\u0442\u0438\u043A\u0435\u0440\u043E\u0432");
  const prepared = await photoFile(file, false, 400);
  const { id: room2 } = await api("saved");
  const { file: asset } = await api("upload", { room: room2, kind: "photo" }, prepared);
  const key2 = "c" + asset;
  await toggleFavorite(key2);
  return key2;
}
async function refreshFavorites() {
  const account = state.me?.id;
  const { keys } = await api("stickerFavorites");
  if (state.me?.id !== account) return false;
  const before = saved();
  const next = [.../* @__PURE__ */ new Set([...keys, ...before.filter((key2) => key2.startsWith("f"))])];
  if (!prefs(storage() + ".cloud", false)) {
    for (const key2 of before) {
      if (!key2.startsWith("f") && !next.includes(key2)) {
        await api("stickerFavorite", { key: key2, value: true });
        next.push(key2);
      }
    }
    setPref(storage() + ".cloud", true);
  }
  if (before.join(",") === next.join(",")) return false;
  setList(storage() + ".favorites", next);
  return true;
}
async function stickerFile(key2) {
  if (stickerMeta(key2)) return libraryFile(key2);
  if (key2.startsWith("c")) {
    const blob2 = await api("stickerFavoriteFile", { key: key2 });
    return new File([blob2], "ssait-sticker." + (blob2.type === "image/webp" ? "webp" : "png"), { type: blob2.type });
  }
  if (key2.startsWith("f")) {
    const file = await stickersTransaction("readonly", (store) => store.get(storage() + ":" + key2));
    if (!file) throw problem("\u042D\u0442\u043E\u0442 \u0441\u0442\u0438\u043A\u0435\u0440 \u0431\u044B\u043B \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D \u043D\u0430 \u0434\u0440\u0443\u0433\u043E\u043C \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435");
    return file;
  }
  if (Object.hasOwn(reactions2, key2) || key2.startsWith("s")) {
    const prefix = Object.hasOwn(reactions2, key2) ? "reaction-" : "face";
    const response = await fetch("./" + prefix + Number(key2.slice(1)) + ".webp");
    if (!response.ok) throw problem("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u0442\u0438\u043A\u0435\u0440");
    return new File([await response.blob()], "ssait-sticker.webp", { type: "image/webp" });
  }
  const art2 = symbolSticker(Number(key2.slice(1)));
  if (!art2) throw problem("\u0421\u0442\u0438\u043A\u0435\u0440 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D");
  const source = new Image();
  source.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(art2);
  await source.decode();
  const canvas = document.createElement("canvas");
  canvas.width = 384;
  canvas.height = 384;
  canvas.getContext("2d").drawImage(source, 0, 0);
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/webp", 0.89));
  if (!blob) throw problem("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0431\u0440\u0430\u0442\u044C \u0441\u0442\u0438\u043A\u0435\u0440");
  return new File([blob], "ssait-symbol." + (blob.type === "image/webp" ? "webp" : "png"), { type: blob.type });
}

// web/chat-tools.js
function packLink(token, title) {
  const url = linkFor("pack", token);
  sheet("\u041D\u0430\u0431\u043E\u0440 \xAB" + title + "\xBB", `<p class="url">${h(url)}</p>${btn("copyPack", "\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0441\u0441\u044B\u043B\u043A\u0443", "copy", "btn primary")}`);
  bind("copyPack", () => copy(url));
}
async function stickerPacks() {
  sheet("\u041D\u0430\u0431\u043E\u0440\u044B \u0441\u0442\u0438\u043A\u0435\u0440\u043E\u0432", `
    <form><label>\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043D\u043E\u0432\u043E\u0433\u043E \u043D\u0430\u0431\u043E\u0440\u0430<input name="title" maxlength="48" required></label>
    <small>\u041D\u043E\u0432\u044B\u0439 \u043D\u0430\u0431\u043E\u0440 \u0432\u043A\u043B\u044E\u0447\u0430\u0435\u0442 \u0434\u043E 16 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0445 \u0441\u0442\u0438\u043A\u0435\u0440\u043E\u0432 \u0438\u0437 \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0433\u043E. \u0415\u0433\u043E \u0441\u043C\u043E\u0436\u0435\u0442 \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u043B\u044E\u0431\u043E\u0439, \u0443 \u043A\u043E\u0433\u043E \u0435\u0441\u0442\u044C \u0441\u0441\u044B\u043B\u043A\u0430.</small>
    ${submit("\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u043D\u0430\u0431\u043E\u0440", "plus")}</form><div id="myPacks" class="menu"></div>`);
  const list = $("#myPacks");
  form(async ({ title }) => {
    try {
      await refreshFavorites();
    } catch {
    }
    const selected2 = stickerKeys("favorites").slice(0, 16);
    if (!selected2.length) {
      toast("\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u0435 \u0441\u0442\u0438\u043A\u0435\u0440\u044B \u0432 \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435");
      return;
    }
    const { id: room2 } = await api("saved");
    const files = [];
    for (const key2 of selected2) {
      if (!list.isConnected) return;
      if (key2.startsWith("c")) files.push(key2.slice(1));
      else files.push((await api("upload", { room: room2, kind: "photo" }, await stickerFile(key2))).file);
    }
    const { token } = await api("createStickerPack", { title, files });
    if (list.isConnected) packLink(token, title);
  });
  const { packs } = await api("myStickerPacks");
  if (!list.isConnected) return;
  list.innerHTML = packs.map((p, i) => `<div class="row">${entry("myPack" + i, p.title, "link", { pending: "\u041D\u0430 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0435", public: "\u0412 \u043A\u0430\u0442\u0430\u043B\u043E\u0433\u0435", declined: "\u041E\u0442\u043A\u043B\u043E\u043D\u0451\u043D" }[p.state] || "\u041F\u043E \u0441\u0441\u044B\u043B\u043A\u0435")}${btn("publishPack" + i, p.state === "public" ? "\u0421\u043A\u0440\u044B\u0442\u044C" : p.state === "pending" ? "\u041E\u0442\u043E\u0437\u0432\u0430\u0442\u044C" : "\u0412 \u043A\u0430\u0442\u0430\u043B\u043E\u0433", "", "plain")}${btn("revokePack" + i, "\u041E\u0442\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0441\u0441\u044B\u043B\u043A\u0443", "trash-2", "circle")}</div>`).join("");
  for (const [i, p] of packs.entries()) {
    bind("myPack" + i, () => packLink(p.token, p.title));
    bind("publishPack" + i, async () => {
      if (["public", "pending"].includes(p.state)) {
        await api("listStickerPack", { token: p.token, remove: true });
        return stickerPacks();
      }
      sheet("\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u043D\u0430\u0431\u043E\u0440 \u0432 \u043A\u0430\u0442\u0430\u043B\u043E\u0433", `<form>
        <p>\u041F\u043E\u0441\u043B\u0435 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 \xAB${h(p.title)}\xBB \u0438 \u0432\u0430\u0448 \u043D\u0438\u043A \u0431\u0443\u0434\u0443\u0442 \u0432\u0438\u0434\u043D\u044B \u0432 \u043F\u043E\u0438\u0441\u043A\u0435 SSAIT. \u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0438 \u0441\u043C\u043E\u0433\u0443\u0442 \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0441\u0442\u0438\u043A\u0435\u0440\u044B. \u0423\u0431\u0438\u0440\u0430\u044F \u043D\u0430\u0431\u043E\u0440 \u0438\u0437 \u043F\u043E\u0438\u0441\u043A\u0430, \u0432\u044B \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u0435\u0442\u0435 \u0434\u043E\u0441\u0442\u0443\u043F \u043F\u043E \u0441\u0441\u044B\u043B\u043A\u0435.</p>
        <label>\u0421\u043B\u043E\u0432\u0430 \u0434\u043B\u044F \u043F\u043E\u0438\u0441\u043A\u0430<input name="keywords" maxlength="120" placeholder="\u041A\u043E\u0442, \u0440\u0430\u0434\u043E\u0441\u0442\u044C, \u043F\u0440\u0438\u0432\u0435\u0442"></label>
        <label class="check"><input type="checkbox" required>\u0423 \u043C\u0435\u043D\u044F \u0435\u0441\u0442\u044C \u043F\u0440\u0430\u0432\u043E \u043E\u043F\u0443\u0431\u043B\u0438\u043A\u043E\u0432\u0430\u0442\u044C \u044D\u0442\u0438 \u0441\u0442\u0438\u043A\u0435\u0440\u044B</label>
        ${submit("\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u043D\u0430 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0443")}</form>`);
      form(async ({ keywords }) => {
        await api("listStickerPack", { token: p.token, keywords, confirm: true });
        await stickerPacks();
      });
    });
    bind("revokePack" + i, async () => {
      await api("revokeStickerPack", { token: p.token });
      toast("\u0421\u0441\u044B\u043B\u043A\u0430 \u043E\u0442\u043A\u043B\u044E\u0447\u0435\u043D\u0430");
      if (list.isConnected) await stickerPacks();
    });
  }
}
async function searchPacks(query = "", review = false) {
  sheet(review ? "\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u0441\u0442\u0438\u043A\u0435\u0440\u043E\u0432" : "\u041D\u0430\u0431\u043E\u0440\u044B \u0430\u0432\u0442\u043E\u0440\u043E\u0432", `<input id="findPacks" type="search" maxlength="64" aria-label="\u041D\u0430\u0431\u043E\u0440\u044B" placeholder="\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435, \u044D\u043C\u043E\u0446\u0438\u044F \u0438\u043B\u0438 \u0430\u0432\u0442\u043E\u0440" value="${h(query.slice(0, 64))}">
    <div id="packMatches" class="menu" aria-live="polite"></div>${review ? "" : btn("createOwnPack", "\u041C\u043E\u0438 \u043D\u0430\u0431\u043E\u0440\u044B", "sticker")}`);
  bind("createOwnPack", stickerPacks);
  const input = $("#findPacks"), results = $("#packMatches");
  let serial = 0, timer;
  const search = safe(async () => {
    const version = ++serial;
    const { sets } = await api("findStickerPacks", { query: input.value, review });
    if (!results.isConnected || version !== serial) return;
    results.innerHTML = sets.map((p, i) => entry("foundPack" + i, p.title, "sticker", "@" + p.nick + " \xB7 " + p.count)).join("") || "<small>\u041F\u043E \u044D\u0442\u043E\u043C\u0443 \u0437\u0430\u043F\u0440\u043E\u0441\u0443 \u043D\u0435\u0442 \u043D\u0430\u0431\u043E\u0440\u043E\u0432</small>";
    sets.forEach((p, i) => bind("foundPack" + i, () => openStickerPack(p.token, review)));
  });
  input.oninput = () => {
    serial++;
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (input.isConnected) search();
    }, 300);
  };
  await search();
}
async function openStickerPack(token, review = false) {
  sheet("\u041D\u0430\u0431\u043E\u0440 \u0441\u0442\u0438\u043A\u0435\u0440\u043E\u0432", '<p id="packLoading" role="status">\u041E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u043C \u043D\u0430\u0431\u043E\u0440\u2026</p>');
  const marker = $("#packLoading");
  const pack = await api("stickerPack", { token });
  if (!marker.isConnected) return;
  const previews = [];
  sheet(pack.title, `<div id="packPreview" class="packPreview">${pack.files.map(({ position }) => `<img width="80" height="80" alt="\u0421\u0442\u0438\u043A\u0435\u0440 ${position + 1}">`).join("")}</div>
    ${review ? btn("approveSet", "\u041E\u043F\u0443\u0431\u043B\u0438\u043A\u043E\u0432\u0430\u0442\u044C", "check") + btn("declineSet", "\u041E\u0442\u043A\u043B\u043E\u043D\u0438\u0442\u044C", "x") : state.me.siteOwner ? btn("declineSet", "\u0421\u043D\u044F\u0442\u044C \u0441 \u043F\u0443\u0431\u043B\u0438\u043A\u0430\u0446\u0438\u0438", "x") : ""}
    <p id="packStatus" role="status"></p>${btn("savePack", "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0432\u0435\u0441\u044C \u043D\u0430\u0431\u043E\u0440", "plus", "btn primary")}`, "", () => previews.forEach((url) => URL.revokeObjectURL(url)));
  for (const [id, value] of [["approveSet", "public"], ["declineSet", "declined"]]) bind(id, async () => {
    await api("reviewStickerPack", { token, state: value });
    await searchPacks("", review);
  });
  const targets = $("#packPreview").querySelectorAll("img");
  const loaded = [];
  if (review) $("#approveSet").disabled = true;
  const load = async () => {
    for (const [i, { position }] of pack.files.entries()) {
      if (!targets[i].isConnected) return;
      const blob = await api("stickerPackFile", { token, position });
      if (!targets[i].isConnected) return;
      loaded[i] = blob;
      const url = URL.createObjectURL(blob);
      previews.push(url);
      targets[i].src = url;
      await targets[i].decode();
    }
    if (review && targets[0]?.isConnected) $("#approveSet").disabled = false;
  };
  void load().catch(() => {
    if (targets[0]?.isConnected) toast("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043D\u0430\u0431\u043E\u0440");
  });
  const status = $("#packStatus");
  const imported = /* @__PURE__ */ new Set();
  bind("savePack", async () => {
    const button = $("#savePack");
    button.disabled = true;
    try {
      for (const { position } of pack.files) {
        if (!status.isConnected) return;
        if (imported.has(position)) continue;
        status.textContent = "\u0414\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u043E \xB7 " + imported.size + " \u0438\u0437 " + pack.files.length;
        const blob = loaded[position] || await api("stickerPackFile", { token, position });
        await keepSticker(new File([blob], "sticker", { type: blob.type }));
        imported.add(position);
      }
      close();
      toast("\u041D\u0430\u0431\u043E\u0440 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D \u0432 \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435");
    } finally {
      button.disabled = false;
    }
  });
}

// web/thread.js
var atBottom = true;
var drafts = /* @__PURE__ */ new Map();
try {
  for (const [k, v] of JSON.parse(
    sessionStorage.getItem("ssait.chat.drafts") || "[]"
  ))
    if (typeof v === "string") drafts.set(k, v);
} catch {
}
var draftPending = /* @__PURE__ */ new Map();
async function flushDraft(key2, job) {
  if (draftPending.get(key2) !== job) return;
  try {
    await api("draft", { room: job.room, topic: job.topic, body: job.body });
    if (draftPending.get(key2) === job) draftPending.delete(key2);
  } catch {
  }
}
window.addEventListener("online", () => {
  for (const [key2, job] of draftPending) void flushDraft(key2, job);
});
function fitKeyboard() {
  const view = window.visualViewport;
  const root2 = $("#root");
  if (!view || view.scale !== 1 || !root2) return;
  const focused = document.activeElement?.id === "write";
  const lifted = focused && (innerHeight - view.height > 70 || view.offsetTop > 0);
  root2.classList.toggle("keyboard", lifted);
  if (lifted) root2.style.setProperty("--keyboard-height", Math.round(view.height) + "px");
  else root2.style.removeProperty("--keyboard-height");
  root2.style.height = lifted ? Math.round(view.height) + "px" : "";
  root2.style.top = lifted ? Math.round(view.offsetTop) + "px" : "";
  const history2 = $("#history");
  if (focused && history2 && atBottom && !state.focus) history2.scrollTop = history2.scrollHeight;
}
var keyboardFrame;
function requestKeyboardFit() {
  cancelAnimationFrame(keyboardFrame);
  keyboardFrame = requestAnimationFrame(fitKeyboard);
}
for (const type of ["resize", "scroll"]) window.visualViewport?.addEventListener(type, requestKeyboardFit);
for (const type of ["focusin", "focusout"]) document.addEventListener(type, (e) => {
  if (e.target.id === "write") {
    requestKeyboardFit();
    setTimeout(requestKeyboardFit, 350);
  }
});

// web/media.js
var voiceBlobs = /* @__PURE__ */ new Map();
var cache = /* @__PURE__ */ new Map();
function remember(key2, load) {
  if (!cache.has(key2)) {
    const task = load().then((blob) => {
      const url = URL.createObjectURL(blob);
      if (blob.type.startsWith("audio/") && blob.size <= 6e6) voiceBlobs.set(url, blob);
      return url;
    }).catch((e) => {
      cache.delete(key2);
      throw e;
    });
    cache.set(key2, task);
    if (cache.size > 90) {
      const oldest = cache.keys().next().value;
      cache.get(oldest).then((url) => {
        voiceBlobs.delete(url);
        if (!document.querySelector('[src="' + url + '"]'))
          URL.revokeObjectURL(url);
      }).catch(() => {
      });
      cache.delete(oldest);
    }
  }
  return cache.get(key2);
}
var urlFor = (rid, id) => remember(rid + ":" + id, () => api("download", { room: rid, id }));
var concurrency = 0;
var queue = [];
function pump() {
  while (concurrency < 4 && queue.length) {
    const el = queue.shift();
    if (!el.isConnected || el.src) continue;
    concurrency++;
    const { photo, room: r, msg: m } = el.dataset;
    const job = photo ? remember("a" + photo, () => api("photo", { file: photo })) : urlFor(+r, +m);
    job.then((url) => {
      if (el.isConnected && !el.src) {
        el.src = url;
        if (el.matches("video[data-photo]") && matchMedia("(prefers-reduced-motion: reduce)").matches) {
          el.autoplay = false;
          el.onloadeddata = () => {
            el.pause();
            el.currentTime = 0.01;
          };
        }
      }
    }).catch(() => {
      el.hidden = true;
      el.parentElement?.classList.add("missing");
    }).finally(() => {
      concurrency--;
      pump();
    });
  }
}
var lazy = new IntersectionObserver(
  (entries) => {
    for (const x of entries)
      if (x.isIntersecting) {
        lazy.unobserve(x.target);
        queue.push(x.target);
      }
    pump();
  },
  { rootMargin: "150px" }
);
function watch(el) {
  if (el.nodeType !== 1) return;
  if (el.matches("img[data-photo], video[data-photo], img[data-msg], video[data-msg]")) lazy.observe(el);
  for (const x of $$("img[data-photo], video[data-photo], img[data-msg], video[data-msg]", el)) lazy.observe(x);
}
new MutationObserver((records) => {
  for (const r of records) {
    for (const el of r.addedNodes) watch(el);
    for (const el of r.removedNodes)
      if (el.nodeType === 1) {
        if (!el.isConnected) for (const a of $$("audio,.clip video", el)) a.pause();
        lazy.unobserve(el);
        for (const child of $$("img[data-msg], video[data-msg],img[data-photo],video[data-photo]", el))
          lazy.unobserve(child);
      }
  }
}).observe(document.body, { childList: true, subtree: true });
var speeds = [1, 1.25, 1.5, 2, 0.75];
var playbackSpeed = () => speeds.includes(prefs("voiceSpeed")) ? prefs("voiceSpeed") : 1;
var speedLabel = (n) => String(n).replace(".", ",") + "\xD7";
document.addEventListener("click", (e) => {
  if (!e.target.closest(".sound .speed,#miniVoiceSpeed")) return;
  const rate = speeds[(speeds.indexOf(playbackSpeed()) + 1) % speeds.length];
  setPref("voiceSpeed", rate);
  for (const el of $$(".sound .speed,#miniVoiceSpeed")) el.textContent = speedLabel(rate);
  for (const audio of $$(".sound audio,#voiceBar audio")) audio.playbackRate = rate;
});
function progress(range) {
  range.parentElement.style.setProperty("--progress", range.value + "%");
}
document.addEventListener("input", (e) => {
  if (e.target.matches(".sound input")) progress(e.target);
});
function choose(accept = "", many = false) {
  return new Promise((resolve) => {
    const el = document.createElement("input");
    el.type = "file";
    el.accept = accept;
    el.multiple = many;
    el.onchange = () => resolve(many ? [...el.files] : el.files[0]);
    el.oncancel = () => resolve(null);
    el.click();
  });
}
async function photoFile(file, avatar2 = false, maxSide = 2048) {
  const img = new Image(), url = URL.createObjectURL(file);
  img.src = url;
  try {
    await img.decode();
  } catch {
    throw problem("\u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0435 \u0432 \u0444\u043E\u0440\u043C\u0430\u0442\u0435 JPG \u0438\u043B\u0438 PNG.");
  } finally {
    URL.revokeObjectURL(url);
  }
  const max = avatar2 ? 400 : maxSide;
  const w = img.naturalWidth, h2 = img.naturalHeight;
  const source = avatar2 ? Math.min(w, h2) : null;
  const scale = Math.min(1, max / (source || Math.max(w, h2)));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round((source || w) * scale));
  canvas.height = Math.max(1, Math.round((source || h2) * scale));
  const ctx = canvas.getContext("2d");
  ctx.drawImage(
    img,
    source ? (w - source) / 2 : 0,
    source ? (h2 - source) / 2 : 0,
    source || w,
    source || h2,
    0,
    0,
    canvas.width,
    canvas.height
  );
  const blob = await new Promise((r) => canvas.toBlob(r, "image/webp", 0.89));
  if (!blob) throw problem("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u0438\u0442\u044C \u0444\u043E\u0442\u043E");
  return new File(
    [blob],
    (avatar2 ? "avatar" : "photo") + (blob.type === "image/webp" ? ".webp" : ".png"),
    { type: blob.type }
  );
}
function mediaKind(f) {
  if (/^image\/(jpeg|gif|png|webp|heic|heif|avif)$/.test(f.type)) return "photo";
  if (/^video\/(mp4|webm|quicktime)$/.test(f.type)) return "video";
  if (/^audio\/(mp4|ogg|webm|mpeg|wav|x-m4a)$/.test(f.type)) return "audio";
  return "file";
}

// web/phone-contacts.js
function key(name) {
  return "phoneContacts." + state.me?.id + "." + name;
}
function normalizePhoneNumber(value) {
  const number = value.trim().replace(/[\s()-]/g, "");
  if (!/^\+79\d{9}$/.test(number)) throw problem("\u0412\u0432\u0435\u0434\u0438\u0442\u0435 11 \u0446\u0438\u0444\u0440, \u043D\u0430\u0447\u0438\u043D\u0430\u044F \u0441 +7 9.");
  return number;
}
async function savePhoneNumber(value, phoneContacts2) {
  const account = state.me.id;
  const number = normalizePhoneNumber(value);
  const saved2 = await api("accountPhone", { phone: number, phoneContacts: phoneContacts2 });
  if (state.me?.id !== account) return false;
  state.me.phone = saved2.phone || number;
  state.me.phoneContacts = saved2.phoneContacts === 1;
  setPref(key("number"), null);
  dismissPhoneOffer();
  return true;
}
var phoneVisibility = (checked = false) => `<label class="check phoneSharing"><input type="checkbox" name="phoneContacts" ${checked ? "checked" : ""}>\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u043C\u043E\u0439 \u043D\u043E\u043C\u0435\u0440 \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u0430\u043C SSAIT</label>`;
function canPickContacts() {
  return typeof navigator.contacts?.select === "function";
}
function mergeContacts(items) {
  const values = new Map((prefs(key("list"), []) || []).map((p) => [p.tel, p]));
  for (const item of items) {
    for (const value of item.tel || []) {
      const tel = String(value).trim().replace(/[^+\d]/g, "");
      if (!/^\+?\d{7,15}$/.test(tel)) continue;
      if (values.size >= 200 && !values.has(tel)) continue;
      values.set(tel, { tel, name: String(item.name?.[0] || tel).slice(0, 64) });
    }
  }
  setPref(key("list"), [...values.values()]);
}
function phoneContacts() {
  const account = state.me.id;
  const number = state.me.phone || prefs(key("number"), "");
  const contacts = prefs(key("list"), []);
  sheet("\u0422\u0435\u043B\u0435\u0444\u043E\u043D \u0438 \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u044B", `
    <form id="phoneNumberForm"><label>\u041D\u043E\u043C\u0435\u0440 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430<input type="tel" name="phone" inputmode="tel"
      autocomplete="tel" placeholder="+7 9XX XXX-XX-XX" value="${h(formatPhoneNumber(number))}" required></label>
    ${phoneVisibility(state.me.phoneContacts)}
    <small>\u041D\u043E\u043C\u0435\u0440 \u0445\u0440\u0430\u043D\u0438\u0442\u0441\u044F \u0432 \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u0435. \u0415\u0441\u043B\u0438 \u0432\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043F\u043E\u043A\u0430\u0437, \u0435\u0433\u043E \u0443\u0432\u0438\u0434\u044F\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u0442\u0435, \u043A\u043E\u0433\u043E \u0432\u044B \u0434\u043E\u0431\u0430\u0432\u0438\u043B\u0438 \u0432 \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u044B SSAIT.</small>
    ${submit("\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043D\u043E\u043C\u0435\u0440")}</form>
    <h3>\u041A\u043E\u043D\u0442\u0430\u043A\u0442\u044B \u043D\u0430 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435</h3>
    <small>\u0412\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0435 \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u044B \u043E\u0441\u0442\u0430\u044E\u0442\u0441\u044F \u043D\u0430 \u044D\u0442\u043E\u043C \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435.</small>
    ${canPickContacts() ? btn("pickPhoneContacts", "\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u044B", "users-round", "btn primary") : '<p class="muted">\u0412 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435 \u043C\u043E\u0436\u043D\u043E \u0438\u043C\u043F\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u044B \u0438\u0437 \u0444\u0430\u0439\u043B\u0430 vCard (.vcf).</p>'}
    ${btn("importVcard", "\u0418\u043C\u043F\u043E\u0440\u0442 \u0438\u0437 vCard", "download")}

    <div class="menu">${contacts.map((p, i) => entry("phoneInvite" + i, p.name, "user-round", p.tel)).join("")}</div>
    ${contacts.length ? btn("clearPhoneContacts", "\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u044C \u0441\u043F\u0438\u0441\u043E\u043A \u043D\u0430 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435", "trash-2") : ""}`);
  bindPhoneInput($("#phoneNumberForm [name=phone]"));
  const intact = () => state.me?.id === account && Boolean($("#phoneNumberForm"));
  form(async ({ phone, phoneContacts: sharing }) => {
    if (!await savePhoneNumber(phone, sharing === "on") || !intact()) return;
    state.list?.();
    toast("\u041D\u043E\u043C\u0435\u0440 \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D");
    phoneContacts();
  }, "#phoneNumberForm");
  bind("pickPhoneContacts", async () => {
    try {
      const contacts2 = await navigator.contacts.select(["name", "tel"], { multiple: true });
      if (!intact() || !contacts2.length) return;
      mergeContacts(contacts2);
      dismissPhoneOffer();
      phoneContacts();
    } catch (e) {
      if (e.name !== "AbortError") throw problem("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0441\u043F\u0438\u0441\u043E\u043A \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u043E\u0432. \u041C\u043E\u0436\u043D\u043E \u0438\u043C\u043F\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C vCard.");
    }
  });
  bind("importVcard", async () => {
    const file = await choose(".vcf,text/vcard,text/x-vcard");
    if (!file || !intact()) return;
    if (file.size > 6e5) throw problem("\u0424\u0430\u0439\u043B vCard \u0434\u043E\u043B\u0436\u0435\u043D \u0431\u044B\u0442\u044C \u043C\u0435\u043D\u044C\u0448\u0435 600 \u041A\u0411.");
    const text = await file.text();
    if (!intact()) return;
    const contacts2 = text.replace(/\r?\n[ \t]/g, "").split(/BEGIN:VCARD/i).slice(1, 201).map((card) => ({
      name: [card.match(/^FN(?:;[^:]*)?:(.*)$/im)?.[1]?.trim()],
      tel: [...card.matchAll(/^TEL(?:;[^:]*)?:(.*)$/gim)].map((match) => match[1].replace(/^tel:/i, ""))
    }));
    if (!contacts2.some((contact) => contact.tel.length)) throw problem("\u0412 \u0444\u0430\u0439\u043B\u0435 \u043D\u0435\u0442 \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u043E\u0432 \u0441 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430\u043C\u0438.");
    mergeContacts(contacts2);
    dismissPhoneOffer();
    phoneContacts();
  });
  bind("clearPhoneContacts", () => {
    setPref(key("number"), "");
    setPref(key("list"), []);
    phoneContacts();
  });
  for (const [i, p] of contacts.entries()) bind("phoneInvite" + i, () => {
    const url = linkFor("ref", state.me.referral);
    const message = "\u041F\u0440\u0438\u0433\u043B\u0430\u0448\u0430\u044E \u0432 ssait: " + url;
    const separator = /iPhone|iPad|iPod/.test(navigator.userAgent) ? "&" : "?";
    sheet(p.name, `<p>${h(p.tel)}</p><a class="btn primary" href="sms:${h(p.tel)}${separator}body=${encodeURIComponent(message)}">\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0447\u0435\u0440\u043D\u043E\u0432\u0438\u043A SMS</a>${btn("backPhone", "\u041A \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u0430\u043C")}`);
    bind("backPhone", phoneContacts);
  });
}
function dismissPhoneOffer() {
  setPref(key("seen"), true);
  const el = $("#phoneContactsOffer");
  if (el) el.hidden = true;
}

// web/emblems.js
function emblem(mark, cls) {
  return `<span class="emblem ${cls}" data-emblem="${mark}" aria-hidden="true"><img draggable="false" alt="" src="./object-${mark}.webp"></span>`;
}
function mountEmblems(host) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const items = [...host.querySelectorAll("[data-emblem]")];
  let frame = 0, dx = 0, dy = 0;
  function paint() {
    frame = 0;
    for (const [i, node] of items.entries()) {
      const depth = i % 2 ? 7 : -9;
      node.style.setProperty("--shift-x", (dx * depth).toFixed(2) + "px");
      node.style.setProperty("--shift-y", (dy * depth).toFixed(2) + "px");
    }
  }
  function move(x, y) {
    if (reduced.matches) return;
    dx = x;
    dy = y;
    if (!frame) frame = requestAnimationFrame(paint);
  }
  function tilt(img) {
    if (reduced.matches || !img?.animate) return;
    img.getAnimations().forEach((a) => a.cancel());
    img.animate([
      { transform: "rotate(0) scale(1)" },
      { transform: "rotate(-9deg) scale(1.09)", offset: 0.34 },
      { transform: "rotate(3deg) scale(.99)", offset: 0.71 },
      { transform: "rotate(0) scale(1)" }
    ], { duration: 570, easing: "ease-in-out" });
  }
  for (const node of items) node.onclick = () => tilt(node.firstElementChild);
  host.onpointermove = (e) => {
    if (e.pointerType !== "touch") move(e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1);
  };
  host.onpointerleave = () => move(0, 0);
  return {
    flip(key2) {
      const chat = host.querySelector('[data-emblem="chat"] img');
      if (!chat) return;
      chat.src = "./object-chat" + (["violet", "orange"].includes(key2) ? "-" + key2 : "") + ".webp";
      tilt(chat);
    },
    destroy() {
      cancelAnimationFrame(frame);
      host.onpointermove = host.onpointerleave = null;
      for (const node of items) node.onclick = null;
    }
  };
}

// web/auth.js
var passField = (label, key2 = "password", current = true) => `<label>${label}<span class="field">${I("lock-keyhole", 19)}<input name="${key2}" type="password" required autocomplete="${current ? "current-password" : "new-password"}" placeholder="${current ? "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043F\u0430\u0440\u043E\u043B\u044C" : "\u041E\u0442 10 \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432"}" minlength="10" maxlength="128"><button type="button" class="eye" aria-label="\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043F\u0430\u0440\u043E\u043B\u044C">${I("eye", 19)}</button></span></label>`;
var otpField = '<label>\u041A\u043E\u0434 \u0438\u0437 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u044F<input name="otp" inputmode="numeric" required pattern="[0-9]{6}" minlength="6" maxlength="6" placeholder="000000" autocomplete="one-time-code"></label>';
document.addEventListener("click", (e) => {
  const eye = e.target.closest(".eye");
  if (!eye) return;
  const field = eye.previousElementSibling, show = field.type === "password";
  field.type = show ? "text" : "password";
  eye.setAttribute("aria-label", show ? "\u0421\u043A\u0440\u044B\u0442\u044C \u043F\u0430\u0440\u043E\u043B\u044C" : "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043F\u0430\u0440\u043E\u043B\u044C");
  eye.innerHTML = I(show ? "eye-off" : "eye", 19);
});
var currentReferral = () => new URLSearchParams(location.hash.slice(1)).get("ref");
var googleId = "";
var art;
function disposeAuth() {
  art?.destroy();
  art = null;
}
function login(mode = "login", id = googleId) {
  googleId = id;
  const referral = currentReferral();
  if (referral && mode === "login" && !document.querySelector(".auth")) mode = "signup";
  const signup = mode === "signup", profile = mode === "register", recover = mode === "recover", enter = mode === "login";
  const prev = $(".auth [name=nick]")?.value || "";
  close();
  disposeAuth();
  const native = /SSAITApp\//.test(navigator.userAgent) || navigator.standalone || matchMedia("(display-mode: standalone)").matches;
  const creating = signup || profile;
  const modeName = creating ? "signup" : mode;
  root.innerHTML = `<div class="authPage" data-screen="${modeName}" data-ink="sky">
    <header class="siteHead">${logo}<div class="tools">
      ${circle("theme", "\u0421\u043C\u0435\u043D\u0438\u0442\u044C \u0442\u0435\u043C\u0443", document.documentElement.dataset.mode === "dark" ? "sun" : "moon")}
      ${native ? "" : btn("install", "\u0423\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C", "download", "btn install")}</div></header>
    <main class="welcome">
      <div class="emblems" aria-hidden="true">
        ${emblem("chat", "tokenChat")}
        ${emblem("at", "tokenAt")}
        ${emblem("burst", "tokenBurst")}
        ${emblem("plane", "tokenPlane")}
        ${emblem("heart", "tokenHeart")}
      </div>
      <section class="auth" aria-labelledby="authTitle">
        <h1 id="authTitle">${profile ? "\u0412\u0430\u0448 \u043F\u0440\u043E\u0444\u0438\u043B\u044C" : recover ? "\u0421\u043C\u0435\u043D\u0430 \u043F\u0430\u0440\u043E\u043B\u044F" : signup ? "\u0420\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044F" : "\u0412\u0445\u043E\u0434 \u0432 ssait"}</h1>
        ${referral ? '<p class="muted">\u041F\u0440\u0438\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u0435 \u0432 ssait</p>' : ""}
        ${location.hash.startsWith("#join=") ? '<p class="muted">\u0412\u043E\u0439\u0434\u0438\u0442\u0435, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043F\u0440\u0438\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u0435 \u0432 \u0447\u0430\u0442.</p>' : ""}
        ${recover ? '<p class="muted">\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0440\u0435\u0437\u0435\u0440\u0432\u043D\u044B\u0439 \u043A\u043B\u044E\u0447 \u0438\u0437 \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043A \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u0438. \u041F\u0440\u0438 \u0441\u043C\u0435\u043D\u0435 \u043F\u0430\u0440\u043E\u043B\u044F \u0437\u0430\u0432\u0435\u0440\u0448\u0430\u0442\u0441\u044F \u0434\u0440\u0443\u0433\u0438\u0435 \u0441\u0435\u0430\u043D\u0441\u044B \u0438 \u043E\u0442\u043A\u043B\u044E\u0447\u0438\u0442\u0441\u044F \u0434\u0432\u0443\u0445\u044D\u0442\u0430\u043F\u043D\u0430\u044F \u0437\u0430\u0449\u0438\u0442\u0430.</p>' : ""}
        <form>
        ${creating ? `<div class="profileDraft">
          <span id="avatarDraft" aria-hidden="true">${I("user-round", 24)}</span>
          <div class="column"><b id="nameDraft">\u0412\u0430\u0448 \u043F\u0440\u043E\u0444\u0438\u043B\u044C</b><small id="nickDraft">@\u043D\u0438\u043A</small></div>
          <div role="group" aria-label="\u0426\u0432\u0435\u0442 \u043F\u0440\u043E\u0444\u0438\u043B\u044F" class="inkChoice">
            <button type="button" aria-label="\u0413\u043E\u043B\u0443\u0431\u043E\u0439" aria-pressed="true" data-colorway="sky">${I("check", 16)}</button>
            <button type="button" aria-label="\u0424\u0438\u043E\u043B\u0435\u0442\u043E\u0432\u044B\u0439" aria-pressed="false" data-colorway="violet">${I("check", 16)}</button>
            <button type="button" aria-label="\u041E\u0440\u0430\u043D\u0436\u0435\u0432\u044B\u0439" aria-pressed="false" data-colorway="orange">${I("check", 16)}</button>
          </div></div>
          <label>\u0418\u043C\u044F<span class="field">${I("user-round", 19)}<input name="name" autocomplete="nickname" maxlength="36" placeholder="\u041A\u0430\u043A \u0432\u0430\u0441 \u043D\u0430\u0437\u044B\u0432\u0430\u0442\u044C"></span></label>` : ""}
        <label>\u041D\u0438\u043A<span class="field">${I("at-sign", 19)}<input name="nick" required value="${h(prev)}" autocomplete="username" autocapitalize="off" spellcheck="false" maxlength="25" placeholder="${enter || recover ? "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043D\u0438\u043A" : "\u041E\u0442 3 \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432 \u043B\u0430\u0442\u0438\u043D\u0438\u0446\u0435\u0439"}"></span></label>
        ${creating ? `<label>\u0422\u0435\u043B\u0435\u0444\u043E\u043D<span class="field">${I("phone", 19)}<input name="phone" type="tel" inputmode="tel" autocomplete="tel" required value="+7 9" placeholder="+7 9XX XXX-XX-XX"></span></label>` : ""}
        ${recover ? `<label>\u0420\u0435\u0437\u0435\u0440\u0432\u043D\u044B\u0439 \u043A\u043B\u044E\u0447<span class="field">${I("key-round", 19)}<input name="recovery" required maxlength="80" autocomplete="off" placeholder="\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043A\u043B\u044E\u0447"></span></label>` : ""}
        ${profile ? "" : passField(recover ? "\u041D\u043E\u0432\u044B\u0439 \u043F\u0430\u0440\u043E\u043B\u044C" : "\u041F\u0430\u0440\u043E\u043B\u044C", "password", enter)}
        ${enter ? btn("forgot", "\u0417\u0430\u0431\u044B\u043B\u0438 \u043F\u0430\u0440\u043E\u043B\u044C?", "", "plain") : ""}
        ${creating ? phoneVisibility(false) : ""}
        <div id="otpSlot" hidden></div>
        <p class="error" role="alert"></p>
        ${submit(profile ? "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C" : signup ? "\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u0430\u043A\u043A\u0430\u0443\u043D\u0442" : recover ? "\u0412\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u0434\u043E\u0441\u0442\u0443\u043F" : "\u0412\u043E\u0439\u0442\u0438")}
        </form>
        <div id="google"></div>
        ${profile ? "" : `<div class="authFoot">${enter ? "\u041D\u0435\u0442 \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u0430? " + btn("signup", "\u0420\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044F", "", "plain") : (signup ? "\u0423\u0436\u0435 \u0435\u0441\u0442\u044C \u0430\u043A\u043A\u0430\u0443\u043D\u0442? " : "") + btn("enter", recover ? "\u0412\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u043A\u043E \u0432\u0445\u043E\u0434\u0443" : "\u0412\u043E\u0439\u0442\u0438", "", "plain")}</div>`}
        <small class="protection">${I("lock-keyhole", 14)}\u0428\u0438\u0444\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u043F\u0440\u0438 \u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0435 \xB7 TLS</small>
      </section>
    </main></div>`;
  const page = $(".authPage");
  art = mountEmblems(page);
  if (creating) {
    const name = $("[name=name]", page), nick = $("[name=nick]", page);
    const preview = () => {
      const handle = nick.value.trim().replace(/^@/, "");
      const display = name.value.trim() || handle;
      $("#nameDraft").textContent = display || "\u0412\u0430\u0448 \u043F\u0440\u043E\u0444\u0438\u043B\u044C";
      $("#nickDraft").textContent = "@" + (handle || "\u043D\u0438\u043A");
      const avatar2 = $("#avatarDraft");
      if (display) avatar2.textContent = Array.from(display)[0].toUpperCase();
      else avatar2.innerHTML = I("user-round", 24);
    };
    name.oninput = nick.oninput = preview;
    preview();
    for (const paint of page.querySelectorAll("[data-colorway]")) paint.onclick = () => {
      page.dataset.ink = paint.dataset.colorway;
      for (const choice of page.querySelectorAll("[data-colorway]")) choice.setAttribute("aria-pressed", String(choice === paint));
      art.flip(page.dataset.ink);
    };
  }
  bindPhoneInput($(".auth [name=phone]"));
  bind("enter", () => login());
  bind("signup", () => login("signup"));
  bind("forgot", () => login("recover"));
  bind("install", install);
  bind("theme", () => {
    setPref(
      "theme",
      document.documentElement.dataset.mode === "dark" ? "light" : "dark"
    );
    applyTheme();
    $("#theme").innerHTML = I(
      document.documentElement.dataset.mode === "dark" ? "sun" : "moon"
    );
  });
  form(
    async (fields) => {
      if (!/^@?[a-zA-Z][a-zA-Z0-9_]{2,23}$/.test(fields.nick.trim()))
        throw problem(
          "\u041D\u0438\u043A \u043E\u0442 3 \u0434\u043E 24 \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432. \u041D\u0430\u0447\u043D\u0438\u0442\u0435 \u0441 \u043B\u0430\u0442\u0438\u043D\u0441\u043A\u043E\u0439 \u0431\u0443\u043A\u0432\u044B. \u041C\u043E\u0436\u043D\u043E \u0434\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0446\u0438\u0444\u0440\u044B \u0438 _"
        );
      try {
        if (creating) {
          fields.phoneContacts = fields.phoneContacts === "on";
          fields.colorway = page.dataset.ink;
        }
        const out = await api(mode, (signup || profile) && currentReferral() ? { ...fields, ref: currentReferral() } : fields);
        if (out.session) localStorage.setItem(sessionKey, out.session);
        if (creating) {
          setPref("accent", fields.colorway);
          state.profileJustCreated = true;
        }
        await state.sync(true);
      } catch (e) {
        if (e.status === 428) {
          const auth = $(".auth");
          auth.classList.add("authSecondStep");
          auth.querySelector("h1").textContent = "\u041A\u043E\u0434 \u0432\u0445\u043E\u0434\u0430";
          auth.querySelector("#forgot")?.remove();
          auth.querySelector("#google")?.remove();
          const footer = auth.querySelector(".authFoot");
          footer.innerHTML = btn("enter", "\u0412\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u043A\u043E \u0432\u0445\u043E\u0434\u0443", "", "plain");
          bind("enter", () => login());
          auth.querySelectorAll("form > label").forEach((label) => label.hidden = true);
          auth.querySelector("form button[type=submit]").innerHTML = "\u0412\u043E\u0439\u0442\u0438";
          $("#otpSlot").hidden = false;
          $("#otpSlot").innerHTML = otpField;
          $("[name=otp]").focus();
          return;
        }
        throw e;
      }
    },
    "form",
    $(".auth")
  );
  if ((enter || signup) && googleId) {
    const init = () => {
      if (!$("#google")) return;
      const g = window.google.accounts.id;
      g.initialize({
        client_id: googleId,
        callback: async ({ credential }) => {
          try {
            const out = await api("google", { credential });
            localStorage.setItem(sessionKey, out.session);
            await state.sync(true);
          } catch (e) {
            warn(e);
          }
        }
      });
      g.renderButton($("#google"), {
        theme: "outline",
        size: "large",
        locale: "ru"
      });
    };
    if (window.google?.accounts) init();
    else {
      const s = document.createElement("script");
      s.src = "https://accounts.google.com/gsi/client";
      s.onload = init;
      document.head.append(s);
    }
  }
}

// web/admin-console.js
var date = (value) => value ? day(value) + " \xB7 " + clock(value) : "\u0415\u0449\u0451 \u043D\u0435 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0430\u043B\u0441\u044F";
var activity = (value) => value && Date.now() - value < 78e3 ? "\u0412 \u0441\u0435\u0442\u0438" : date(value);
var actions = { review_suggestion: "\u0418\u0437\u043C\u0435\u043D\u0451\u043D \u0441\u0442\u0430\u0442\u0443\u0441 \u043F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u0438\u044F", support_team: "\u0418\u0437\u043C\u0435\u043D\u0435\u043D\u0430 \u043A\u043E\u043C\u0430\u043D\u0434\u0430 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0438", announcement: "\u041E\u043F\u0443\u0431\u043B\u0438\u043A\u043E\u0432\u0430\u043D\u043E \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435", announcement_remove: "\u0423\u0434\u0430\u043B\u0435\u043D\u043E \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435", password_reset: "\u0421\u0431\u0440\u043E\u0441 \u043F\u0430\u0440\u043E\u043B\u044F", admin_grant: "\u0412\u044B\u0434\u0430\u043D \u0434\u043E\u0441\u0442\u0443\u043F \u043A \u043F\u0430\u043D\u0435\u043B\u0438", admin_revoke: "\u041E\u0442\u043E\u0437\u0432\u0430\u043D \u0434\u043E\u0441\u0442\u0443\u043F \u043A \u043F\u0430\u043D\u0435\u043B\u0438", verification: "\u0418\u0437\u043C\u0435\u043D\u0435\u043D\u0430 \u0433\u0430\u043B\u043E\u0447\u043A\u0430", badge: "\u0418\u0437\u043C\u0435\u043D\u0451\u043D \u0437\u043D\u0430\u0447\u043E\u043A", note: "\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0430 \u0437\u0430\u043C\u0435\u0442\u043A\u0430", revoke_sessions: "\u0417\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u044B \u0441\u0435\u0430\u043D\u0441\u044B" };
async function adminDirectory(openAccount, back) {
  sheet("\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0438", `<div class="adminToolbar">${btn("adminBack", "\u041F\u0430\u043D\u0435\u043B\u044C", "chevron-left")}${btn("directoryRefresh", "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C", "refresh-cw")}</div>
    <form id="directorySearch"><label>\u0418\u043C\u044F \u0438\u043B\u0438 \u043D\u0438\u043A<input type="search" name="query" maxlength="60" autocomplete="off" placeholder="\u041F\u043E\u0438\u0441\u043A \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0435\u0439"></label>
    <label>\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C<select name="filter"><option value="all">\u0412\u0441\u0435\u0445</option><option value="online">\u0412 \u0441\u0435\u0442\u0438</option><option value="new">\u041D\u043E\u0432\u044B\u0445 \u0437\u0430 \u0441\u0443\u0442\u043A\u0438</option><option value="admins">\u0410\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440\u043E\u0432</option><option value="verified">\u0421 \u0433\u0430\u043B\u043E\u0447\u043A\u043E\u0439</option></select></label>${submit("\u041D\u0430\u0439\u0442\u0438", "search")}</form>
    <p id="directoryStatus" role="status"></p><div id="directoryList" class="menu"></div>${btn("directoryMore", "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0435\u0449\u0451")}`, "adminConsole");
  bind("adminBack", back);
  const list = $("#directoryList"), status = $("#directoryStatus"), more = $("#directoryMore");
  let before = null, query = "", filter = "all", version = 0, all = [];
  async function load(reset = false) {
    const request = ++version;
    if (reset) {
      before = null;
      all = [];
      list.replaceChildren();
    }
    more.disabled = true;
    more.hidden = true;
    status.textContent = "\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043C \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0435\u0439\u2026";
    try {
      const out = await api("adminUsers", { query, filter, before });
      if (!list.isConnected || request !== version) return;
      before = out.next;
      all.push(...out.users);
      list.innerHTML = all.map((p, i) => `<button type="button" class="entry adminPerson" id="directoryUser${i}"><span class="adminInitial" aria-hidden="true">${h([...p.name][0])}</span>${column(p.name, "@" + p.nick + " \xB7 " + activity(p.presence), nameMarks(p))}<span class="muted">${p.siteOwner ? "\u0412\u043B\u0430\u0434\u0435\u043B\u0435\u0446" : p.siteAdmin ? "\u0410\u0434\u043C\u0438\u043D" : ""}</span></button>`).join("");
      all.forEach((p, i) => bind("directoryUser" + i, () => openAccount(p.nick)));
      status.textContent = all.length ? "\u041F\u043E\u043A\u0430\u0437\u0430\u043D\u043E \xB7 " + all.length : "\u041F\u043E \u044D\u0442\u043E\u043C\u0443 \u0437\u0430\u043F\u0440\u043E\u0441\u0443 \u043D\u0438\u043A\u043E\u0433\u043E \u043D\u0435\u0442.";
      more.hidden = !before;
    } catch (error) {
      if (status.isConnected && request === version) {
        status.textContent = error.message || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u043F\u0438\u0441\u043E\u043A";
        more.hidden = false;
      }
    } finally {
      if (more.isConnected && request === version) more.disabled = false;
    }
  }
  form(async (fields) => {
    query = fields.query;
    filter = fields.filter;
    await load(true);
  }, "#directorySearch");
  bind("directoryRefresh", () => load(true));
  bind("directoryMore", () => load());
  await load(true);
}
async function adminAccountDetails(target, back) {
  sheet("@" + target.nick, '<p id="accountLoading" role="status">\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u0430\u2026</p>', "adminConsole");
  const marker = $("#accountLoading");
  const out = await api("adminUserDetails", { person: target.id, nick: target.nick });
  if (!marker.isConnected) return;
  sheet("\u0410\u043A\u043A\u0430\u0443\u043D\u0442 \xB7 @" + target.nick, `<div class="adminToolbar">${btn("accountBack", "\u041D\u0430\u0437\u0430\u0434", "chevron-left")}${btn("accountReload", "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C", "refresh-cw")}</div>
    <div class="adminIdentity">${column(out.profile.name, "@" + out.profile.nick, nameMarks(target))}<small>ID \xB7 ${target.id}</small><small>\u0420\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044F \xB7 ${h(date(out.profile.created))}</small><small>\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439 \u0432\u0438\u0437\u0438\u0442 \xB7 ${h(activity(out.profile.presence))}</small></div>
    <section class="adminSection"><h3>\u0421\u0435\u0430\u043D\u0441\u044B \xB7 ${out.sessions.length}${out.sessions.length === 30 ? " \u0438 \u0431\u043E\u043B\u0435\u0435" : ""}</h3>
    ${out.sessions.map((item) => `<div class="adminSession">${column(item.device || "\u0423\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E", "\u0412\u0445\u043E\u0434 \xB7 " + date(item.created))}<small>\u0418\u0441\u0442\u0435\u043A\u0430\u0435\u0442 \xB7 ${h(date(item.expires))}</small></div>`).join("") || '<p class="muted">\u0410\u043A\u0442\u0438\u0432\u043D\u044B\u0445 \u0441\u0435\u0430\u043D\u0441\u043E\u0432 \u043D\u0435\u0442.</p>'}
    ${btn("accountRevoke", "\u0417\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u044C \u0441\u0435\u0430\u043D\u0441\u044B", "log-out")}</section>
    <form id="accountNote"><label>\u0417\u0430\u043C\u0435\u0442\u043A\u0430 \u0432\u043B\u0430\u0434\u0435\u043B\u044C\u0446\u0430<textarea name="body" rows="4" maxlength="2000" placeholder="\u041A\u043E\u043D\u0442\u0435\u043A\u0441\u0442 \u043E\u0431\u0440\u0430\u0449\u0435\u043D\u0438\u044F \u0438\u043B\u0438 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u043D\u044B\u0435 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F">${h(out.note.body)}</textarea></label>
    <small>\u0414\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u0432\u043B\u0430\u0434\u0435\u043B\u044C\u0446\u0443 SSAIT.${out.note.updated ? " \u041E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0430 \xB7 " + h(date(out.note.updated)) : ""}</small>${submit("\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0437\u0430\u043C\u0435\u0442\u043A\u0443", "save")}</form>`, "adminConsole");
  bind("accountBack", back);
  bind("accountReload", () => adminAccountDetails(target, back));
  bind("accountRevoke", () => confirmBox("\u0417\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u044C \u0441\u0435\u0430\u043D\u0441\u044B @" + target.nick + "?", target.id === state.me.id ? "\u0422\u0435\u043A\u0443\u0449\u0438\u0439 \u0441\u0435\u0430\u043D\u0441 \u043E\u0441\u0442\u0430\u043D\u0435\u0442\u0441\u044F \u0430\u043A\u0442\u0438\u0432\u0435\u043D." : "\u041D\u0430 \u0432\u0441\u0435\u0445 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430\u0445 \u044D\u0442\u043E\u0433\u043E \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u0430 \u043F\u043E\u0442\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u043F\u043E\u0432\u0442\u043E\u0440\u043D\u044B\u0439 \u0432\u0445\u043E\u0434.", "\u0417\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u044C", async () => {
    const result = await api("adminRevokeSessions", { person: target.id, nick: target.nick });
    toast("\u0417\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u043E \u0441\u0435\u0430\u043D\u0441\u043E\u0432 \xB7 " + result.count);
    await adminAccountDetails(target, back);
  }));
  form(async (fields) => {
    await api("adminNote", { person: target.id, nick: target.nick, body: fields.body });
    toast("\u0417\u0430\u043C\u0435\u0442\u043A\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0430");
  }, "#accountNote");
}
async function adminAudit(back) {
  sheet("\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440\u043E\u0432", `<div class="adminToolbar">${btn("auditBack", "\u041F\u0430\u043D\u0435\u043B\u044C", "chevron-left")}${btn("auditRefresh", "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C", "refresh-cw")}</div><p id="auditStatus" role="status"></p><div id="auditEvents" class="adminTimeline"></div>${btn("auditMore", "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0435\u0449\u0451")}`, "adminConsole");
  bind("auditBack", back);
  const list = $("#auditEvents"), status = $("#auditStatus"), more = $("#auditMore");
  let before = null, version = 0;
  async function load(reset = false) {
    const request = ++version;
    if (reset) {
      before = null;
      list.replaceChildren();
    }
    more.hidden = true;
    more.disabled = true;
    status.textContent = "\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043C \u0436\u0443\u0440\u043D\u0430\u043B\u2026";
    try {
      const out = await api("adminAudit", { before });
      if (!list.isConnected || request !== version) return;
      before = out.next;
      list.insertAdjacentHTML("beforeend", out.events.map((item) => `<article class="adminEvent"><small>${h(date(item.created))}</small><b>${h(actions[item.action] || item.action)}</b><p>@${h(item.actor || "\u0443\u0434\u0430\u043B\u0451\u043D\u043D\u044B\u0439 \u0430\u043A\u043A\u0430\u0443\u043D\u0442")}${item.targetNick ? " \u2192 @" + h(item.targetNick) : item.target ? " \u2192 ID " + item.target : ""}</p>${item.action === "admin_grant" ? "<small>\u041F\u0440\u0430\u0432\u0430 \xB7 " + h(item.detail) + "</small>" : ""}</article>`).join(""));
      status.textContent = list.children.length ? "" : "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u0439 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442.";
      more.hidden = !before;
    } catch (error) {
      if (status.isConnected && request === version) {
        status.textContent = error.message;
        more.hidden = false;
      }
    } finally {
      if (more.isConnected && request === version) more.disabled = false;
    }
  }
  bind("auditRefresh", () => load(true));
  bind("auditMore", () => load());
  await load(true);
}

// web/community.js
async function editSupport(back) {
  const marker = $("#modalTitle");
  const { members } = await api("supportTeam");
  if (!marker.isConnected) return;
  sheet("\u041A\u043E\u043C\u0430\u043D\u0434\u0430 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0438", `<form>
    ${[0, 1, 2].map((i) => `<label>\u0421\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A ${i + 1}<input name="support${i}" value="${h(members[i]?.nick)}"
      placeholder="@\u043D\u0438\u043A" autocapitalize="off" autocomplete="off" maxlength="25"></label>`).join("")}
    ${submit("\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043A\u043E\u043C\u0430\u043D\u0434\u0443")}</form>${btn("backCommunity", "\u0412 \u0430\u0434\u043C\u0438\u043D-\u043F\u0430\u043D\u0435\u043B\u044C")}`);
  bind("backCommunity", back);
  form(async (fields) => {
    await api("adminSupport", { members: Object.values(fields).map((n) => n.trim()).filter(Boolean) });
    toast("\u041A\u043E\u043C\u0430\u043D\u0434\u0430 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0438 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0430");
    await back();
  });
}
function editAnnouncement(back) {
  const current = state.announcement;
  let photo, url;
  const ctl = new AbortController();
  sheet("\u041E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435", `<form>
    <label>\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435<input name="title" value="${h(current?.title)}" maxlength="80" required></label>
    <label>\u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435<textarea name="body" rows="5" maxlength="1200" required>${h(current?.body)}</textarea></label>
    <label class="check" ${current?.file ? "" : "hidden"}><input name="keepPhoto" type="checkbox" checked>\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0442\u0435\u043A\u0443\u0449\u0435\u0435 \u0444\u043E\u0442\u043E</label>
    <p id="announcementPreview" hidden></p>${btn("addAnnouncementPhoto", "\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0444\u043E\u0442\u043E", "image")}
    ${submit("\u041E\u043F\u0443\u0431\u043B\u0438\u043A\u043E\u0432\u0430\u0442\u044C \u0434\u043B\u044F \u0432\u0441\u0435\u0445 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0435\u0439")}</form>
    ${current ? btn("unpublishAnnouncement", "\u0421\u043D\u044F\u0442\u044C \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435", "", "btn danger") : ""}
    ${btn("backCommunity", "\u0412 \u0430\u0434\u043C\u0438\u043D-\u043F\u0430\u043D\u0435\u043B\u044C")}`, "", () => {
    ctl.abort();
    if (url) URL.revokeObjectURL(url);
  });
  bind("backCommunity", back);
  bind("addAnnouncementPhoto", async () => {
    const file = await choose("image/*");
    if (!file || ctl.signal.aborted) return;
    photo = await photoFile(file, true);
    if (ctl.signal.aborted) return;
    if (url) URL.revokeObjectURL(url);
    url = URL.createObjectURL(photo);
    const preview = $("#announcementPreview");
    preview.hidden = false;
    preview.innerHTML = `<img src="${url}" alt="\u0424\u043E\u0442\u043E \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u044F">`;
  });
  form(async ({ title, body, keepPhoto }) => {
    const file = photo ? (await api("adminAnnouncementMedia", {}, photo, ctl.signal)).file : null;
    if (ctl.signal.aborted) return;
    await api("adminAnnouncement", { title, body, file, keepPhoto: !file && Boolean(keepPhoto) });
    if (ctl.signal.aborted) return;
    await state.sync();
    toast("\u041E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435 \u043E\u043F\u0443\u0431\u043B\u0438\u043A\u043E\u0432\u0430\u043D\u043E");
    if (!ctl.signal.aborted) await back();
  });
  bind("unpublishAnnouncement", async () => {
    await api("adminAnnouncement", { remove: true });
    if (ctl.signal.aborted) return;
    await state.sync();
    if (!ctl.signal.aborted) await back();
  });
}

// web/stories.js
function reel() {
  const groups = /* @__PURE__ */ new Map();
  for (const story of state.stories || []) {
    if (story.expires <= Date.now() + (state.clockOffset || 0)) continue;
    if (!groups.has(story.owner)) groups.set(story.owner, []);
    groups.get(story.owner).unshift(story);
  }
  return groups;
}
function openStory(owner) {
  const items = reel().get(owner);
  if (items?.length) return showStory(items, Math.max(0, items.findIndex((v) => !v.seen)));
}
async function showStory(items, idx) {
  const p = items[idx], own = p.owner === state.me.id;
  let url;
  sheet(
    own ? "\u041C\u043E\u044F \u0438\u0441\u0442\u043E\u0440\u0438\u044F" : p.name,
    `<div class="storyState">${items.map((_, i) => `<i class="${idx === i ? "current" : ""}"></i>`).join("")}</div>
 <div id="storyContent" class="storyContent"><span>\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430\u2026</span></div>
 <div class="row">${circle("prevStory", "\u041D\u0430\u0437\u0430\u0434", "chevron-left")}<small>${day(p.created)} \xB7 ${clock(p.created)}</small>${circle("nextStory", "\u0414\u0430\u043B\u044C\u0448\u0435", "chevron-right")}</div>
 ${own ? `<div class="row">${btn("viewers", "\u041F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u044B", "eye")}${circle("deleteStory", "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0438\u0441\u0442\u043E\u0440\u0438\u044E", "trash-2")}</div>` : `<div class="row">${btn("respondStory", "\u041D\u0430\u043F\u0438\u0441\u0430\u0442\u044C", "message-circle")}${btn("storyLike", "\u041D\u0440\u0430\u0432\u0438\u0442\u0441\u044F", "heart")}</div>`}`,
    "storyViewer",
    () => {
      if (url) URL.revokeObjectURL(url);
    }
  );
  const content = $("#storyContent");
  $("#prevStory").disabled = !idx;
  const story = await api("story", { id: p.id });
  if (!content.isConnected) return;
  p.seen = true;
  state.list();
  bind("prevStory", () => showStory(items, idx - 1));
  bind(
    "nextStory",
    () => idx + 1 < items.length ? showStory(items, idx + 1) : close()
  );
  bind(
    "deleteStory",
    () => confirmBox(
      "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0438\u0441\u0442\u043E\u0440\u0438\u044E?",
      "\u041E\u043D\u0430 \u0441\u0440\u0430\u0437\u0443 \u0438\u0441\u0447\u0435\u0437\u043D\u0435\u0442 \u0443 \u0432\u0430\u0448\u0438\u0445 \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u043E\u0432.",
      "\u0423\u0434\u0430\u043B\u0438\u0442\u044C",
      async () => {
        await api("deleteStory", { id: p.id });
        await state.sync();
      }
    )
  );
  bind("respondStory", () => state.person(p.nick));
  if (!own) {
    let updateLike = function(result) {
      button.setAttribute("aria-pressed", String(Boolean(result.liked)));
      button.innerHTML = I("heart") + " " + result.total;
    };
    const button = $("#storyLike");
    updateLike(story);
    bind("storyLike", async () => {
      button.disabled = true;
      try {
        updateLike(await api("likeStory", { id: p.id, value: button.getAttribute("aria-pressed") !== "true" }));
      } finally {
        button.disabled = false;
      }
    });
  }
  if (own) {
    $("#viewers").innerHTML = I("eye") + " " + story.viewers.length + " \xB7 " + I("heart") + " " + story.total;
    bind(
      "viewers",
      () => sheet(
        "\u041F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u044B",
        story.viewers.map(
          (v) => `<div class="row">${column(v.name, "@" + v.nick)}<small>${clock(v.viewed)}</small></div>`
        ).join("") || '<p class="muted">\u041F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u043E\u0432 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442.</p>'
      )
    );
  }
  if (story.file) {
    content.classList.add("hasMedia");
    const blob = await api("storyFile", { id: p.id });
    if (!content.isConnected) return;
    url = URL.createObjectURL(blob);
    content.innerHTML = (story.kind === "video" ? `<video src="${url}" controls playsinline></video>` : `<img src="${url}" alt="\u0424\u043E\u0442\u043E \u0432 \u0438\u0441\u0442\u043E\u0440\u0438\u0438">`) + (story.caption ? `<p>${h(story.caption)}</p>` : "");
  } else {
    content.classList.add("justText", "shade" + story.shade);
    content.innerHTML = "<p>" + h(story.caption) + "</p>";
  }
}
document.addEventListener("click", (event) => {
  const target = event.target.closest?.("[data-story-owner]");
  if (!target || target.closest(".storyThumb") || target.closest("#previewProfile")) return;
  const viewer = openStory(Number(target.dataset.storyOwner));
  if (!viewer) return;
  event.preventDefault();
  event.stopPropagation();
  viewer.catch(warn);
}, true);

// web/qr.js
var QRMode = {
  MODE_NUMBER: 1 << 0,
  MODE_ALPHA_NUM: 1 << 1,
  MODE_8BIT_BYTE: 1 << 2,
  MODE_KANJI: 1 << 3
};
var QRErrorCorrectLevel = {
  L: 1,
  M: 0,
  Q: 3,
  H: 2
};
var QRMaskPattern = {
  PATTERN000: 0,
  PATTERN001: 1,
  PATTERN010: 2,
  PATTERN011: 3,
  PATTERN100: 4,
  PATTERN101: 5,
  PATTERN110: 6,
  PATTERN111: 7
};
var QRMath = {
  glog: function(n) {
    if (n < 1) {
      throw new Error("glog(" + n + ")");
    }
    return QRMath.LOG_TABLE[n];
  },
  gexp: function(n) {
    while (n < 0) {
      n += 255;
    }
    while (n >= 256) {
      n -= 255;
    }
    return QRMath.EXP_TABLE[n];
  },
  EXP_TABLE: new Array(256),
  LOG_TABLE: new Array(256)
};
for (i = 0; i < 8; i++) {
  QRMath.EXP_TABLE[i] = 1 << i;
}
var i;
for (i = 8; i < 256; i++) {
  QRMath.EXP_TABLE[i] = QRMath.EXP_TABLE[i - 4] ^ QRMath.EXP_TABLE[i - 5] ^ QRMath.EXP_TABLE[i - 6] ^ QRMath.EXP_TABLE[i - 8];
}
var i;
for (i = 0; i < 255; i++) {
  QRMath.LOG_TABLE[QRMath.EXP_TABLE[i]] = i;
}
var i;
function QRPolynomial(num, shift) {
  if (num.length === void 0) {
    throw new Error(num.length + "/" + shift);
  }
  var offset = 0;
  while (offset < num.length && num[offset] === 0) {
    offset++;
  }
  this.num = new Array(num.length - offset + shift);
  for (var i = 0; i < num.length - offset; i++) {
    this.num[i] = num[i + offset];
  }
}
QRPolynomial.prototype = {
  get: function(index) {
    return this.num[index];
  },
  getLength: function() {
    return this.num.length;
  },
  multiply: function(e) {
    var num = new Array(this.getLength() + e.getLength() - 1);
    for (var i = 0; i < this.getLength(); i++) {
      for (var j = 0; j < e.getLength(); j++) {
        num[i + j] ^= QRMath.gexp(QRMath.glog(this.get(i)) + QRMath.glog(e.get(j)));
      }
    }
    return new QRPolynomial(num, 0);
  },
  mod: function(e) {
    if (this.getLength() - e.getLength() < 0) {
      return this;
    }
    var ratio = QRMath.glog(this.get(0)) - QRMath.glog(e.get(0));
    var num = new Array(this.getLength());
    for (var i = 0; i < this.getLength(); i++) {
      num[i] = this.get(i);
    }
    for (var x = 0; x < e.getLength(); x++) {
      num[x] ^= QRMath.gexp(QRMath.glog(e.get(x)) + ratio);
    }
    return new QRPolynomial(num, 0).mod(e);
  }
};
var QRUtil = {
  PATTERN_POSITION_TABLE: [
    [],
    [6, 18],
    [6, 22],
    [6, 26],
    [6, 30],
    [6, 34],
    [6, 22, 38],
    [6, 24, 42],
    [6, 26, 46],
    [6, 28, 50],
    [6, 30, 54],
    [6, 32, 58],
    [6, 34, 62],
    [6, 26, 46, 66],
    [6, 26, 48, 70],
    [6, 26, 50, 74],
    [6, 30, 54, 78],
    [6, 30, 56, 82],
    [6, 30, 58, 86],
    [6, 34, 62, 90],
    [6, 28, 50, 72, 94],
    [6, 26, 50, 74, 98],
    [6, 30, 54, 78, 102],
    [6, 28, 54, 80, 106],
    [6, 32, 58, 84, 110],
    [6, 30, 58, 86, 114],
    [6, 34, 62, 90, 118],
    [6, 26, 50, 74, 98, 122],
    [6, 30, 54, 78, 102, 126],
    [6, 26, 52, 78, 104, 130],
    [6, 30, 56, 82, 108, 134],
    [6, 34, 60, 86, 112, 138],
    [6, 30, 58, 86, 114, 142],
    [6, 34, 62, 90, 118, 146],
    [6, 30, 54, 78, 102, 126, 150],
    [6, 24, 50, 76, 102, 128, 154],
    [6, 28, 54, 80, 106, 132, 158],
    [6, 32, 58, 84, 110, 136, 162],
    [6, 26, 54, 82, 110, 138, 166],
    [6, 30, 58, 86, 114, 142, 170]
  ],
  G15: 1 << 10 | 1 << 8 | 1 << 5 | 1 << 4 | 1 << 2 | 1 << 1 | 1 << 0,
  G18: 1 << 12 | 1 << 11 | 1 << 10 | 1 << 9 | 1 << 8 | 1 << 5 | 1 << 2 | 1 << 0,
  G15_MASK: 1 << 14 | 1 << 12 | 1 << 10 | 1 << 4 | 1 << 1,
  getBCHTypeInfo: function(data) {
    var d = data << 10;
    while (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G15) >= 0) {
      d ^= QRUtil.G15 << QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G15);
    }
    return (data << 10 | d) ^ QRUtil.G15_MASK;
  },
  getBCHTypeNumber: function(data) {
    var d = data << 12;
    while (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G18) >= 0) {
      d ^= QRUtil.G18 << QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G18);
    }
    return data << 12 | d;
  },
  getBCHDigit: function(data) {
    var digit = 0;
    while (data !== 0) {
      digit++;
      data >>>= 1;
    }
    return digit;
  },
  getPatternPosition: function(typeNumber) {
    return QRUtil.PATTERN_POSITION_TABLE[typeNumber - 1];
  },
  getMask: function(maskPattern, i, j) {
    switch (maskPattern) {
      case QRMaskPattern.PATTERN000:
        return (i + j) % 2 === 0;
      case QRMaskPattern.PATTERN001:
        return i % 2 === 0;
      case QRMaskPattern.PATTERN010:
        return j % 3 === 0;
      case QRMaskPattern.PATTERN011:
        return (i + j) % 3 === 0;
      case QRMaskPattern.PATTERN100:
        return (Math.floor(i / 2) + Math.floor(j / 3)) % 2 === 0;
      case QRMaskPattern.PATTERN101:
        return i * j % 2 + i * j % 3 === 0;
      case QRMaskPattern.PATTERN110:
        return (i * j % 2 + i * j % 3) % 2 === 0;
      case QRMaskPattern.PATTERN111:
        return (i * j % 3 + (i + j) % 2) % 2 === 0;
      default:
        throw new Error("bad maskPattern:" + maskPattern);
    }
  },
  getErrorCorrectPolynomial: function(errorCorrectLength) {
    var a = new QRPolynomial([1], 0);
    for (var i = 0; i < errorCorrectLength; i++) {
      a = a.multiply(new QRPolynomial([1, QRMath.gexp(i)], 0));
    }
    return a;
  },
  getLengthInBits: function(mode, type) {
    if (1 <= type && type < 10) {
      switch (mode) {
        case QRMode.MODE_NUMBER:
          return 10;
        case QRMode.MODE_ALPHA_NUM:
          return 9;
        case QRMode.MODE_8BIT_BYTE:
          return 8;
        case QRMode.MODE_KANJI:
          return 8;
        default:
          throw new Error("mode:" + mode);
      }
    } else if (type < 27) {
      switch (mode) {
        case QRMode.MODE_NUMBER:
          return 12;
        case QRMode.MODE_ALPHA_NUM:
          return 11;
        case QRMode.MODE_8BIT_BYTE:
          return 16;
        case QRMode.MODE_KANJI:
          return 10;
        default:
          throw new Error("mode:" + mode);
      }
    } else if (type < 41) {
      switch (mode) {
        case QRMode.MODE_NUMBER:
          return 14;
        case QRMode.MODE_ALPHA_NUM:
          return 13;
        case QRMode.MODE_8BIT_BYTE:
          return 16;
        case QRMode.MODE_KANJI:
          return 12;
        default:
          throw new Error("mode:" + mode);
      }
    } else {
      throw new Error("type:" + type);
    }
  },
  getLostPoint: function(qrCode) {
    var moduleCount = qrCode.getModuleCount();
    var lostPoint = 0;
    var row = 0;
    var col = 0;
    for (row = 0; row < moduleCount; row++) {
      for (col = 0; col < moduleCount; col++) {
        var sameCount = 0;
        var dark = qrCode.isDark(row, col);
        for (var r = -1; r <= 1; r++) {
          if (row + r < 0 || moduleCount <= row + r) {
            continue;
          }
          for (var c = -1; c <= 1; c++) {
            if (col + c < 0 || moduleCount <= col + c) {
              continue;
            }
            if (r === 0 && c === 0) {
              continue;
            }
            if (dark === qrCode.isDark(row + r, col + c)) {
              sameCount++;
            }
          }
        }
        if (sameCount > 5) {
          lostPoint += 3 + sameCount - 5;
        }
      }
    }
    for (row = 0; row < moduleCount - 1; row++) {
      for (col = 0; col < moduleCount - 1; col++) {
        var count = 0;
        if (qrCode.isDark(row, col)) count++;
        if (qrCode.isDark(row + 1, col)) count++;
        if (qrCode.isDark(row, col + 1)) count++;
        if (qrCode.isDark(row + 1, col + 1)) count++;
        if (count === 0 || count === 4) {
          lostPoint += 3;
        }
      }
    }
    for (row = 0; row < moduleCount; row++) {
      for (col = 0; col < moduleCount - 6; col++) {
        if (qrCode.isDark(row, col) && !qrCode.isDark(row, col + 1) && qrCode.isDark(row, col + 2) && qrCode.isDark(row, col + 3) && qrCode.isDark(row, col + 4) && !qrCode.isDark(row, col + 5) && qrCode.isDark(row, col + 6)) {
          lostPoint += 40;
        }
      }
    }
    for (col = 0; col < moduleCount; col++) {
      for (row = 0; row < moduleCount - 6; row++) {
        if (qrCode.isDark(row, col) && !qrCode.isDark(row + 1, col) && qrCode.isDark(row + 2, col) && qrCode.isDark(row + 3, col) && qrCode.isDark(row + 4, col) && !qrCode.isDark(row + 5, col) && qrCode.isDark(row + 6, col)) {
          lostPoint += 40;
        }
      }
    }
    var darkCount = 0;
    for (col = 0; col < moduleCount; col++) {
      for (row = 0; row < moduleCount; row++) {
        if (qrCode.isDark(row, col)) {
          darkCount++;
        }
      }
    }
    var ratio = Math.abs(100 * darkCount / moduleCount / moduleCount - 50) / 5;
    lostPoint += ratio * 10;
    return lostPoint;
  }
};
function QRBitBuffer() {
  this.buffer = [];
  this.length = 0;
}
QRBitBuffer.prototype = {
  get: function(index) {
    var bufIndex = Math.floor(index / 8);
    return (this.buffer[bufIndex] >>> 7 - index % 8 & 1) == 1;
  },
  put: function(num, length) {
    for (var i = 0; i < length; i++) {
      this.putBit((num >>> length - i - 1 & 1) == 1);
    }
  },
  getLengthInBits: function() {
    return this.length;
  },
  putBit: function(bit) {
    var bufIndex = Math.floor(this.length / 8);
    if (this.buffer.length <= bufIndex) {
      this.buffer.push(0);
    }
    if (bit) {
      this.buffer[bufIndex] |= 128 >>> this.length % 8;
    }
    this.length++;
  }
};
function QRRSBlock(totalCount, dataCount) {
  this.totalCount = totalCount;
  this.dataCount = dataCount;
}
QRRSBlock.RS_BLOCK_TABLE = [
  // L
  // M
  // Q
  // H
  // 1
  [1, 26, 19],
  [1, 26, 16],
  [1, 26, 13],
  [1, 26, 9],
  // 2
  [1, 44, 34],
  [1, 44, 28],
  [1, 44, 22],
  [1, 44, 16],
  // 3
  [1, 70, 55],
  [1, 70, 44],
  [2, 35, 17],
  [2, 35, 13],
  // 4		
  [1, 100, 80],
  [2, 50, 32],
  [2, 50, 24],
  [4, 25, 9],
  // 5
  [1, 134, 108],
  [2, 67, 43],
  [2, 33, 15, 2, 34, 16],
  [2, 33, 11, 2, 34, 12],
  // 6
  [2, 86, 68],
  [4, 43, 27],
  [4, 43, 19],
  [4, 43, 15],
  // 7		
  [2, 98, 78],
  [4, 49, 31],
  [2, 32, 14, 4, 33, 15],
  [4, 39, 13, 1, 40, 14],
  // 8
  [2, 121, 97],
  [2, 60, 38, 2, 61, 39],
  [4, 40, 18, 2, 41, 19],
  [4, 40, 14, 2, 41, 15],
  // 9
  [2, 146, 116],
  [3, 58, 36, 2, 59, 37],
  [4, 36, 16, 4, 37, 17],
  [4, 36, 12, 4, 37, 13],
  // 10		
  [2, 86, 68, 2, 87, 69],
  [4, 69, 43, 1, 70, 44],
  [6, 43, 19, 2, 44, 20],
  [6, 43, 15, 2, 44, 16],
  // 11
  [4, 101, 81],
  [1, 80, 50, 4, 81, 51],
  [4, 50, 22, 4, 51, 23],
  [3, 36, 12, 8, 37, 13],
  // 12
  [2, 116, 92, 2, 117, 93],
  [6, 58, 36, 2, 59, 37],
  [4, 46, 20, 6, 47, 21],
  [7, 42, 14, 4, 43, 15],
  // 13
  [4, 133, 107],
  [8, 59, 37, 1, 60, 38],
  [8, 44, 20, 4, 45, 21],
  [12, 33, 11, 4, 34, 12],
  // 14
  [3, 145, 115, 1, 146, 116],
  [4, 64, 40, 5, 65, 41],
  [11, 36, 16, 5, 37, 17],
  [11, 36, 12, 5, 37, 13],
  // 15
  [5, 109, 87, 1, 110, 88],
  [5, 65, 41, 5, 66, 42],
  [5, 54, 24, 7, 55, 25],
  [11, 36, 12],
  // 16
  [5, 122, 98, 1, 123, 99],
  [7, 73, 45, 3, 74, 46],
  [15, 43, 19, 2, 44, 20],
  [3, 45, 15, 13, 46, 16],
  // 17
  [1, 135, 107, 5, 136, 108],
  [10, 74, 46, 1, 75, 47],
  [1, 50, 22, 15, 51, 23],
  [2, 42, 14, 17, 43, 15],
  // 18
  [5, 150, 120, 1, 151, 121],
  [9, 69, 43, 4, 70, 44],
  [17, 50, 22, 1, 51, 23],
  [2, 42, 14, 19, 43, 15],
  // 19
  [3, 141, 113, 4, 142, 114],
  [3, 70, 44, 11, 71, 45],
  [17, 47, 21, 4, 48, 22],
  [9, 39, 13, 16, 40, 14],
  // 20
  [3, 135, 107, 5, 136, 108],
  [3, 67, 41, 13, 68, 42],
  [15, 54, 24, 5, 55, 25],
  [15, 43, 15, 10, 44, 16],
  // 21
  [4, 144, 116, 4, 145, 117],
  [17, 68, 42],
  [17, 50, 22, 6, 51, 23],
  [19, 46, 16, 6, 47, 17],
  // 22
  [2, 139, 111, 7, 140, 112],
  [17, 74, 46],
  [7, 54, 24, 16, 55, 25],
  [34, 37, 13],
  // 23
  [4, 151, 121, 5, 152, 122],
  [4, 75, 47, 14, 76, 48],
  [11, 54, 24, 14, 55, 25],
  [16, 45, 15, 14, 46, 16],
  // 24
  [6, 147, 117, 4, 148, 118],
  [6, 73, 45, 14, 74, 46],
  [11, 54, 24, 16, 55, 25],
  [30, 46, 16, 2, 47, 17],
  // 25
  [8, 132, 106, 4, 133, 107],
  [8, 75, 47, 13, 76, 48],
  [7, 54, 24, 22, 55, 25],
  [22, 45, 15, 13, 46, 16],
  // 26
  [10, 142, 114, 2, 143, 115],
  [19, 74, 46, 4, 75, 47],
  [28, 50, 22, 6, 51, 23],
  [33, 46, 16, 4, 47, 17],
  // 27
  [8, 152, 122, 4, 153, 123],
  [22, 73, 45, 3, 74, 46],
  [8, 53, 23, 26, 54, 24],
  [12, 45, 15, 28, 46, 16],
  // 28
  [3, 147, 117, 10, 148, 118],
  [3, 73, 45, 23, 74, 46],
  [4, 54, 24, 31, 55, 25],
  [11, 45, 15, 31, 46, 16],
  // 29
  [7, 146, 116, 7, 147, 117],
  [21, 73, 45, 7, 74, 46],
  [1, 53, 23, 37, 54, 24],
  [19, 45, 15, 26, 46, 16],
  // 30
  [5, 145, 115, 10, 146, 116],
  [19, 75, 47, 10, 76, 48],
  [15, 54, 24, 25, 55, 25],
  [23, 45, 15, 25, 46, 16],
  // 31
  [13, 145, 115, 3, 146, 116],
  [2, 74, 46, 29, 75, 47],
  [42, 54, 24, 1, 55, 25],
  [23, 45, 15, 28, 46, 16],
  // 32
  [17, 145, 115],
  [10, 74, 46, 23, 75, 47],
  [10, 54, 24, 35, 55, 25],
  [19, 45, 15, 35, 46, 16],
  // 33
  [17, 145, 115, 1, 146, 116],
  [14, 74, 46, 21, 75, 47],
  [29, 54, 24, 19, 55, 25],
  [11, 45, 15, 46, 46, 16],
  // 34
  [13, 145, 115, 6, 146, 116],
  [14, 74, 46, 23, 75, 47],
  [44, 54, 24, 7, 55, 25],
  [59, 46, 16, 1, 47, 17],
  // 35
  [12, 151, 121, 7, 152, 122],
  [12, 75, 47, 26, 76, 48],
  [39, 54, 24, 14, 55, 25],
  [22, 45, 15, 41, 46, 16],
  // 36
  [6, 151, 121, 14, 152, 122],
  [6, 75, 47, 34, 76, 48],
  [46, 54, 24, 10, 55, 25],
  [2, 45, 15, 64, 46, 16],
  // 37
  [17, 152, 122, 4, 153, 123],
  [29, 74, 46, 14, 75, 47],
  [49, 54, 24, 10, 55, 25],
  [24, 45, 15, 46, 46, 16],
  // 38
  [4, 152, 122, 18, 153, 123],
  [13, 74, 46, 32, 75, 47],
  [48, 54, 24, 14, 55, 25],
  [42, 45, 15, 32, 46, 16],
  // 39
  [20, 147, 117, 4, 148, 118],
  [40, 75, 47, 7, 76, 48],
  [43, 54, 24, 22, 55, 25],
  [10, 45, 15, 67, 46, 16],
  // 40
  [19, 148, 118, 6, 149, 119],
  [18, 75, 47, 31, 76, 48],
  [34, 54, 24, 34, 55, 25],
  [20, 45, 15, 61, 46, 16]
];
QRRSBlock.getRSBlocks = function(typeNumber, errorCorrectLevel) {
  var rsBlock = QRRSBlock.getRsBlockTable(typeNumber, errorCorrectLevel);
  if (rsBlock === void 0) {
    throw new Error("bad rs block @ typeNumber:" + typeNumber + "/errorCorrectLevel:" + errorCorrectLevel);
  }
  var length = rsBlock.length / 3;
  var list = [];
  for (var i = 0; i < length; i++) {
    var count = rsBlock[i * 3 + 0];
    var totalCount = rsBlock[i * 3 + 1];
    var dataCount = rsBlock[i * 3 + 2];
    for (var j = 0; j < count; j++) {
      list.push(new QRRSBlock(totalCount, dataCount));
    }
  }
  return list;
};
QRRSBlock.getRsBlockTable = function(typeNumber, errorCorrectLevel) {
  switch (errorCorrectLevel) {
    case QRErrorCorrectLevel.L:
      return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 0];
    case QRErrorCorrectLevel.M:
      return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 1];
    case QRErrorCorrectLevel.Q:
      return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 2];
    case QRErrorCorrectLevel.H:
      return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 3];
    default:
      return void 0;
  }
};
function QR8bitByte(data) {
  this.mode = QRMode.MODE_8BIT_BYTE;
  this.data = data;
}
QR8bitByte.prototype = {
  getLength: function() {
    return this.data.length;
  },
  write: function(buffer) {
    for (var i = 0; i < this.data.length; i++) {
      buffer.put(this.data.charCodeAt(i), 8);
    }
  }
};
function QRCode(typeNumber, errorCorrectLevel) {
  this.typeNumber = typeNumber;
  this.errorCorrectLevel = errorCorrectLevel;
  this.modules = null;
  this.moduleCount = 0;
  this.dataCache = null;
  this.dataList = [];
}
QRCode.prototype = {
  addData: function(data) {
    var newData = new QR8bitByte(data);
    this.dataList.push(newData);
    this.dataCache = null;
  },
  isDark: function(row, col) {
    if (row < 0 || this.moduleCount <= row || col < 0 || this.moduleCount <= col) {
      throw new Error(row + "," + col);
    }
    return this.modules[row][col];
  },
  getModuleCount: function() {
    return this.moduleCount;
  },
  make: function() {
    if (this.typeNumber < 1) {
      var typeNumber = 1;
      for (typeNumber = 1; typeNumber < 40; typeNumber++) {
        var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, this.errorCorrectLevel);
        var buffer = new QRBitBuffer();
        var totalDataCount = 0;
        for (var i = 0; i < rsBlocks.length; i++) {
          totalDataCount += rsBlocks[i].dataCount;
        }
        for (var x = 0; x < this.dataList.length; x++) {
          var data = this.dataList[x];
          buffer.put(data.mode, 4);
          buffer.put(data.getLength(), QRUtil.getLengthInBits(data.mode, typeNumber));
          data.write(buffer);
        }
        if (buffer.getLengthInBits() <= totalDataCount * 8)
          break;
      }
      this.typeNumber = typeNumber;
    }
    this.makeImpl(false, this.getBestMaskPattern());
  },
  makeImpl: function(test, maskPattern) {
    this.moduleCount = this.typeNumber * 4 + 17;
    this.modules = new Array(this.moduleCount);
    for (var row = 0; row < this.moduleCount; row++) {
      this.modules[row] = new Array(this.moduleCount);
      for (var col = 0; col < this.moduleCount; col++) {
        this.modules[row][col] = null;
      }
    }
    this.setupPositionProbePattern(0, 0);
    this.setupPositionProbePattern(this.moduleCount - 7, 0);
    this.setupPositionProbePattern(0, this.moduleCount - 7);
    this.setupPositionAdjustPattern();
    this.setupTimingPattern();
    this.setupTypeInfo(test, maskPattern);
    if (this.typeNumber >= 7) {
      this.setupTypeNumber(test);
    }
    if (this.dataCache === null) {
      this.dataCache = QRCode.createData(this.typeNumber, this.errorCorrectLevel, this.dataList);
    }
    this.mapData(this.dataCache, maskPattern);
  },
  setupPositionProbePattern: function(row, col) {
    for (var r = -1; r <= 7; r++) {
      if (row + r <= -1 || this.moduleCount <= row + r) continue;
      for (var c = -1; c <= 7; c++) {
        if (col + c <= -1 || this.moduleCount <= col + c) continue;
        if (0 <= r && r <= 6 && (c === 0 || c === 6) || 0 <= c && c <= 6 && (r === 0 || r === 6) || 2 <= r && r <= 4 && 2 <= c && c <= 4) {
          this.modules[row + r][col + c] = true;
        } else {
          this.modules[row + r][col + c] = false;
        }
      }
    }
  },
  getBestMaskPattern: function() {
    var minLostPoint = 0;
    var pattern = 0;
    for (var i = 0; i < 8; i++) {
      this.makeImpl(true, i);
      var lostPoint = QRUtil.getLostPoint(this);
      if (i === 0 || minLostPoint > lostPoint) {
        minLostPoint = lostPoint;
        pattern = i;
      }
    }
    return pattern;
  },
  createMovieClip: function(target_mc, instance_name, depth) {
    var qr_mc = target_mc.createEmptyMovieClip(instance_name, depth);
    var cs = 1;
    this.make();
    for (var row = 0; row < this.modules.length; row++) {
      var y = row * cs;
      for (var col = 0; col < this.modules[row].length; col++) {
        var x = col * cs;
        var dark = this.modules[row][col];
        if (dark) {
          qr_mc.beginFill(0, 100);
          qr_mc.moveTo(x, y);
          qr_mc.lineTo(x + cs, y);
          qr_mc.lineTo(x + cs, y + cs);
          qr_mc.lineTo(x, y + cs);
          qr_mc.endFill();
        }
      }
    }
    return qr_mc;
  },
  setupTimingPattern: function() {
    for (var r = 8; r < this.moduleCount - 8; r++) {
      if (this.modules[r][6] !== null) {
        continue;
      }
      this.modules[r][6] = r % 2 === 0;
    }
    for (var c = 8; c < this.moduleCount - 8; c++) {
      if (this.modules[6][c] !== null) {
        continue;
      }
      this.modules[6][c] = c % 2 === 0;
    }
  },
  setupPositionAdjustPattern: function() {
    var pos = QRUtil.getPatternPosition(this.typeNumber);
    for (var i = 0; i < pos.length; i++) {
      for (var j = 0; j < pos.length; j++) {
        var row = pos[i];
        var col = pos[j];
        if (this.modules[row][col] !== null) {
          continue;
        }
        for (var r = -2; r <= 2; r++) {
          for (var c = -2; c <= 2; c++) {
            if (Math.abs(r) === 2 || Math.abs(c) === 2 || r === 0 && c === 0) {
              this.modules[row + r][col + c] = true;
            } else {
              this.modules[row + r][col + c] = false;
            }
          }
        }
      }
    }
  },
  setupTypeNumber: function(test) {
    var bits = QRUtil.getBCHTypeNumber(this.typeNumber);
    var mod;
    for (var i = 0; i < 18; i++) {
      mod = !test && (bits >> i & 1) === 1;
      this.modules[Math.floor(i / 3)][i % 3 + this.moduleCount - 8 - 3] = mod;
    }
    for (var x = 0; x < 18; x++) {
      mod = !test && (bits >> x & 1) === 1;
      this.modules[x % 3 + this.moduleCount - 8 - 3][Math.floor(x / 3)] = mod;
    }
  },
  setupTypeInfo: function(test, maskPattern) {
    var data = this.errorCorrectLevel << 3 | maskPattern;
    var bits = QRUtil.getBCHTypeInfo(data);
    var mod;
    for (var v = 0; v < 15; v++) {
      mod = !test && (bits >> v & 1) === 1;
      if (v < 6) {
        this.modules[v][8] = mod;
      } else if (v < 8) {
        this.modules[v + 1][8] = mod;
      } else {
        this.modules[this.moduleCount - 15 + v][8] = mod;
      }
    }
    for (var h2 = 0; h2 < 15; h2++) {
      mod = !test && (bits >> h2 & 1) === 1;
      if (h2 < 8) {
        this.modules[8][this.moduleCount - h2 - 1] = mod;
      } else if (h2 < 9) {
        this.modules[8][15 - h2 - 1 + 1] = mod;
      } else {
        this.modules[8][15 - h2 - 1] = mod;
      }
    }
    this.modules[this.moduleCount - 8][8] = !test;
  },
  mapData: function(data, maskPattern) {
    var inc = -1;
    var row = this.moduleCount - 1;
    var bitIndex = 7;
    var byteIndex = 0;
    for (var col = this.moduleCount - 1; col > 0; col -= 2) {
      if (col === 6) col--;
      while (true) {
        for (var c = 0; c < 2; c++) {
          if (this.modules[row][col - c] === null) {
            var dark = false;
            if (byteIndex < data.length) {
              dark = (data[byteIndex] >>> bitIndex & 1) === 1;
            }
            var mask = QRUtil.getMask(maskPattern, row, col - c);
            if (mask) {
              dark = !dark;
            }
            this.modules[row][col - c] = dark;
            bitIndex--;
            if (bitIndex === -1) {
              byteIndex++;
              bitIndex = 7;
            }
          }
        }
        row += inc;
        if (row < 0 || this.moduleCount <= row) {
          row -= inc;
          inc = -inc;
          break;
        }
      }
    }
  }
};
QRCode.PAD0 = 236;
QRCode.PAD1 = 17;
QRCode.createData = function(typeNumber, errorCorrectLevel, dataList) {
  var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, errorCorrectLevel);
  var buffer = new QRBitBuffer();
  for (var i = 0; i < dataList.length; i++) {
    var data = dataList[i];
    buffer.put(data.mode, 4);
    buffer.put(data.getLength(), QRUtil.getLengthInBits(data.mode, typeNumber));
    data.write(buffer);
  }
  var totalDataCount = 0;
  for (var x = 0; x < rsBlocks.length; x++) {
    totalDataCount += rsBlocks[x].dataCount;
  }
  if (buffer.getLengthInBits() > totalDataCount * 8) {
    throw new Error("code length overflow. (" + buffer.getLengthInBits() + ">" + totalDataCount * 8 + ")");
  }
  if (buffer.getLengthInBits() + 4 <= totalDataCount * 8) {
    buffer.put(0, 4);
  }
  while (buffer.getLengthInBits() % 8 !== 0) {
    buffer.putBit(false);
  }
  while (true) {
    if (buffer.getLengthInBits() >= totalDataCount * 8) {
      break;
    }
    buffer.put(QRCode.PAD0, 8);
    if (buffer.getLengthInBits() >= totalDataCount * 8) {
      break;
    }
    buffer.put(QRCode.PAD1, 8);
  }
  return QRCode.createBytes(buffer, rsBlocks);
};
QRCode.createBytes = function(buffer, rsBlocks) {
  var offset = 0;
  var maxDcCount = 0;
  var maxEcCount = 0;
  var dcdata = new Array(rsBlocks.length);
  var ecdata = new Array(rsBlocks.length);
  for (var r = 0; r < rsBlocks.length; r++) {
    var dcCount = rsBlocks[r].dataCount;
    var ecCount = rsBlocks[r].totalCount - dcCount;
    maxDcCount = Math.max(maxDcCount, dcCount);
    maxEcCount = Math.max(maxEcCount, ecCount);
    dcdata[r] = new Array(dcCount);
    for (var i = 0; i < dcdata[r].length; i++) {
      dcdata[r][i] = 255 & buffer.buffer[i + offset];
    }
    offset += dcCount;
    var rsPoly = QRUtil.getErrorCorrectPolynomial(ecCount);
    var rawPoly = new QRPolynomial(dcdata[r], rsPoly.getLength() - 1);
    var modPoly = rawPoly.mod(rsPoly);
    ecdata[r] = new Array(rsPoly.getLength() - 1);
    for (var x = 0; x < ecdata[r].length; x++) {
      var modIndex = x + modPoly.getLength() - ecdata[r].length;
      ecdata[r][x] = modIndex >= 0 ? modPoly.get(modIndex) : 0;
    }
  }
  var totalCodeCount = 0;
  for (var y = 0; y < rsBlocks.length; y++) {
    totalCodeCount += rsBlocks[y].totalCount;
  }
  var data = new Array(totalCodeCount);
  var index = 0;
  for (var z = 0; z < maxDcCount; z++) {
    for (var s = 0; s < rsBlocks.length; s++) {
      if (z < dcdata[s].length) {
        data[index++] = dcdata[s][z];
      }
    }
  }
  for (var xx = 0; xx < maxEcCount; xx++) {
    for (var t = 0; t < rsBlocks.length; t++) {
      if (xx < ecdata[t].length) {
        data[index++] = ecdata[t][xx];
      }
    }
  }
  return data;
};

// web/panels.js
function qr(value) {
  const code = new QRCode(0, QRErrorCorrectLevel.M);
  code.addData(value);
  code.make();
  const n = code.getModuleCount();
  let path = "";
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++)
      if (code.isDark(i, j)) path += "M" + j + " " + i + "h1v1h-1Z";
  return `<svg class="qr" role="img" aria-label="QR-\u043A\u043E\u0434" viewBox="-4 -4 ${n + 8} ${n + 8}" shape-rendering="crispEdges"><rect x="-4" y="-4" width="${n + 8}" height="${n + 8}" fill="white"/><path d="${path}" fill="black"/></svg>`;
}
function share(title, key2, value) {
  const url = linkFor(key2, value);
  sheet(
    title,
    qr(url) + (navigator.share ? btn("shareLink", "\u041F\u043E\u0434\u0435\u043B\u0438\u0442\u044C\u0441\u044F", "send") : "") + `<p class="url">${h(url)}</p>` + btn("copyLink", "\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0441\u0441\u044B\u043B\u043A\u0443", "copy", "btn primary") + (key2 === "join" ? btn("copyCode", "\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043A\u043E\u0434", "hash") : "")
  );
  bind("shareLink", async () => {
    try {
      await navigator.share({ title, url });
    } catch (e) {
      if (e.name !== "AbortError") throw e;
    }
  });
  bind("copyLink", () => copy(url));
  bind("copyCode", () => copy(value));
}
function person(nick = "") {
  if (nick === state.me.nick) return editProfile();
  const known = nick && state.rooms.find((r) => r.nick === nick);
  if (known) {
    close();
    return state.open(known.id);
  }
  sheet(
    "\u041B\u0438\u0447\u043D\u044B\u0439 \u0447\u0430\u0442",
    `<form>${personInput}${submit("\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0447\u0430\u0442", "arrow-right")}</form>`
  );
  $("dialog [name=nick]").value = nick;
  if (!nick) $("dialog [name=nick]").focus();
  form(async (fields) => {
    const r = await api("direct", fields);
    close();
    await state.open(r.id);
  });
}
function profileCard(p) {
  const tint = /^#[0-9a-f]{6}$/i.test(p.tint) ? p.tint : "#f96235";
  const theme = p.rewardGalaxy ? "galaxyReward" : h(p.motif || "wave");
  return `<div class="identity richProfile" style="--paint:${tint};--cover-map:${tint === "#67bdff" ? "var(--sky-map)" : tint === "#9164fa" ? "var(--violet-map)" : tint === "#f96235" ? "var(--orange-map)" : "none"}">
    <div class="cover ${theme} ${p.cover ? "profileUserCover" : ""}">${p.cover ? p.coverKind === "video" ? `<video muted autoplay loop playsinline preload="metadata" data-photo="${h(p.cover)}" aria-label="\u041E\u0431\u043B\u043E\u0436\u043A\u0430 \u043F\u0440\u043E\u0444\u0438\u043B\u044F"></video>` : `<img alt="\u041E\u0431\u043B\u043E\u0436\u043A\u0430 \u043F\u0440\u043E\u0444\u0438\u043B\u044F" data-photo="${h(p.cover)}">` : ""}</div>${avatar(p, "huge")}
    <h3>${h(p.name)}</h3>
    <small class="profileNick ${p.rewardGreen ? "greenNick" : p.referrals >= 10 ? "goldNick" : ""}">@${h(p.nick)}${p.referrals >= 10 ? I("award", 16) : ""}${nameMarks(p)}</small>
    ${!p.person && p.id === state.me?.id && p.phone ? `<a class="profilePhone" href="tel:${h(p.phone)}">${h(formatPhoneNumber(p.phone))}</a>` : '<a class="sharedPhone profilePhone" hidden></a>'}
    ${p.presence ? `<small>${h(statusLine(p))}</small>` : ""}
    <div class="profileMarks">
      ${p.referrals ? inviteBadge(p.referrals) : ""}
      ${p.avatar && p.bio?.trim() ? `<span class="inviteBadge">${I("check", 15)} \u041F\u0440\u043E\u0444\u0438\u043B\u044C \u0437\u0430\u043F\u043E\u043B\u043D\u0435\u043D</span>` : ""}
    </div>
    ${p.mood ? `<span class="mood">${h(p.mood)}</span>` : ""}
    ${p.bio ? `<p>${h(p.bio)}</p>` : ""}
  </div>`;
}
function customization(u) {
  return `<label>\u0421\u0442\u0430\u0442\u0443\u0441<input name="mood" maxlength="48" placeholder="\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \u0441\u043B\u0443\u0448\u0430\u044E \u043C\u0443\u0437\u044B\u043A\u0443" value="${h(u.mood)}"></label>
 <div class="moods">${moodChoices.map(([icon, text]) => `<button type="button" title="${text}" aria-label="${text}" data-mood="${text}">${I(icon, 20)}</button>`).join("")}</div>
 <label>\u0426\u0432\u0435\u0442 \u043F\u0440\u043E\u0444\u0438\u043B\u044F</label><div class="paints">${["#67bdff", "#9164fa", "#f96235", "#f4ac20", "#1faa80", "#149add", "#6454da", "#ce4887", "#353543", "#087f8c", "#ce334d", "#a17021", "#3667c2"].map((t) => `<button type="button" aria-label="\u0426\u0432\u0435\u0442 ${t}" data-color="${t}" style="background:${t}"></button>`).join("")}<input type="color" name="tint" aria-label="\u0421\u0432\u043E\u0439 \u0446\u0432\u0435\u0442" value="${h(u.tint || "#f96235")}"></div>
 <div class="row"><label>\u041E\u0431\u043B\u043E\u0436\u043A\u0430<select name="motif">${Object.entries({
    frost: "\u041B\u0451\u0434",
    snowfall: "\u0421\u043D\u0435\u0433",
    orbit: "\u041E\u0440\u0431\u0438\u0442\u044B",
    postage: "\u041C\u0430\u0440\u043A\u0438",
    wave: "\u0412\u043E\u043B\u043D\u044B",
    stars: "\u0421\u043E\u0437\u0432\u0435\u0437\u0434\u0438\u0435",
    grid: "\u041A\u043B\u0435\u0442\u043A\u0430",
    flat: "\u041E\u0434\u043D\u043E\u0442\u043E\u043D\u043D\u0430\u044F",
    aurora: "\u0421\u0438\u044F\u043D\u0438\u0435",
    sunset: "\u0417\u0430\u043A\u0430\u0442",
    rings: "\u041A\u043E\u043B\u044C\u0446\u0430"
  }).map(
    ([v, label]) => `<option value="${v}" ${v === u.motif ? "selected" : ""}>${label}</option>`
  ).join("")}</select></label>
 <label>\u0410\u0432\u0430\u0442\u0430\u0440<select name="shape">${Object.entries({
    round: "\u041A\u0440\u0443\u0433",
    square: "\u041A\u0432\u0430\u0434\u0440\u0430\u0442",
    petal: "\u041B\u0435\u043F\u0435\u0441\u0442\u043E\u043A",
    squircle: "\u0421\u043A\u0440\u0443\u0433\u043B\u0451\u043D\u043D\u044B\u0439"
  }).map(
    ([v, label]) => `<option value="${v}" ${v === u.shape ? "selected" : ""}>${label}</option>`
  ).join("")}</select></label></div>`;
}
function editProfile() {
  const styles = { frost: ["\u041B\u0451\u0434", "#67bdff", "round"], snowfall: ["\u0421\u043D\u0435\u0433", "#3961a5", "squircle"], orbit: ["\u041E\u0440\u0431\u0438\u0442\u044B", "#8664bc", "petal"], postage: ["\u041C\u0430\u0440\u043A\u0438", "#bd714c", "square"] };
  const u = state.me;
  sheet(
    "\u041C\u043E\u0439 \u043F\u0440\u043E\u0444\u0438\u043B\u044C",
    `<div id="previewProfile">${profileCard(u)}</div>
 <div class="profileMediaTools">
   <div>${btn("uploadAvatar", "\u0424\u043E\u0442\u043E \u043F\u0440\u043E\u0444\u0438\u043B\u044F", "camera")}${circle("clearAvatar", "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0444\u043E\u0442\u043E", "trash-2")}</div>
   <div>${btn("uploadCover", "\u041E\u0431\u043B\u043E\u0436\u043A\u0430", "image")}${u.cover ? circle("clearCover", "\u0423\u0431\u0440\u0430\u0442\u044C \u043E\u0431\u043B\u043E\u0436\u043A\u0443", "trash-2") : ""}</div>
 </div>
 ${entry("profilePhone", "\u0422\u0435\u043B\u0435\u0444\u043E\u043D", "phone", u.phone ? u.phoneContacts ? "\u0412\u0438\u0434\u0435\u043D \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u0430\u043C SSAIT" : "\u0412\u0438\u0434\u0435\u043D \u0442\u043E\u043B\u044C\u043A\u043E \u0432\u0430\u043C" : "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u043D\u043E\u043C\u0435\u0440")}
 ${entry("profileWheel", "\u041A\u043E\u043B\u0435\u0441\u043E \u0444\u043E\u0440\u0442\u0443\u043D\u044B", "sparkles", "\u041A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044F \u0437\u043D\u0430\u0447\u043A\u043E\u0432 \u0438 \u044D\u0444\u0444\u0435\u043A\u0442\u043E\u0432")}
 <form id="personal">
 <div class="profileLooks" role="group" aria-label="\u0413\u043E\u0442\u043E\u0432\u043E\u0435 \u043E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u0435">${Object.entries(styles).map(([v, [title, color]]) => `<button type="button" data-look="${v}" aria-pressed="false"><span class="cover ${v}" style="--paint:${color}"></span>${title}</button>`).join("")}</div>
 ${u.cover ? "<small>\u0427\u0442\u043E\u0431\u044B \u0443\u0432\u0438\u0434\u0435\u0442\u044C \u0443\u0437\u043E\u0440 \u0432\u043C\u0435\u0441\u0442\u043E \u0441\u0432\u043E\u0435\u0439 \u043E\u0431\u043B\u043E\u0436\u043A\u0438, \u0443\u0431\u0435\u0440\u0438\u0442\u0435 \u0435\u0451 \u043A\u043D\u043E\u043F\u043A\u043E\u0439 \u0440\u044F\u0434\u043E\u043C \u0441 \xAB\u041E\u0431\u043B\u043E\u0436\u043A\u0430\xBB.</small>" : ""}
 ${customization(u)}<label>\u0418\u043C\u044F<input name="name" required maxlength="36" value="${h(u.name)}"></label><label>\u041D\u0438\u043A<input name="nick" required maxlength="24" autocapitalize="off" value="${h(u.nick)}"></label>
 <label>\u041E \u0441\u0435\u0431\u0435<textarea name="bio" rows="3" maxlength="160">${h(u.bio)}</textarea></label>
 <small>\u041D\u0438\u043A \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0435\u0442\u0441\u044F \u0434\u043B\u044F \u0432\u0445\u043E\u0434\u0430. \u0415\u0441\u043B\u0438 \u0438\u0437\u043C\u0435\u043D\u0438\u0442\u0435 \u0435\u0433\u043E, \u0441\u0442\u0430\u0440\u0430\u044F \u0441\u0441\u044B\u043B\u043A\u0430 \u043D\u0430 \u043F\u0440\u043E\u0444\u0438\u043B\u044C \u043F\u0435\u0440\u0435\u0441\u0442\u0430\u043D\u0435\u0442 \u0440\u0430\u0431\u043E\u0442\u0430\u0442\u044C.</small>
 ${submit("\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C")}</form>${btn("shareProfile", "\u0421\u0441\u044B\u043B\u043A\u0430 \u0438 QR-\u043A\u043E\u0434", "qr-code")}`
  );
  bind("shareProfile", () => share("\u041C\u043E\u0439 \u043F\u0440\u043E\u0444\u0438\u043B\u044C", "u", u.nick));
  bind("profileWheel", () => rewardWheel(editProfile));
  bind("profilePhone", phoneContacts);
  bind("uploadCover", async () => {
    const file = await choose("image/*,video/*");
    if (!file) return;
    const kind = mediaKind(file);
    if (!["photo", "video"].includes(kind)) throw problem("\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0444\u043E\u0442\u043E \u0438\u043B\u0438 \u0432\u0438\u0434\u0435\u043E");
    const prepared = kind === "photo" ? await photoFile(file, false, 1400) : file;
    await api("profileCover", { kind }, prepared);
    await state.sync();
    editProfile();
  });
  bind("clearCover", async () => {
    await api("profileCover", { remove: true });
    await state.sync();
    editProfile();
  });
  const personal = $("#personal");
  $("#clearAvatar").hidden = !u.avatar;
  const refresh = () => {
    const fields = Object.fromEntries(new FormData(personal));
    $("#previewProfile").innerHTML = profileCard({ ...state.me, ...fields });
    for (const el of $$("[data-look]", personal)) el.setAttribute("aria-pressed", String(fields.motif === el.dataset.look));
    for (const b of $$("[data-color]", personal))
      b.classList.toggle("picked", fields.tint === b.dataset.color);
  };
  personal.oninput = refresh;
  for (const el of $$("[data-look]", personal)) el.onclick = () => {
    const [_, color, shape] = styles[el.dataset.look];
    personal.elements.motif.value = el.dataset.look;
    personal.elements.tint.value = color;
    personal.elements.shape.value = shape;
    refresh();
    $("#previewProfile").scrollIntoView({ block: "nearest" });
  };
  for (const b of $$("[data-color]", personal))
    b.onclick = () => {
      personal.elements.tint.value = b.dataset.color;
      refresh();
    };
  for (const b of $$("[data-mood]", personal))
    b.onclick = () => {
      const el = personal.elements.mood;
      el.value = b.dataset.mood;
      el.focus();
      el.select();
      refresh();
    };
  refresh();
  bind("uploadAvatar", async () => {
    const file = await choose("image/*");
    if (!file) return;
    await api("avatar", {}, await photoFile(file, true));
    $("#clearAvatar").hidden = false;
    await state.sync();
    if (personal.isConnected) refresh();
  });
  bind("clearAvatar", async () => {
    await api("avatar", { remove: true });
    $("#clearAvatar").hidden = true;
    await state.sync();
    if (personal.isConnected) refresh();
  });
  form(async (fields) => {
    await api("profile", fields);
    close();
    await state.sync();
    toast("\u041F\u0440\u043E\u0444\u0438\u043B\u044C \u043E\u0431\u043D\u043E\u0432\u043B\u0451\u043D");
  });
}
function renderAndroidNotifications() {
  const line = $("#androidNotificationState");
  if (!line) return;
  const enabled = window.ssaitMessageNotifications;
  const fast = $("#fastNotices");
  if (fast) {
    fast.textContent = window.ssaitFastNotices ? "\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0431\u044B\u0441\u0442\u0440\u0443\u044E \u0434\u043E\u0441\u0442\u0430\u0432\u043A\u0443" : "\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0431\u044B\u0441\u0442\u0440\u0443\u044E \u0434\u043E\u0441\u0442\u0430\u0432\u043A\u0443";
    fast.setAttribute("aria-pressed", String(!!window.ssaitFastNotices));
  }
  line.innerHTML = I(enabled === false ? "bell-off" : "bell", 22) + "<span>" + (enabled === true ? "\u0423\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u044B \u0432 Android" : enabled === false ? "\u0423\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F \u043E\u0442\u043A\u043B\u044E\u0447\u0435\u043D\u044B \u0432 Android" : "\u0423\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F \u043D\u0430 \u044D\u0442\u043E\u043C \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435") + "</span>";
}
window.addEventListener("ssait-notifications", renderAndroidNotifications);
var inviteLevels = [1, 5, 10, 50, 100];
function inviteBadge(count) {
  const best = inviteLevels.filter((level) => level <= count).at(-1);
  return best ? `<span class="inviteBadge" title="${best} \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u0439 \u043F\u043E \u0441\u0441\u044B\u043B\u043A\u0435">${I("award", 15)} ${best}</span>` : "";
}
async function adminInbox() {
  sheet("\u041F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u0438\u044F", '<div id="adminSuggestions" class="stack"></div>');
  const list = $("#adminSuggestions");
  let before;
  async function load() {
    const { suggestions } = await api("adminSuggestions", { before });
    if (!list.isConnected) return;
    if (!before && !suggestions.length) list.textContent = "\u041F\u043E\u043A\u0430 \u043D\u0435\u0442 \u043F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u0438\u0439.";
    list.insertAdjacentHTML("beforeend", suggestions.map((item) => `
      <article class="suggestion">
        <small>${item.nick ? "@" + h(item.nick) : "\u0423\u0434\u0430\u043B\u0451\u043D\u043D\u044B\u0439 \u0430\u043A\u043A\u0430\u0443\u043D\u0442"} \xB7 ${brief(item.created)}</small>
        <p>${h(item.body)}</p>
        ${btn("reviewSuggestion" + item.id, item.reviewed ? "\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u0432 \u043D\u043E\u0432\u044B\u0435" : "\u041E\u0442\u043C\u0435\u0442\u0438\u0442\u044C \u0440\u0430\u0441\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u043D\u044B\u043C", "check")}
      </article>`).join(""));
    for (const item of suggestions) {
      bind("reviewSuggestion" + item.id, async () => {
        await api("adminReview", { id: item.id, value: !item.reviewed });
        if (!list.isConnected) return;
        item.reviewed = !item.reviewed;
        const button = $("#reviewSuggestion" + item.id);
        const label = item.reviewed ? "\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u0432 \u043D\u043E\u0432\u044B\u0435" : "\u041E\u0442\u043C\u0435\u0442\u0438\u0442\u044C \u0440\u0430\u0441\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u043D\u044B\u043C";
        button.innerHTML = I("check") + h(label);
        button.title = label;
        button.setAttribute("aria-label", label);
      });
    }
    if (suggestions.length === 30) {
      before = suggestions.at(-1).id;
      list.insertAdjacentHTML("beforeend", btn("moreSuggestions", "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0435\u0449\u0451"));
      bind("moreSuggestions", async () => {
        $("#moreSuggestions").remove();
        await load();
      });
    }
  }
  await load();
}
function editStaffBadge(profile, back) {
  const options = [["", ["circle-slash", "\u0411\u0435\u0437 \u0437\u043D\u0430\u0447\u043A\u0430"]], ...Object.entries(staffBadges)];
  sheet("\u0417\u043D\u0430\u0447\u043E\u043A \u0434\u043B\u044F @" + profile.nick, `
    <form><fieldset class="staffPicker"><legend>\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0437\u043D\u0430\u0447\u043E\u043A</legend>
      ${options.map(
    ([key2, [icon, label]]) => `<label><input type="radio" name="badge" value="${key2}" ${key2 === profile.staffBadge ? "checked" : ""} required>
          <span aria-hidden="true">${I(icon, 22)}</span><b>${h(label)}</b>
        </label>`
  ).join("")}
    </fieldset>${submit("\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0437\u043D\u0430\u0447\u043E\u043A")}</form>${btn("backAdmin", "\u041D\u0430\u0437\u0430\u0434")}`);
  bind("backAdmin", back);
  form(async ({ badge }) => {
    await api("adminBadge", { person: profile.id, nick: profile.nick, badge });
    await state.sync();
    toast(badge ? "\u0417\u043D\u0430\u0447\u043E\u043A \u0432\u044B\u0434\u0430\u043D" : "\u0417\u043D\u0430\u0447\u043E\u043A \u0441\u043D\u044F\u0442");
    await back();
  });
}
function editVerification(profile) {
  const values = [["", "\u0411\u0435\u0437 \u0433\u0430\u043B\u043E\u0447\u043A\u0438"], ["blue", "\u0421\u0438\u043D\u044F\u044F \u0433\u0430\u043B\u043E\u0447\u043A\u0430"], ["gold", "\u0417\u043E\u043B\u043E\u0442\u0430\u044F \u0433\u0430\u043B\u043E\u0447\u043A\u0430"]];
  sheet("\u0413\u0430\u043B\u043E\u0447\u043A\u0430 \u0434\u043B\u044F @" + profile.nick, `
    <form><fieldset class="verificationPicker"><legend>\u0413\u0430\u043B\u043E\u0447\u043A\u0430 \u043F\u0440\u043E\u0444\u0438\u043B\u044F</legend>
     ${values.map(([value, label]) => `<label class="grant">
       <input type="radio" name="verification" value="${value}" ${(profile.verification || "") === value ? "checked" : ""}>
       ${checkmark(value)}${label}</label>`).join("")}
    </fieldset>${submit("\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C")}</form>`);
  form(async ({ verification }) => {
    await api("adminVerification", { person: profile.id, nick: profile.nick, verification });
    toast("\u0413\u0430\u043B\u043E\u0447\u043A\u0430 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0430");
    await adminPanel(profile.nick);
  });
}
function editStaffRights(profile) {
  const flags = [
    ["overview", "\u0421\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430 \u0438 \u043F\u043E\u0438\u0441\u043A \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u043E\u0432", "\u0412\u043A\u043B\u044E\u0447\u0430\u044F \u0441\u043F\u0438\u0441\u043E\u043A \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0445 \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u0439"],
    ["suggestions", "\u041F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u0438\u044F", "\u041F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 \u0438 \u043E\u0442\u043C\u0435\u0442\u043A\u0430 \xAB\u0420\u0430\u0441\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u043E\xBB"],
    ["badges", "\u0417\u043D\u0430\u0447\u043A\u0438", "\u041F\u043E\u0438\u0441\u043A \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u043E\u0432, \u0432\u044B\u0434\u0430\u0447\u0430 \u0438 \u0441\u043D\u044F\u0442\u0438\u0435 \u0437\u043D\u0430\u0447\u043A\u043E\u0432"],
    ["announcements", "\u041E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u044F", "\u041F\u0443\u0431\u043B\u0438\u043A\u0430\u0446\u0438\u044F \u0434\u043B\u044F \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0435\u0439 \u043C\u0435\u0441\u0441\u0435\u043D\u0434\u0436\u0435\u0440\u0430"]
  ];
  const back = () => adminPanel(profile.nick);
  const current = profile.siteAdmin ? profile.siteRights : adminRights.overview;
  sheet("\u0414\u043E\u0441\u0442\u0443\u043F \u0434\u043B\u044F @" + profile.nick, `
    <form>${flags.map(
    ([key2, title, detail]) => `<label class="grant"><input type="checkbox" name="${key2}" ${current & adminRights[key2] ? "checked" : ""}>${column(title, detail)}</label>`
  ).join("")}
    ${submit(profile.siteAdmin ? "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043F\u0440\u0430\u0432\u0430" : "\u0412\u044B\u0434\u0430\u0442\u044C \u0434\u043E\u0441\u0442\u0443\u043F")}</form>
    ${profile.siteAdmin ? btn("removeStaff", "\u041E\u0442\u043E\u0437\u0432\u0430\u0442\u044C \u0434\u043E\u0441\u0442\u0443\u043F", "shield-off", "btn danger") : ""}
    ${btn("backAdmin", "\u041D\u0430\u0437\u0430\u0434")}`);
  bind("backAdmin", back);
  const target = { person: profile.id, nick: profile.nick };
  form(async (fields) => {
    const rights = flags.reduce((mask, [key2]) => fields[key2] ? mask | adminRights[key2] : mask, 0);
    if (!rights) throw problem("\u041E\u0442\u043C\u0435\u0442\u044C\u0442\u0435 \u0445\u043E\u0442\u044F \u0431\u044B \u043E\u0434\u043D\u043E \u043F\u0440\u0430\u0432\u043E.");
    await api("adminRole", { ...target, value: true, rights });
    toast("\u041F\u0440\u0430\u0432\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u044B");
    await back();
  });
  bind("removeStaff", () => confirmBox(
    "\u041E\u0442\u043E\u0437\u0432\u0430\u0442\u044C \u0434\u043E\u0441\u0442\u0443\u043F?",
    "@" + profile.nick + " \u043F\u043E\u0442\u0435\u0440\u044F\u0435\u0442 \u0434\u043E\u0441\u0442\u0443\u043F \u043A \u0430\u0434\u043C\u0438\u043D-\u043F\u0430\u043D\u0435\u043B\u0438.",
    "\u041E\u0442\u043E\u0437\u0432\u0430\u0442\u044C",
    async () => {
      await api("adminRole", { ...target, value: false });
      toast("\u0414\u043E\u0441\u0442\u0443\u043F \u043E\u0442\u043E\u0437\u0432\u0430\u043D");
      await back();
    }
  ));
}
async function deletionLog() {
  sheet("\u0416\u0443\u0440\u043D\u0430\u043B \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u0439", '<p class="muted">\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0435 30 \u0434\u043D\u0435\u0439. \u0422\u0435\u043A\u0441\u0442 \u0432\u0438\u0434\u0435\u043D \u0434\u043B\u044F \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0439, \u0443\u0434\u0430\u043B\u0451\u043D\u043D\u044B\u0445 \u043C\u043E\u0434\u0435\u0440\u0430\u0442\u043E\u0440\u043E\u043C \u0432 \u0433\u0440\u0443\u043F\u043F\u0435 \u0438\u043B\u0438 \u043A\u0430\u043D\u0430\u043B\u0435.</p><div id="deletionLog" class="stack"></div>');
  const list = $("#deletionLog");
  let before;
  async function load() {
    const { events } = await api("adminDeletions", { before });
    if (!list.isConnected) return;
    if (!before && !events.length) list.textContent = "\u041F\u043E\u043A\u0430 \u043D\u0435\u0442 \u0437\u0430\u043F\u0438\u0441\u0435\u0439.";
    const types = { direct: "\u041B\u0438\u0447\u043D\u044B\u0439 \u0447\u0430\u0442", group: "\u0413\u0440\u0443\u043F\u043F\u0430", channel: "\u041A\u0430\u043D\u0430\u043B", saved: "\u0418\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435" };
    list.insertAdjacentHTML("beforeend", events.map((item) => `<article class="suggestion"><small>${types[item.kind] || "\u0427\u0430\u0442"} \xB7 ${brief(item.deleted)} ${clock(item.deleted)}</small>
        ${item.title ? `<b>${h(item.title)}</b>` : ""}
        ${item.excerpt ? `<p>${h(item.excerpt)}</p>` : ""}</article>`).join(""));
    if (events.length === 30) {
      before = events.at(-1).id;
      list.insertAdjacentHTML("beforeend", btn("moreDeletions", "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0435\u0449\u0451"));
      bind("moreDeletions", async () => {
        const button = $("#moreDeletions");
        button.id = "loadingDeletions";
        button.disabled = true;
        try {
          await load();
          button.remove();
        } catch (e) {
          button.id = "moreDeletions";
          throw e;
        } finally {
          button.disabled = false;
        }
      });
    }
  }
  await load();
}
async function adminPanel(selected2 = "") {
  if (typeof selected2 !== "string") selected2 = "";
  sheet("\u0410\u0434\u043C\u0438\u043D-\u043F\u0430\u043D\u0435\u043B\u044C", '<p id="adminLoading" role="status">\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043C \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0443\u2026</p>');
  const loading = $("#adminLoading");
  const stats = await api("adminOverview");
  if (!loading.isConnected) return;
  const rights = stats.rights ?? state.me.siteRights ?? 7;
  const overview = rights & adminRights.overview;
  const badges = rights & adminRights.badges;
  const counts = [
    ["\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0438", stats.users],
    ["\u0421\u0435\u0439\u0447\u0430\u0441 \u0432 \u0441\u0435\u0442\u0438", stats.online ?? 0],
    ["\u041D\u043E\u0432\u044B\u0435 \u0437\u0430 24 \u0447\u0430\u0441\u0430", stats.today ?? 0],
    ["\u041D\u043E\u0432\u044B\u0435 \u0437\u0430 7 \u0434\u043D\u0435\u0439", stats.week ?? 0],
    ["\u0413\u0440\u0443\u043F\u043F\u044B", stats.groups],
    ["\u041A\u0430\u043D\u0430\u043B\u044B", stats.channels],
    ["\u0410\u043A\u0442\u0438\u0432\u043D\u044B\u0435 \u0437\u0432\u043E\u043D\u043A\u0438", stats.calls],
    ["\u0410\u043A\u0442\u0438\u0432\u043D\u044B\u0435 \u0441\u0435\u0430\u043D\u0441\u044B", stats.sessions ?? 0],
    ["\u041F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u0438\u0439 \u0436\u0434\u0443\u0442 \u043E\u0442\u0432\u0435\u0442\u0430", stats.pending ?? 0],
    ["\u0424\u0430\u0439\u043B\u044B \xB7 \u041C\u0411", Math.round((stats.storage || 0) / 1048576)]
  ];
  const conversations = state.rooms.filter((r) => r.kind === "direct" && !r.blocked);
  sheet("\u0410\u0434\u043C\u0438\u043D-\u043F\u0430\u043D\u0435\u043B\u044C", `
    <div class="adminHero"><div><small>SSAIT</small><h2>\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435</h2><p class="muted">\u041E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u043E \xB7 ${clock(Date.now())}</p></div>${circle("adminRefresh", "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C", "refresh-cw")}</div>
    ${overview ? entry("adminDirectory", "\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0438", "users-round", "\u041F\u043E\u0438\u0441\u043A, \u0444\u0438\u043B\u044C\u0442\u0440\u044B \u0438 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0438 \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u043E\u0432") : ""}
    ${state.me.siteOwner ? entry("adminAudit", "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440\u043E\u0432", "history", "\u041F\u0440\u0430\u0432\u0430, \u0437\u043D\u0430\u0447\u043A\u0438, \u0441\u0431\u0440\u043E\u0441\u044B \u0438 \u0437\u0430\u043C\u0435\u0442\u043A\u0438") : ""}
    ${overview ? `<dl class="adminStats">${counts.map(
    ([label, count]) => `<div><dt>${label}</dt><dd>${Number(count).toLocaleString("ru-RU")}</dd></div>`
  ).join("")}</dl>` : ""}
    ${rights & adminRights.suggestions ? entry("adminInbox", "\u041F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u0438\u044F", "message-circle", "\u0418\u0434\u0435\u0438 \u0438 \u0437\u0430\u043C\u0435\u0447\u0430\u043D\u0438\u044F \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0435\u0439") : ""}
    ${rights & adminRights.announcements ? entry("adminAnnouncement", "\u041E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435", "megaphone", "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435, \u0444\u043E\u0442\u043E \u0438 \u043E\u043F\u0438\u0441\u0430\u043D\u0438\u0435") : ""}
    ${state.me.siteOwner ? entry("pendingStickers", "\u041D\u0430\u0431\u043E\u0440\u044B \u043D\u0430 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0435", "sticker") : ""}
    ${state.me.siteOwner ? entry("adminSupport", "\u041A\u043E\u043C\u0430\u043D\u0434\u0430 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0438", "headphones", "\u0414\u043E \u0442\u0440\u0451\u0445 \u0441\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A\u043E\u0432") : ""}
    ${state.me.siteOwner ? entry("deletionLog", "\u0416\u0443\u0440\u043D\u0430\u043B \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u0439", "trash-2") : ""}
    ${state.me.siteOwner ? entry("grantAdmin", "\u0412\u044B\u0434\u0430\u0442\u044C \u0434\u043E\u0441\u0442\u0443\u043F \u043A \u043F\u0430\u043D\u0435\u043B\u0438", "user-plus", "\u041D\u0430\u0439\u0442\u0438 \u0430\u043A\u043A\u0430\u0443\u043D\u0442 \u0438 \u0432\u044B\u0431\u0440\u0430\u0442\u044C \u043F\u0440\u0430\u0432\u0430") : ""}
    ${overview ? `<h3>\u0410\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440\u044B</h3>
    <div class="menu">${(stats.admins || []).map(
    (p, i) => entry("adminMember" + i, p.name, "shield-check", "@" + p.nick + (p.siteOwner ? " \xB7 \u0412\u043B\u0430\u0434\u0435\u043B\u0435\u0446" : " \xB7 \u0410\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440"))
  ).join("")}</div>` : ""}
    ${overview || badges ? `<form id="adminSearch">${personInput}${submit("\u041D\u0430\u0439\u0442\u0438 \u0430\u043A\u043A\u0430\u0443\u043D\u0442", "search")}</form>
    <div id="adminResult" aria-live="polite"></div>` : ""}
    ${overview ? `<h3>\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0435 \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u0438</h3>
    <div class="menu">${(stats.recent || []).map(
    (p, i) => entry("adminRecent" + i, p.name, "user-round", "@" + p.nick + " \xB7 " + new Date(p.created).toLocaleString("ru-RU"))
  ).join("") || '<p class="muted">\u041F\u043E\u043A\u0430 \u043D\u0435\u0442 \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u0439.</p>'}</div>
    ` : ""}
    <h3>\u041B\u0438\u0447\u043D\u044B\u0435 \u0447\u0430\u0442\u044B \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u0430</h3>
    <div class="menu">${conversations.slice(0, 20).map(
    (r) => entry("adminChat" + r.id, r.name, "message-circle", "@" + r.nick)
  ).join("") || '<p class="muted">\u041F\u043E\u043A\u0430 \u043D\u0435\u0442 \u043B\u0438\u0447\u043D\u044B\u0445 \u0447\u0430\u0442\u043E\u0432.</p>'}</div>`);
  modal.classList.add("adminConsole");
  const result = $("#adminResult");
  bind("adminRefresh", () => adminPanel(selected2));
  bind("adminDirectory", () => adminDirectory((nick) => adminPanel(nick), () => adminPanel()));
  bind("adminAudit", () => adminAudit(() => adminPanel()));
  bind("adminInbox", adminInbox);
  bind("adminAnnouncement", () => editAnnouncement(adminPanel));
  bind("pendingStickers", () => searchPacks("", true));
  bind("adminSupport", () => editSupport(adminPanel));
  bind("deletionLog", deletionLog);
  bind("grantAdmin", () => {
    const field = $("#adminSearch [name=nick]");
    field.scrollIntoView({ block: "center" });
    field.focus();
  });
  async function lookup(nick) {
    result.replaceChildren();
    const { profile } = await api("adminLookup", { nick });
    if (!result.isConnected) return;
    if (!profile) {
      result.textContent = "\u0410\u043A\u043A\u0430\u0443\u043D\u0442 \u0441 \u0442\u0430\u043A\u0438\u043C \u043D\u0438\u043A\u043E\u043C \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D.";
      return;
    }
    const created = new Date(profile.created).toLocaleDateString("ru-RU");
    result.innerHTML = `<div class="adminAccount">${column(profile.name, "@" + profile.nick, nameMarks(profile))}
      ${profile.created ? "<small>\u0414\u0430\u0442\u0430 \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u0438 \xB7 " + h(created) + "</small>" : ""}
      ${profile.siteOwner ? "<small>\u0412\u043B\u0430\u0434\u0435\u043B\u0435\u0446</small>" : profile.siteAdmin ? "<small>\u0410\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440</small>" : ""}
      ${state.me.siteOwner ? btn("adminAccountDetails", "\u041A\u0430\u0440\u0442\u043E\u0447\u043A\u0430, \u0441\u0435\u0430\u043D\u0441\u044B \u0438 \u0437\u0430\u043C\u0435\u0442\u043A\u0438", "contact-round") : ""}
      ${state.me.siteOwner ? btn("adminResetPassword", "\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u043F\u0430\u0440\u043E\u043B\u044C", "key-round") : ""}
      ${state.me.siteOwner ? btn("staffVerification", "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u0433\u0430\u043B\u043E\u0447\u043A\u0443", "check") : ""}
      ${btn("staffPassport", "\u0421\u0442\u0430\u0442\u0443\u0441 SSAIT ID", "shield-check")}
      ${badges ? btn("staffBadge", "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u0437\u043D\u0430\u0447\u043E\u043A", "star") : ""}
      ${state.me.siteOwner && !profile.siteOwner ? btn("staffRole", profile.siteAdmin ? "\u041D\u0430\u0441\u0442\u0440\u043E\u0438\u0442\u044C \u043F\u0440\u0430\u0432\u0430" : "\u0414\u0430\u0442\u044C \u0434\u043E\u0441\u0442\u0443\u043F \u043A \u0430\u0434\u043C\u0438\u043D-\u043F\u0430\u043D\u0435\u043B\u0438", "shield-check") : ""}
      ${profile.nick === state.me.nick ? "" : btn("adminWrite", "\u041D\u0430\u043F\u0438\u0441\u0430\u0442\u044C", "message-circle")}</div>`;
    bind("adminAccountDetails", () => adminAccountDetails(profile, () => adminPanel(profile.nick)));
    bind("adminWrite", () => person(profile.nick));
    bind("staffPassport", async () => {
      const current = await api("passport", { nick: profile.nick });
      const statuses = [["", "\u0411\u0435\u0437 \u0441\u0442\u0430\u0442\u0443\u0441\u0430"], ["new", "\u041D\u043E\u0432\u0438\u0447\u043E\u043A"], ["active", "\u0410\u043A\u0442\u0438\u0432\u043D\u044B\u0439 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C"], ["veteran", "\u0412\u0435\u0442\u0435\u0440\u0430\u043D"], ["legend", "\u041B\u0435\u0433\u0435\u043D\u0434\u0430 SSAIT"]];
      sheet("\u0421\u0442\u0430\u0442\u0443\u0441 SSAIT ID", `<form><label>@${h(profile.nick)}<select name="status">${statuses.map(([id, label]) => `<option value="${id}" ${(current.status || "") === id ? "selected" : ""}>${label}</option>`).join("")}</select></label>${submit("\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C")}</form>`);
      form(async (fields) => {
        await api("passportStatus", { nick: profile.nick, status: fields.status || null });
        toast("\u0421\u0442\u0430\u0442\u0443\u0441 \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D");
        await adminPanel(profile.nick);
      });
    });
    bind("staffBadge", () => editStaffBadge(profile, () => adminPanel(profile.nick)));
    bind("staffRole", () => editStaffRights(profile));
    bind("staffVerification", () => editVerification(profile));
    bind("adminResetPassword", () => {
      sheet("\u041D\u043E\u0432\u044B\u0439 \u043F\u0430\u0440\u043E\u043B\u044C \u0434\u043B\u044F @" + profile.nick, `<form id="resetAccountPassword">
        <p>\u0412\u0441\u0435 \u0442\u0435\u043A\u0443\u0449\u0438\u0435 \u0441\u0435\u0430\u043D\u0441\u044B \u044D\u0442\u043E\u0433\u043E \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u0430 \u0431\u0443\u0434\u0443\u0442 \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u044B. \u0414\u0432\u0443\u0445\u044D\u0442\u0430\u043F\u043D\u0430\u044F \u0437\u0430\u0449\u0438\u0442\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u0441\u044F.</p>
        <label>\u041D\u043E\u0432\u044B\u0439 \u043F\u0430\u0440\u043E\u043B\u044C<input name="newPassword" type="password" autocomplete="new-password" minlength="10" maxlength="128" required></label>
        <label>\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u0430\u0440\u043E\u043B\u044C<input name="repeat" type="password" autocomplete="new-password" minlength="10" maxlength="128" required></label>
        ${submit("\u0421\u043C\u0435\u043D\u0438\u0442\u044C \u043F\u0430\u0440\u043E\u043B\u044C")}</form>`);
      form(async (fields) => {
        if (fields.newPassword !== fields.repeat) throw problem("\u041F\u0430\u0440\u043E\u043B\u0438 \u043D\u0435 \u0441\u043E\u0432\u043F\u0430\u0434\u0430\u044E\u0442");
        await api("adminResetPassword", { person: profile.id, nick: profile.nick, newPassword: fields.newPassword });
        close();
        toast("\u041F\u0430\u0440\u043E\u043B\u044C \u0438\u0437\u043C\u0435\u043D\u0451\u043D. \u0421\u0435\u0430\u043D\u0441\u044B \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u0430 \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u044B.");
      }, "#resetAccountPassword");
    });
  }
  if (result) {
    form(({ nick }) => lookup(nick), "#adminSearch");
    if (selected2) {
      $("#adminSearch [name=nick]").value = selected2;
      await lookup(selected2);
      if (result.isConnected) result.scrollIntoView({ block: "nearest" });
    }
  }
  for (const [i, p] of (stats.admins || []).entries()) bind("adminMember" + i, async () => {
    await lookup(p.nick);
    if (result.isConnected) result.scrollIntoView({ block: "nearest" });
  });
  for (const [i, p] of (stats.recent || []).entries()) bind("adminRecent" + i, () => lookup(p.nick));
  for (const r of conversations.slice(0, 20))
    bind("adminChat" + r.id, () => state.open(r.id));
}

// web/admin-entry.js
async function openPanel() {
  try {
    const session = await api("sync");
    if (!session.user) {
      login();
      return;
    }
    if (!session.user.siteAdmin) {
      root.textContent = "\u0414\u043E\u0441\u0442\u0443\u043F \u043A \u043F\u0430\u043D\u0435\u043B\u0438 \u0435\u0441\u0442\u044C \u0442\u043E\u043B\u044C\u043A\u043E \u0443 \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440\u043E\u0432 SSAIT.";
      return;
    }
    state.me = session.user;
    state.rooms = session.rooms || [];
    root.innerHTML = "<header><strong>SSAIT \xB7 \u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435</strong></header>";
    await adminPanel();
  } catch (error) {
    root.textContent = errorText(error);
  }
}
state.sync = openPanel;
openPanel();
