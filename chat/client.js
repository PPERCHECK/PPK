var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key2, value) => key2 in obj ? __defProp(obj, key2, { enumerable: true, configurable: true, writable: true, value }) : obj[key2] = value;
var __publicField = (obj, key2, value) => __defNormalProp(obj, typeof key2 !== "symbol" ? key2 + "" : key2, value);

// shared/rewards.js
var wheelRewards = Object.freeze([
  { key: "bear", icon: "\u{1F43B}", label: "\u041C\u0438\u0448\u043A\u0430", type: "badge", color: "#f7bc9a", chance: 16 },
  { key: "star", icon: "\u2B50", label: "\u0417\u0432\u0435\u0437\u0434\u0430", type: "badge", color: "#ffe29b", chance: 16 },
  { key: "green", icon: "\u2726", label: "\u0417\u0435\u043B\u0451\u043D\u044B\u0439 \u043D\u0438\u043A", type: "color", color: "#a9e3b2", chance: 12 },
  { key: "bouquet", icon: "\u{1F490}", label: "\u0411\u0443\u043A\u0435\u0442", type: "badge", color: "#f1b6d5", chance: 12 },
  { key: "rocket", icon: "\u{1F680}", label: "\u0420\u0430\u043A\u0435\u0442\u0430", type: "badge", color: "#abd8ff", chance: 10 },
  { key: "fox", icon: "\u{1F98A}", label: "\u041B\u0438\u0441", type: "badge", color: "#f8d2a3", chance: 10 },
  { key: "lightning", icon: "\u26A1", label: "\u041C\u043E\u043B\u043D\u0438\u044F", type: "badge", color: "#f8eab9", chance: 9 },
  { key: "moon", icon: "\u{1F319}", label: "\u041B\u0443\u043D\u0430", type: "badge", color: "#d6d3ff", chance: 8 },
  { key: "frog", icon: "\u{1F438}", label: "\u041B\u044F\u0433\u0443\u0448\u043A\u0430", type: "badge", color: "#d1e89b", chance: 5 },
  { key: "galaxy", icon: "\u{1F30C}", label: "\u0413\u0430\u043B\u0430\u043A\u0442\u0438\u043A\u0430", type: "cover", color: "#c5b6eb", chance: 2 }
]);
var wheelDailyLimit = 3;
var wheelReward = (key2) => wheelRewards.find((reward) => reward.key === key2);

// shared/staff.js
var adminRights = Object.freeze({ overview: 1, suggestions: 2, badges: 4, announcements: 8 });
var allAdminRights = Object.values(adminRights).reduce((mask, right) => mask | right, 0);
var staffBadges = Object.freeze({
  helper: ["\u2726", "\u041F\u043E\u043C\u043E\u0449\u043D\u0438\u043A"],
  creator: ["\u270D", "\u0410\u0432\u0442\u043E\u0440"],
  tester: ["\u2699", "\u0422\u0435\u0441\u0442\u0438\u0440\u043E\u0432\u0449\u0438\u043A"],
  community: ["\u2665", "\u0423\u0447\u0430\u0441\u0442\u043D\u0438\u043A \u0441\u043E\u043E\u0431\u0449\u0435\u0441\u0442\u0432\u0430"],
  pioneer: ["\u{1F680}", "\u041F\u0435\u0440\u0432\u043E\u043F\u0440\u043E\u0445\u043E\u0434\u0435\u0446"],
  developer: ["\u{1F4BB}", "\u0420\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u0447\u0438\u043A"],
  designer: ["\u{1F3A8}", "\u0414\u0438\u0437\u0430\u0439\u043D\u0435\u0440"],
  builder: ["\u{1F9E9}", "\u0421\u043E\u0437\u0434\u0430\u0442\u0435\u043B\u044C \u043F\u0440\u043E\u0435\u043A\u0442\u043E\u0432"],
  moderator: ["\u{1F6E1}", "\u041C\u043E\u0434\u0435\u0440\u0430\u0442\u043E\u0440 \u0441\u043E\u043E\u0431\u0449\u0435\u0441\u0442\u0432\u0430"],
  curator: ["\u{1F9ED}", "\u041A\u0443\u0440\u0430\u0442\u043E\u0440"],
  event: ["\u{1F389}", "\u041E\u0440\u0433\u0430\u043D\u0438\u0437\u0430\u0442\u043E\u0440"],
  games: ["\u{1F3AE}", "\u0418\u0433\u0440\u043E\u043A"],
  music: ["\u{1F3A7}", "\u041C\u0435\u043B\u043E\u043C\u0430\u043D"],
  idea: ["\u{1F4A1}", "\u0410\u0432\u0442\u043E\u0440 \u0438\u0434\u0435\u0438"],
  meticulous: ["\u{1F50D}", "\u041D\u0430\u0448\u0451\u043B \u0431\u0430\u0433"],
  contributor: ["\u{1F48E}", "\u0412\u043A\u043B\u0430\u0434 \u0432 ssait"],
  veteran: ["\u{1F3C5}", "\u0412\u0435\u0442\u0435\u0440\u0430\u043D"],
  star: ["\u2B50", "\u0417\u0432\u0435\u0437\u0434\u0430"],
  lightning: ["\u26A1", "\u041C\u043E\u043B\u043D\u0438\u044F"],
  comet: ["\u2604", "\u041A\u043E\u043C\u0435\u0442\u0430"],
  moon: ["\u{1F319}", "\u041B\u0443\u043D\u0430"],
  flame: ["\u{1F525}", "\u041E\u0433\u043E\u043D\u0451\u043A"],
  clover: ["\u{1F340}", "\u041A\u043B\u0435\u0432\u0435\u0440"],
  pixel: ["\u{1F47E}", "\u041F\u0438\u043A\u0441\u0435\u043B\u044C"],
  lucky: ["\u{1F3B2}", "\u0423\u0434\u0430\u0447\u0430"],
  sleepy: ["\u{1F4A4}", "\u0421\u043E\u043D\u044F"],
  satellite: ["\u{1F6F0}", "\u0421\u043F\u0443\u0442\u043D\u0438\u043A"],
  blueberry: ["\u{1FAD0}", "\u0427\u0435\u0440\u043D\u0438\u043A\u0430"],
  diamond: ["\u2666", "\u0411\u0440\u0438\u043B\u043B\u0438\u0430\u043D\u0442"],
  explorer: ["\u{1F52D}", "\u0418\u0441\u0441\u043B\u0435\u0434\u043E\u0432\u0430\u0442\u0435\u043B\u044C"],
  cinema: ["\u{1F3AC}", "\u041A\u0438\u043D\u043E\u043C\u0430\u043D"],
  captain: ["\u2693", "\u041A\u0430\u043F\u0438\u0442\u0430\u043D"],
  fox: ["\u{1F98A}", "\u041B\u0438\u0441"],
  cat: ["\u{1F408}", "\u041A\u043E\u0442"],
  trophy: ["\u{1F3C6}", "\u0427\u0435\u043C\u043F\u0438\u043E\u043D"],
  crown: ["\u{1F451}", "\u041A\u043E\u0440\u043E\u043D\u0430"],
  frog: ["\u{1F438}", "\u041B\u044F\u0433\u0443\u0448\u043A\u0430"],
  galaxy: ["\u{1F30C}", "\u0413\u0430\u043B\u0430\u043A\u0442\u0438\u043A\u0430"],
  owl: ["\u{1F989}", "\u0421\u043E\u0432\u0430"],
  compass: ["\u{1F9ED}", "\u041D\u0430\u0432\u0438\u0433\u0430\u0442\u043E\u0440"],
  rainbow: ["\u{1F308}", "\u0420\u0430\u0434\u0443\u0433\u0430"],
  shield: ["\u{1F6E1}\uFE0F", "\u0417\u0430\u0449\u0438\u0442\u043D\u0438\u043A"],
  cherry: ["\u{1F352}", "\u0412\u0438\u0448\u043D\u044F"],
  headphones: ["\u{1F399}\uFE0F", "\u0413\u043E\u043B\u043E\u0441 \u0441\u043E\u043E\u0431\u0449\u0435\u0441\u0442\u0432\u0430"]
});

// web/glyphs.json
var glyphs_default = { archive: '<rect width="20" height="5" x="2" y="3" rx="1" /> <path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" /> <path d="M10 12h4" />', "arrow-down-left": '<path d="M17 7 7 17" /> <path d="M17 17H7V7" />', "arrow-down": '<path d="M12 5v14" /> <path d="m19 12-7 7-7-7" />', "arrow-left": '<path d="m12 19-7-7 7-7" /> <path d="M19 12H5" />', "arrow-right": '<path d="M5 12h14" /> <path d="m12 5 7 7-7 7" />', "arrow-up-right": '<path d="M7 7h10v10" /> <path d="M7 17 17 7" />', "arrow-up": '<path d="m5 12 7-7 7 7" /> <path d="M12 19V5" />', "at-sign": '<circle cx="12" cy="12" r="4" /> <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8" />', "audio-lines": '<path d="M2 10v3" /> <path d="M6 6v11" /> <path d="M10 3v18" /> <path d="M14 8v7" /> <path d="M18 5v13" /> <path d="M22 10v3" />', badge: '<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" />', ban: '<path d="M4.929 4.929 19.07 19.071" /> <circle cx="12" cy="12" r="10" />', "bell-off": '<path d="M10.268 21a2 2 0 0 0 3.464 0" /> <path d="M17 17H4a1 1 0 0 1-.74-1.673C4.59 13.956 6 12.499 6 8a6 6 0 0 1 .258-1.742" /> <path d="m2 2 20 20" /> <path d="M8.668 3.01A6 6 0 0 1 18 8c0 2.687.77 4.653 1.707 6.05" />', bell: '<path d="M10.268 21a2 2 0 0 0 3.464 0" /> <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />', bike: '<circle cx="18.5" cy="17.5" r="3.5" /> <circle cx="5.5" cy="17.5" r="3.5" /> <circle cx="15" cy="5" r="1" /> <path d="M12 17.5V14l-3-3 4-3 2 3h2" />', bookmark: '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />', bubbles: '<path d="M7.2 14.8a2 2 0 0 1 2 2" /> <circle cx="18.5" cy="8.5" r="3.5" /> <circle cx="7.5" cy="16.5" r="5.5" /> <circle cx="7.5" cy="4.5" r="2.5" />', "calendar-clock": '<path d="M16 14v2.2l1.6 1" /> <path d="M16 2v4" /> <path d="M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5" /> <path d="M3 10h5" /> <path d="M8 2v4" /> <circle cx="16" cy="16" r="6" />', camera: '<path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z" /> <circle cx="12" cy="13" r="3" />', "chart-no-axes-column": '<path d="M5 21v-6" /> <path d="M12 21V3" /> <path d="M19 21V9" />', "check-check": '<path d="M18 6 7 17l-5-5" /> <path d="m22 10-7.5 7.5L13 16" />', check: '<path d="M20 6 9 17l-5-5" />', cherry: '<path d="M2 17a5 5 0 0 0 10 0c0-2.76-2.5-5-5-3-2.5-2-5 .24-5 3Z" /> <path d="M12 17a5 5 0 0 0 10 0c0-2.76-2.5-5-5-3-2.5-2-5 .24-5 3Z" /> <path d="M7 14c3.22-2.91 4.29-8.75 5-12 1.66 2.38 4.94 9 5 12" /> <path d="M22 9c-4.29 0-7.14-2.33-10-7 5.71 0 10 4.67 10 7Z" />', "chevron-left": '<path d="m15 18-6-6 6-6" />', "chevron-right": '<path d="m9 18 6-6-6-6" />', "circle-check": '<circle cx="12" cy="12" r="10" /> <path d="m9 12 2 2 4-4" />', "circle-dot": '<circle cx="12" cy="12" r="10" /> <circle cx="12" cy="12" r="1" />', "circle-play": '<path d="M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z" /> <circle cx="12" cy="12" r="10" />', "circle-plus": '<circle cx="12" cy="12" r="10" /> <path d="M8 12h8" /> <path d="M12 8v8" />', circle: '<circle cx="12" cy="12" r="10" />', "clock-3": '<path d="M12 6v6h4" /> <circle cx="12" cy="12" r="10" />', cloud: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />', coffee: '<path d="M10 2v2" /> <path d="M14 2v2" /> <path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1" /> <path d="M6 2v2" />', "contact-round": '<path d="M16 2v2" /> <path d="M17.915 22a6 6 0 0 0-12 0" /> <path d="M8 2v2" /> <circle cx="12" cy="12" r="4" /> <rect x="3" y="4" width="18" height="18" rx="2" />', contact: '<path d="M16 2v2" /> <path d="M7 22v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2" /> <path d="M8 2v2" /> <circle cx="12" cy="11" r="3" /> <rect x="3" y="4" width="18" height="18" rx="2" />', copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2" /> <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />', delete: '<path d="M10 5a2 2 0 0 0-1.344.519l-6.328 5.74a1 1 0 0 0 0 1.481l6.328 5.741A2 2 0 0 0 10 19h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z" /> <path d="m12 9 6 6" /> <path d="m18 9-6 6" />', dock: '<path d="M2 8h20" /> <rect width="20" height="16" x="2" y="4" rx="2" /> <path d="M6 16h12" />', download: '<path d="M12 15V3" /> <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /> <path d="m7 10 5 5 5-5" />', edit: '<path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /> <path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z" />', "ellipsis-vertical": '<circle cx="12" cy="12" r="1" /> <circle cx="12" cy="5" r="1" /> <circle cx="12" cy="19" r="1" />', ellipsis: '<circle cx="12" cy="12" r="1" /> <circle cx="19" cy="12" r="1" /> <circle cx="5" cy="12" r="1" />', eraser: '<path d="M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21" /> <path d="m5.082 11.09 8.828 8.828" />', expand: '<path d="m15 15 6 6" /> <path d="m15 9 6-6" /> <path d="M21 16v5h-5" /> <path d="M21 8V3h-5" /> <path d="M3 16v5h5" /> <path d="m3 21 6-6" /> <path d="M3 8V3h5" /> <path d="M9 9 3 3" />', "eye-off": '<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" /> <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" /> <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" /> <path d="m2 2 20 20" />', eye: '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" /> <circle cx="12" cy="12" r="3" />', "file-down": '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" /> <path d="M14 2v4a2 2 0 0 0 2 2h4" /> <path d="M12 18v-6" /> <path d="m9 15 3 3 3-3" />', file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" /> <path d="M14 2v4a2 2 0 0 0 2 2h4" />', files: '<path d="M15 2a2 2 0 0 1 1.414.586l4 4A2 2 0 0 1 21 8v7a2 2 0 0 1-2 2h-8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" /> <path d="M15 2v4a2 2 0 0 0 2 2h4" /> <path d="M5 7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 1.732-1" />', flag: '<path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528" />', folder: '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />', forward: '<path d="m15 17 5-5-5-5" /> <path d="M4 18v-2a4 4 0 0 1 4-4h12" />', "gamepad-2": '<line x1="6" x2="10" y1="11" y2="11" /> <line x1="8" x2="8" y1="9" y2="13" /> <line x1="15" x2="15.01" y1="12" y2="12" /> <line x1="18" x2="18.01" y1="10" y2="10" /> <path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z" />', ghost: '<path d="M9 10h.01" /> <path d="M15 10h.01" /> <path d="M12 2a8 8 0 0 0-8 8v12l3-3 2.5 2.5L12 19l2.5 2.5L17 19l3 3V10a8 8 0 0 0-8-8z" />', gift: '<rect x="3" y="8" width="18" height="4" rx="1" /> <path d="M12 8v13" /> <path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" /> <path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5" />', globe: '<circle cx="12" cy="12" r="10" /> <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /> <path d="M2 12h20" />', group: '<path d="M3 7V5c0-1.1.9-2 2-2h2" /> <path d="M17 3h2c1.1 0 2 .9 2 2v2" /> <path d="M21 17v2c0 1.1-.9 2-2 2h-2" /> <path d="M7 21H5c-1.1 0-2-.9-2-2v-2" /> <rect width="7" height="5" x="7" y="7" rx="1" /> <rect width="7" height="5" x="10" y="12" rx="1" />', hand: '<path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2" /> <path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2" /> <path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8" /> <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />', hash: '<line x1="4" x2="20" y1="9" y2="9" /> <line x1="4" x2="20" y1="15" y2="15" /> <line x1="10" x2="8" y1="3" y2="21" /> <line x1="16" x2="14" y1="3" y2="21" />', headphones: '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" />', heart: '<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />', history: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /> <path d="M3 3v5h5" /> <path d="M12 7v5l4 2" />', home: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" /> <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />', image: '<rect width="18" height="18" x="3" y="3" rx="2" ry="2" /> <circle cx="9" cy="9" r="2" /> <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />', images: '<path d="m22 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16" /> <path d="M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2" /> <circle cx="13" cy="7" r="1" fill="currentColor" /> <rect x="8" y="2" width="14" height="14" rx="2" />', inbox: '<polyline points="22 12 16 12 14 15 10 15 8 12 2 12" /> <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />', info: '<circle cx="12" cy="12" r="10" /> <path d="M12 16v-4" /> <path d="M12 8h.01" />', "key-round": '<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" /> <circle cx="16.5" cy="7.5" r=".5" fill="currentColor" />', key: '<path d="m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4" /> <path d="m21 2-9.6 9.6" /> <circle cx="7.5" cy="15.5" r="5.5" />', keyboard: '<path d="M10 8h.01" /> <path d="M12 12h.01" /> <path d="M14 8h.01" /> <path d="M16 12h.01" /> <path d="M18 8h.01" /> <path d="M6 8h.01" /> <path d="M7 16h10" /> <path d="M8 12h.01" /> <rect width="20" height="16" x="2" y="4" rx="2" />', library: '<path d="m16 6 4 14" /> <path d="M12 6v14" /> <path d="M8 8v12" /> <path d="M4 4v16" />', link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" /> <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />', list: '<path d="M3 5h.01" /> <path d="M3 12h.01" /> <path d="M3 19h.01" /> <path d="M8 5h13" /> <path d="M8 12h13" /> <path d="M8 19h13" />', "loader-circle": '<path d="M21 12a9 9 0 1 1-6.219-8.56" />', "lock-keyhole": '<circle cx="12" cy="16" r="1" /> <rect x="3" y="10" width="18" height="12" rx="2" /> <path d="M7 10V7a5 5 0 0 1 10 0v3" />', "log-out": '<path d="m16 17 5-5-5-5" /> <path d="M21 12H9" /> <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />', "map-pin": '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" /> <circle cx="12" cy="10" r="3" />', "maximize-2": '<path d="M15 3h6v6" /> <path d="m21 3-7 7" /> <path d="m3 21 7-7" /> <path d="M9 21H3v-6" />', maximize: '<path d="M8 3H5a2 2 0 0 0-2 2v3" /> <path d="M21 8V5a2 2 0 0 0-2-2h-3" /> <path d="M3 16v3a2 2 0 0 0 2 2h3" /> <path d="M16 21h3a2 2 0 0 0 2-2v-3" />', megaphone: '<path d="M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" /> <path d="M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14" /> <path d="M8 6v8" />', menu: '<path d="M4 5h16" /> <path d="M4 12h16" /> <path d="M4 19h16" />', "message-circle-plus": '<path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" /> <path d="M8 12h8" /> <path d="M12 8v8" />', "message-circle": '<path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />', "messages-square": '<path d="M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" /> <path d="M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1" />', "mic-off": '<path d="M12 19v3" /> <path d="M15 9.34V5a3 3 0 0 0-5.68-1.33" /> <path d="M16.95 16.95A7 7 0 0 1 5 12v-2" /> <path d="M18.89 13.23A7 7 0 0 0 19 12v-2" /> <path d="m2 2 20 20" /> <path d="M9 9v3a3 3 0 0 0 5.12 2.12" />', mic: '<path d="M12 19v3" /> <path d="M19 10v2a7 7 0 0 1-14 0v-2" /> <rect x="9" y="2" width="6" height="13" rx="3" />', "minimize-2": '<path d="m14 10 7-7" /> <path d="M20 10h-6V4" /> <path d="m3 21 7-7" /> <path d="M4 14h6v6" />', "monitor-smartphone": '<path d="M18 8V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h8" /> <path d="M10 19v-3.96 3.15" /> <path d="M7 19h5" /> <rect width="6" height="10" x="16" y="12" rx="2" />', moon: '<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />', music: '<path d="M9 18V5l12-2v13" /> <circle cx="6" cy="18" r="3" /> <circle cx="18" cy="16" r="3" />', palette: '<path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z" /> <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" /> <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" /> <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" /> <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />', paperclip: '<path d="m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551" />', "party-popper": '<path d="M5.8 11.3 2 22l10.7-3.79" /> <path d="M4 3h.01" /> <path d="M22 8h.01" /> <path d="M15 2h.01" /> <path d="M22 20h.01" /> <path d="m22 2-2.24.75a2.9 2.9 0 0 0-1.96 3.12c.1.86-.57 1.63-1.45 1.63h-.38c-.86 0-1.6.6-1.76 1.44L14 10" /> <path d="m22 13-.82-.33c-.86-.34-1.82.2-1.98 1.11c-.11.7-.72 1.22-1.43 1.22H17" /> <path d="m11 2 .33.82c.34.86-.2 1.82-1.11 1.98C9.52 4.9 9 5.52 9 6.23V7" /> <path d="M11 13c1.93 1.93 2.83 4.17 2 5-.83.83-3.07-.07-5-2-1.93-1.93-2.83-4.17-2-5 .83-.83 3.07.07 5 2Z" />', pause: '<rect x="14" y="3" width="5" height="18" rx="1" /> <rect x="5" y="3" width="5" height="18" rx="1" />', "paw-print": '<circle cx="11" cy="4" r="2" /> <circle cx="18" cy="8" r="2" /> <circle cx="20" cy="16" r="2" /> <path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z" />', pen: '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />', pencil: '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" /> <path d="m15 5 4 4" />', "phone-call": '<path d="M13 2a9 9 0 0 1 9 9" /> <path d="M13 6a5 5 0 0 1 5 5" /> <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />', "phone-missed": '<path d="m16 2 6 6" /> <path d="m22 2-6 6" /> <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />', "phone-off": '<path d="M10.1 13.9a14 14 0 0 0 3.732 2.668 1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2 18 18 0 0 1-12.728-5.272" /> <path d="M22 2 2 22" /> <path d="M4.76 13.582A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 .244.473" />', phone: '<path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />', pin: '<path d="M12 17v5" /> <path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z" />', pizza: '<path d="m12 14-1 1" /> <path d="m13.75 18.25-1.25 1.42" /> <path d="M17.775 5.654a15.68 15.68 0 0 0-12.121 12.12" /> <path d="M18.8 9.3a1 1 0 0 0 2.1 7.7" /> <path d="M21.964 20.732a1 1 0 0 1-1.232 1.232l-18-5a1 1 0 0 1-.695-1.232A19.68 19.68 0 0 1 15.732 2.037a1 1 0 0 1 1.232.695z" />', play: '<path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />', plus: '<path d="M5 12h14" /> <path d="M12 5v14" />', "qr-code": '<rect width="5" height="5" x="3" y="3" rx="1" /> <rect width="5" height="5" x="16" y="3" rx="1" /> <rect width="5" height="5" x="3" y="16" rx="1" /> <path d="M21 16h-3a2 2 0 0 0-2 2v3" /> <path d="M21 21v.01" /> <path d="M12 7v3a2 2 0 0 1-2 2H7" /> <path d="M3 12h.01" /> <path d="M12 3h.01" /> <path d="M12 16v.01" /> <path d="M16 12h1" /> <path d="M21 12v.01" /> <path d="M12 21v-1" />', quote: '<path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" /> <path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />', radio: '<path d="M16.247 7.761a6 6 0 0 1 0 8.478" /> <path d="M19.075 4.933a10 10 0 0 1 0 14.134" /> <path d="M4.925 19.067a10 10 0 0 1 0-14.134" /> <path d="M7.753 16.239a6 6 0 0 1 0-8.478" /> <circle cx="12" cy="12" r="2" />', rainbow: '<path d="M22 17a10 10 0 0 0-20 0" /> <path d="M6 17a6 6 0 0 1 12 0" /> <path d="M10 17a2 2 0 0 1 4 0" />', "refresh-cw": '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" /> <path d="M21 3v5h-5" /> <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" /> <path d="M8 16H3v5" />', reply: '<path d="M20 18v-2a4 4 0 0 0-4-4H4" /> <path d="m9 17-5-5 5-5" />', rocket: '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" /> <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" /> <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" /> <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />', rose: '<path d="M17 10h-1a4 4 0 1 1 4-4v.534" /> <path d="M17 6h1a4 4 0 0 1 1.42 7.74l-2.29.87a6 6 0 0 1-5.339-10.68l2.069-1.31" /> <path d="M4.5 17c2.8-.5 4.4 0 5.5.8s1.8 2.2 2.3 3.7c-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2" /> <path d="M9.77 12C4 15 2 22 2 22" /> <circle cx="17" cy="8" r="2" />', "screen-share-off": '<path d="M13 3H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-3" /> <path d="M8 21h8" /> <path d="M12 17v4" /> <path d="m22 3-5 5" /> <path d="m17 3 5 5" />', "screen-share": '<path d="M13 3H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-3" /> <path d="M8 21h8" /> <path d="M12 17v4" /> <path d="m17 8 5-5" /> <path d="M17 3h5v5" />', scroll: '<path d="M19 17V5a2 2 0 0 0-2-2H4" /> <path d="M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3" />', search: '<path d="m21 21-4.34-4.34" /> <circle cx="11" cy="11" r="8" />', section: '<path d="M16 5a4 3 0 0 0-8 0c0 4 8 3 8 7a4 3 0 0 1-8 0" /> <path d="M8 19a4 3 0 0 0 8 0c0-4-8-3-8-7a4 3 0 0 1 8 0" />', send: '<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" /> <path d="m21.854 2.147-10.94 10.939" />', "settings-2": '<path d="M14 17H5" /> <path d="M19 7h-9" /> <circle cx="17" cy="17" r="3" /> <circle cx="7" cy="7" r="3" />', settings: '<path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" /> <circle cx="12" cy="12" r="3" />', share: '<path d="M12 2v13" /> <path d="m16 6-4-4-4 4" /> <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />', "shield-check": '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /> <path d="m9 12 2 2 4-4" />', "shield-off": '<path d="m2 2 20 20" /> <path d="M5 5a1 1 0 0 0-1 1v7c0 5 3.5 7.5 7.67 8.94a1 1 0 0 0 .67.01c2.35-.82 4.48-1.97 5.9-3.71" /> <path d="M9.309 3.652A12.252 12.252 0 0 0 11.24 2.28a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1v7a9.784 9.784 0 0 1-.08 1.264" />', shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />', shrink: '<path d="m15 15 6 6m-6-6v4.8m0-4.8h4.8" /> <path d="M9 19.8V15m0 0H4.2M9 15l-6 6" /> <path d="M15 4.2V9m0 0h4.8M15 9l6-6" /> <path d="M9 4.2V9m0 0H4.2M9 9 3 3" />', signal: '<path d="M2 20h.01" /> <path d="M7 20v-4" /> <path d="M12 20v-8" /> <path d="M17 20V8" /> <path d="M22 4v16" />', "sliders-horizontal": '<path d="M10 5H3" /> <path d="M12 19H3" /> <path d="M14 3v4" /> <path d="M16 17v4" /> <path d="M21 12h-9" /> <path d="M21 19h-5" /> <path d="M21 5h-7" /> <path d="M8 10v4" /> <path d="M8 12H3" />', "smile-plus": '<path d="M22 11v1a10 10 0 1 1-9-10" /> <path d="M8 14s1.5 2 4 2 4-2 4-2" /> <line x1="9" x2="9.01" y1="9" y2="9" /> <line x1="15" x2="15.01" y1="9" y2="9" /> <path d="M16 5h6" /> <path d="M19 2v6" />', smile: '<circle cx="12" cy="12" r="10" /> <path d="M8 14s1.5 2 4 2 4-2 4-2" /> <line x1="9" x2="9.01" y1="9" y2="9" /> <line x1="15" x2="15.01" y1="9" y2="9" />', space: '<path d="M22 17v1c0 .5-.5 1-1 1H3c-.5 0-1-.5-1-1v-1" />', sparkles: '<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" /> <path d="M20 2v4" /> <path d="M22 4h-4" /> <circle cx="4" cy="20" r="2" />', "square-pen": '<path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /> <path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z" />', square: '<rect width="18" height="18" x="3" y="3" rx="2" />', star: '<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />', sticker: '<path d="M15.5 3H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2V8.5L15.5 3Z" /> <path d="M14 3v4a2 2 0 0 0 2 2h4" /> <path d="M8 13h.01" /> <path d="M16 13h.01" /> <path d="M10 16s.8 1 2 1c1.3 0 2-1 2-1" />', sun: '<circle cx="12" cy="12" r="4" /> <path d="M12 2v2" /> <path d="M12 20v2" /> <path d="m4.93 4.93 1.41 1.41" /> <path d="m17.66 17.66 1.41 1.41" /> <path d="M2 12h2" /> <path d="M20 12h2" /> <path d="m6.34 17.66-1.41 1.41" /> <path d="m19.07 4.93-1.41 1.41" />', "switch-camera": '<path d="M11 19H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5" /> <path d="M13 5h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-5" /> <circle cx="12" cy="12" r="3" /> <path d="m18 22-3-3 3-3" /> <path d="m6 2 3 3-3 3" />', text: '<path d="M21 5H3" /> <path d="M15 12H3" /> <path d="M17 19H3" />', timer: '<line x1="10" x2="14" y1="2" y2="2" /> <line x1="12" x2="15" y1="14" y2="11" /> <circle cx="12" cy="14" r="8" />', "trash-2": '<path d="M10 11v6" /> <path d="M14 11v6" /> <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" /> <path d="M3 6h18" /> <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />', type: '<path d="M12 4v16" /> <path d="M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2" /> <path d="M9 20h6" />', "undo-2": '<path d="M9 14 4 9l5-5" /> <path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11" />', upload: '<path d="M12 3v12" /> <path d="m17 8-5-5-5 5" /> <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />', "user-minus": '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /> <circle cx="9" cy="7" r="4" /> <line x1="22" x2="16" y1="11" y2="11" />', "user-plus": '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /> <circle cx="9" cy="7" r="4" /> <line x1="19" x2="19" y1="8" y2="14" /> <line x1="22" x2="16" y1="11" y2="11" />', "user-round": '<circle cx="12" cy="8" r="5" /> <path d="M20 21a8 8 0 0 0-16 0" />', user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /> <circle cx="12" cy="7" r="4" />', "users-round": '<path d="M18 21a8 8 0 0 0-16 0" /> <circle cx="10" cy="8" r="5" /> <path d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3" />', "video-off": '<path d="M10.66 6H14a2 2 0 0 1 2 2v2.5l5.248-3.062A.5.5 0 0 1 22 7.87v8.196" /> <path d="M16 16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2" /> <path d="m2 2 20 20" />', video: '<path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5" /> <rect x="2" y="6" width="14" height="12" rx="2" />', "volume-2": '<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" /> <path d="M16 9a5 5 0 0 1 0 6" /> <path d="M19.364 18.364a9 9 0 0 0 0-12.728" />', vote: '<path d="m9 12 2 2 4-4" /> <path d="M5 7c0-1.1.9-2 2-2h10a2 2 0 0 1 2 2v12H5V7Z" /> <path d="M22 19H2" />', "wifi-off": '<path d="M12 20h.01" /> <path d="M8.5 16.429a5 5 0 0 1 7 0" /> <path d="M5 12.859a10 10 0 0 1 5.17-2.69" /> <path d="M19 12.859a10 10 0 0 0-2.007-1.523" /> <path d="M2 8.82a15 15 0 0 1 4.177-2.643" /> <path d="M22 8.82a15 15 0 0 0-11.288-3.764" /> <path d="m2 2 20 20" />', x: '<path d="M18 6 6 18" /> <path d="m6 6 12 12" />', zap: '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />' };

// web/connection.js
var hosts = [
  "https://api.ssait.ru/api",
  "https://ssait-chat.neighborlybush64.chatgpt.site/api"
];
var selected;
var pending;
async function probe(url) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 6500);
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
    pending = Promise.any(hosts.map(probe)).then((url) => selected = url).finally(() => {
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
var chatIcons = {
  "messages-square": '<path d="M4.2 17.3A8.4 8.4 0 0 1 2.5 12C2.5 6.7 6.7 3 12 3s9.5 3.7 9.5 9-4.2 9-9.5 9c-1.6 0-3-.3-4.3-.9L3 21.3z"/><path d="M8 10.3h8M8 14.3h5"/>',
  "mic": '<rect x="8.2" y="2" width="7.6" height="13" rx="3.8"/><path d="M4.2 11.6a7.8 7.8 0 0 0 15.6 0M12 19.4V22"/>',
  "circle-dot": '<rect x="2.7" y="2.7" width="18.6" height="18.6" rx="7"/><circle cx="12" cy="12" r="4.3"/>',
  "smile": '<circle cx="12" cy="12" r="9.5"/><path d="M8.2 14a4.5 4.5 0 0 0 7.6 0M8.8 9.6v.3m6.4-.3v.3"/>',
  "paperclip": '<path d="m6 11 2.1-5.3a5 5 0 0 1 9.3 3.7l-3.6 8.8a3.4 3.4 0 1 1-6.3-2.6l3.6-8.7a1.7 1.7 0 1 1 3.1 1.3L11 16"/>',
  "phone": '<path d="M4 3.5c2-1.5 4.1-1 5 .9l1.2 3a2.3 2.3 0 0 1-.7 2.6l-1.1.9a13.6 13.6 0 0 0 4.7 4.7l.9-1.1a2.3 2.3 0 0 1 2.6-.7l3 1.2c1.9.9 2.4 3 .9 5C17 25 7.4 18.3 4 12.2 2 8.8 1.8 5.3 4 3.5Z"/>',
  "video": '<rect x="2" y="5" width="13.5" height="14" rx="4"/><path d="m15.5 10 5-3.3q1.5-.9 1.5 1v8.6q0 1.9-1.5 1l-5-3.3"/>',
  "settings-2": '<path d="M3 7h3m6 0h9M3 17h9m6 0h3"/><circle cx="9" cy="7" r="3"/><circle cx="15" cy="17" r="3"/>',
  "play": '<path fill="currentColor" stroke="none" d="M5 4.8Q5 1.6 8 3.2l12 7q3 1.8 0 3.6l-12 7Q5 22.4 5 19.2Z"/>',
  "pause": '<path stroke-width="4" d="M8 5v14m8-14v14"/>',
  "arrow-up": '<path stroke-width="2.4" d="M12 20V4m-7 7 7-7 7 7"/>'
};
var I = (name, size = 21) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${chatIcons[name] || glyphs_default[name] || ""}</svg>`;
var btn = (id, label, icon = "", cls = "btn") => `<button type="button" class="${cls}" id="${id}" aria-label="${h(label)}" title="${h(label)}">${icon ? I(icon) : ""}${cls.includes("circle") ? "" : h(label)}</button>`;
var circle = (id, label, icon, cls = "") => btn(id, label, icon, "circle " + cls);
var column = (title, text, marks = "") => `<span class="column">${marks ? `<span class="titleLine"><b>${h(title)}</b>${marks}</span>` : `<b>${h(title)}</b>`}<small>${h(text)}</small></span>`;
var entry = (id, title, icon, sub = "", cls = "") => `<button type="button" id="${id}" class="entry ${cls}">${I(icon)}${column(title, sub)}${I("chevron-right", 17)}</button>`;
var logo = '<a class="brand" href="/" aria-label="\u041D\u0430 \u0433\u043B\u0430\u0432\u043D\u0443\u044E ssait"><img width="31" height="31" src="./favicon.svg" alt="">ssait</a>';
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
var room = () => state.rooms.find((r) => r.id === state.active);
var isGroup = (r) => r?.kind === "group" || r?.kind === "channel";
var manage = (r, bit = 31) => !!(r?.owns || r?.admin && (r.rights ?? 31) & bit);
var writeable = (r) => r && r.kind !== "closed" && !r.blocked && (r.kind !== "channel" || manage(r, 16));
function staffMark(key2, full = false) {
  if (!Object.hasOwn(staffBadges, key2)) return "";
  const [icon, label] = staffBadges[key2];
  return `<span class="staffMark" title="${h(label)}" aria-label="${h(label)}">${icon}${full ? " " + h(label) : ""}</span>`;
}
var role = (r) => r.owns ? "\u0412\u043B\u0430\u0434\u0435\u043B\u0435\u0446" : r.admin ? "\u0410\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440" : "";
var clock = (t) => new Date(t).toLocaleTimeString("ru-RU", {
  hour: "2-digit",
  minute: "2-digit"
});
var brief = (t) => new Date(t).toLocaleDateString("ru-RU", { day: "numeric", month: "short" });
function day(t) {
  const date = new Date(t), today = /* @__PURE__ */ new Date(), prev = /* @__PURE__ */ new Date();
  prev.setDate(today.getDate() - 1);
  if (date.toDateString() === today.toDateString()) return "\u0421\u0435\u0433\u043E\u0434\u043D\u044F";
  if (date.toDateString() === prev.toDateString()) return "\u0412\u0447\u0435\u0440\u0430";
  return date.toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "long",
    year: date.getFullYear() === today.getFullYear() ? void 0 : "numeric"
  });
}
var moment = (t) => !t ? "" : day(t) === "\u0421\u0435\u0433\u043E\u0434\u043D\u044F" ? clock(t) : day(t) === "\u0412\u0447\u0435\u0440\u0430" ? "\u0412\u0447\u0435\u0440\u0430" : brief(t);
var duration = (t) => [
  ...t >= 3600 ? [Math.floor(t / 3600)] : [],
  Math.floor(t / 60) % 60,
  Math.floor(t % 60)
].map((n) => String(n).padStart(2, "0")).join(":");
var words = (n, a, b, c) => n + " " + (n % 100 >= 11 && n % 100 <= 14 ? c : n % 10 === 1 ? a : n % 10 >= 2 && n % 10 <= 4 ? b : c);
var online = (p) => p.presence && Date.now() - p.presence < 78e3;
var statusLine = (p) => online(p) ? "\u0412 \u0441\u0435\u0442\u0438" : p.presence ? "\u0411\u044B\u043B(\u0430) \u0432 \u0441\u0435\u0442\u0438 \xB7 " + day(p.presence).toLowerCase() + " \u0432 " + clock(p.presence) : "@" + p.nick;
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
  const ring2 = stories?.length ? " hasStory " + (stories.some((story) => !story.seen) ? "newStoryRing" : "seenStoryRing") : "";
  const owner = stories?.[0]?.owner;
  return `<span style="${/^#[0-9a-f]{6}$/i.test(p.tint) ? "--tintColor:" + p.tint : ""}" class="avatar tone${color} ${p.tint ? "personalized" : ""} ${h(p.shape)} ${size} ${kind ? "symbol" : ""} ${online(p) ? "live" : ""}${ring2}" ${owner ? 'data-story-owner="' + owner + '"' : ""} aria-hidden="true">${kind && p.badge ? '<span class="roomBadge">' + h(p.badge) + "</span>" : kind ? I(kind) : h(initials(p.name))}${p.avatar ? `<img loading="lazy" alt="" data-photo="${h(p.avatar)}">` : ""}</span>`;
};
var errorText = (e) => e?.status || e?.show ? e.message : e?.name === "NotAllowedError" ? "\u041D\u0435\u0442 \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u044F. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0434\u043E\u0441\u0442\u0443\u043F \u0432 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430\u0445 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430." : e?.name === "NotFoundError" ? "\u041A\u0430\u043C\u0435\u0440\u0430 \u0438\u043B\u0438 \u043C\u0438\u043A\u0440\u043E\u0444\u043E\u043D \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u044B." : e?.name === "AbortError" ? "\u041E\u043F\u0435\u0440\u0430\u0446\u0438\u044F \u043F\u0440\u0435\u0440\u0432\u0430\u043D\u0430. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0435\u0449\u0451 \u0440\u0430\u0437." : "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u044C\u0441\u044F \u043A \u0441\u0435\u0440\u0432\u0435\u0440\u0443. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0441\u0435\u0442\u044C \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435.";
var problem = (text) => Object.assign(Error(text), { show: true });
async function api(action, fields = {}, file = null, signal) {
  const route2 = connection();
  const endpoint = typeof route2 === "string" ? route2 : await route2;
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
      keepalive: ["hangup", "decline"].includes(action)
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
function applyTheme() {
  const mode = prefs("theme", "auto");
  const dark = mode === "auto" ? matchMedia("(prefers-color-scheme: dark)").matches : mode === "dark";
  document.documentElement.dataset.mode = dark ? "dark" : "light";
  document.documentElement.dataset.accent = prefs("accent", "orange");
  const root2 = document.documentElement;
  const image = state.me && prefs("background." + state.me.id);
  root2.dataset.bubbles = prefs("bubbles", "round");
  root2.dataset.density = prefs("density", "normal");
  const mine = prefs("mineColor");
  root2.style.removeProperty("--customMine");
  if (/^#[a-f0-9]{6}$/i.test(mine)) root2.style.setProperty("--customMine", mine);
  root2.dataset.outline = prefs("outline", "off");
  root2.dataset.wall = prefs("wall", "pattern");
  root2.style.removeProperty("--photoWall");
  root2.style.setProperty("--wall-opacity", Math.max(0.15, Math.min(1, Number(prefs("wallOpacity", 85)) / 100 || 0.85)));
  if (root2.dataset.wall === "photo") {
    if (typeof image === "string" && /^data:image\/(webp|png|jpeg);base64,[A-Za-z0-9+/=]+$/.test(image))
      root2.style.setProperty("--photoWall", 'url("' + image + '")');
    else root2.dataset.wall = "pattern";
  }
  document.documentElement.style.setProperty("--msg", prefs("font", 18) + "px");
  $("meta[name=theme-color]").content = dark ? "#2b2e38" : "#ffffff";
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
    const button2 = $("[type=submit]", el);
    if (button2.disabled) return;
    button2.disabled = true;
    el.setAttribute("aria-busy", "true");
    const error = $(".error", parent);
    if (error) error.textContent = "";
    try {
      await fn(Object.fromEntries(new FormData(el)), el);
    } finally {
      button2.disabled = false;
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
  if (!modal.open) modal.showModal();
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
function showEmpty(icon, title, text = "", extra = "") {
  return `<div class="empty"><span class="spot">${I(icon, 30)}</span><h3>${h(title)}</h3>${text ? `<p>${h(text)}</p>` : ""}${extra}</div>`;
}
function install() {
  if (window.ssaitInstall?.available()) return window.ssaitInstall.request();
  location.href = "./install.html" + location.hash;
}
function offerInstall() {
  if (!/Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || navigator.standalone || matchMedia("(display-mode: standalone)").matches || location.hash || modal.open || localStorage.getItem("ssait.install.seen")) return;
  localStorage.setItem("ssait.install.seen", "1");
  sheet(
    "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C ssait \u043D\u0430 \u0433\u043B\u0430\u0432\u043D\u044B\u0439 \u044D\u043A\u0440\u0430\u043D?",
    '<img width="72" height="72" class="installLogo" src="./192.png" alt=""><p>\u041E\u0442\u043A\u0440\u044B\u0432\u0430\u0439\u0442\u0435 \u0447\u0430\u0442\u044B \u0441 \u0438\u043A\u043E\u043D\u043A\u0438 \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0435.</p>' + btn("guide", "\u041A\u0430\u043A \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C", "download", "btn primary") + btn("later", "\u041F\u043E\u0437\u0436\u0435")
  );
  bind("guide", install);
  bind("later", close);
}

// web/rewards.js
var sector = 360 / wheelRewards.length;
var stops = wheelRewards.map((reward, i) => `${reward.color} ${i * sector}deg ${(i + 1) * sector}deg`).join(",");
function rewardIcon(key2, full = false) {
  const reward = wheelReward(key2);
  if (reward?.type !== "badge") return "";
  return `<span class="rewardBadge" title="${h(reward.label)}" aria-label="${h(reward.label)}">${reward.icon}${full ? " " + h(reward.label) : ""}</span>`;
}
function nameMarks(p) {
  return rewardIcon(p.rewardBadge) + checkmark(p.verification) + staffMark(p.staffBadge);
}
function equipped(reward) {
  if (reward.type === "badge") return state.me.rewardBadge === reward.key;
  return Boolean(reward.type === "color" ? state.me.rewardGreen : state.me.rewardGalaxy);
}
async function rewardWheel(back2) {
  sheet("\u041A\u043E\u043B\u0435\u0441\u043E \u0444\u043E\u0440\u0442\u0443\u043D\u044B", '<p id="wheelLoading" role="status">\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043C \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044E\u2026</p>');
  const loading2 = $("#wheelLoading");
  let status = await api("profileRewards");
  if (!loading2.isConnected) return;
  sheet("\u041A\u043E\u043B\u0435\u0441\u043E \u0444\u043E\u0440\u0442\u0443\u043D\u044B", `
    <div class="rewardPanel">
      <div class="wheelStage" aria-hidden="true">
        <i class="wheelPointer"></i>
        <div class="prizeWheel" id="prizeWheel" style="--wheel-stops:${stops}">
          ${wheelRewards.map((reward, i) => {
    const angle = (i + 0.5) * sector;
    return `<span style="--angle:${angle}deg;--inverse:${-angle}deg">${reward.icon}</span>`;
  }).join("")}
        </div><span class="wheelHub" aria-hidden="true">\u2726</span>
      </div>
      <p class="muted wheelInfo">\u0414\u043E ${wheelDailyLimit} \u0431\u0435\u0441\u043F\u043B\u0430\u0442\u043D\u044B\u0445 \u043F\u0440\u043E\u043A\u0440\u0443\u0442\u043E\u043A \u0432 \u0434\u0435\u043D\u044C. \u041D\u0430\u0433\u0440\u0430\u0434\u044B \u043C\u043E\u0433\u0443\u0442 \u043F\u043E\u0432\u0442\u043E\u0440\u044F\u0442\u044C\u0441\u044F.</p>
      <div id="wheelResult" class="wheelResult" role="status"></div>
      ${btn("spinRewards", "\u041F\u0440\u043E\u043A\u0440\u0443\u0442\u0438\u0442\u044C \u043A\u043E\u043B\u0435\u0441\u043E", "sparkles", "btn primary")}
      <details class="rewardOdds"><summary>\u0428\u0430\u043D\u0441\u044B \u0432\u044B\u043F\u0430\u0434\u0435\u043D\u0438\u044F</summary>
        <dl>${wheelRewards.map((p) => `<div><dt>${p.icon} ${h(p.label)}</dt><dd>${p.chance}%</dd></div>`).join("")}</dl>
      </details>
      <div id="rewardCollection" class="rewardCollection"></div>
      ${back2 ? btn("backFromWheel", "\u041A \u043F\u0440\u043E\u0444\u0438\u043B\u044E", "arrow-left") : ""}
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
          <span class="rewardTileIcon">${reward.icon}</span><b>${h(reward.label)}</b>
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
    result.innerHTML = prize ? `<strong>${prize.icon} ${h(prize.label)}</strong>` : "";
    if (reopen)
      result.insertAdjacentHTML("beforeend", `<small>\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u043F\u0440\u043E\u043A\u0440\u0443\u0442 \xB7 ${h(reopen)}</small>`);
    else result.insertAdjacentHTML("beforeend", `<small>\u041E\u0441\u0442\u0430\u043B\u043E\u0441\u044C \u0441\u0435\u0433\u043E\u0434\u043D\u044F: ${status.remaining ?? 0} \u0438\u0437 ${wheelDailyLimit}</small>`);
    renderCollection();
  }
  showState();
  bind("backFromWheel", back2 || (() => {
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

// web/media.js
var voiceBlobs = /* @__PURE__ */ new Map();
var cache = /* @__PURE__ */ new Map();
var bytesLabel = (n) => n < 1048576 ? Math.max(1, Math.round(n / 1024)) + " \u041A\u0411" : (n / 1048576).toFixed(1) + " \u041C\u0411";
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
      if (el.isConnected && !el.src) el.src = url;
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
  if (el.matches("img[data-photo], img[data-msg], video[data-msg]")) lazy.observe(el);
  for (const x of $$("img[data-photo], img[data-msg], video[data-msg]", el)) lazy.observe(x);
}
new MutationObserver((records) => {
  for (const r of records) {
    for (const el of r.addedNodes) watch(el);
    for (const el of r.removedNodes)
      if (el.nodeType === 1) {
        if (!el.isConnected) for (const a of $$("audio,.clip video", el)) a.pause();
        lazy.unobserve(el);
        for (const child of $$("img[data-msg], video[data-msg],img[data-photo]", el))
          lazy.unobserve(child);
      }
  }
}).observe(document.body, { childList: true, subtree: true });
function attachment(m, rid = state.active) {
  const label = h(m.filename), size = bytesLabel(m.size);
  if (m.kind === "photo")
    return `<button type="button" class="photo" data-media="${m.id}" aria-label="\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0444\u043E\u0442\u043E"><img alt="\u0424\u043E\u0442\u043E" data-msg="${m.id}" data-room="${rid}"></button>`;
  if (m.kind === "voice" || m.kind === "audio")
    return `<div class="sound"><button data-voice="${m.id}" class="play" aria-label="\u0412\u043E\u0441\u043F\u0440\u043E\u0438\u0437\u0432\u0435\u0441\u0442\u0438">${I("play", 18)}</button><div class="soundInfo">${m.kind === "voice" ? "" : "<b>" + label + "</b>"}<div class="track"><div class="bars" aria-hidden="true"></div><input type="range" min="0" max="100" step="0.1" value="0" aria-label="\u041F\u043E\u0437\u0438\u0446\u0438\u044F \u0437\u0430\u043F\u0438\u0441\u0438"></div><small>${m.duration ? duration(m.duration) : size}</small></div><button class="speed" type="button" title="\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C \u0432\u043E\u0441\u043F\u0440\u043E\u0438\u0437\u0432\u0435\u0434\u0435\u043D\u0438\u044F">${speedLabel(playbackSpeed())}</button></div>`;
  if (["round", "video"].includes(m.kind))
    return `<button data-media="${m.id}" class="clip ${m.kind}" aria-label="${m.kind === "round" ? "\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043A\u0440\u0443\u0436\u043E\u043A" : "\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0432\u0438\u0434\u0435\u043E"}"><video playsinline muted preload="metadata" data-msg="${m.id}" data-room="${rid}"></video>${I("circle-play", 44)}<span>${m.duration ? duration(m.duration) : size}</span></button>`;
  return `<button data-media="${m.id}" class="doc">${I("file-down", 26)}<span class="column"><b>${label}</b><small>${size}</small></span></button>`;
}
var speeds = [1, 1.25, 1.5, 2, 0.75];
var activePlayer;
function voiceBar(player) {
  let bar2 = $("#voiceBar");
  if (!bar2) {
    bar2 = document.createElement("section");
    bar2.id = "voiceBar";
    bar2.setAttribute("aria-label", "\u041F\u043B\u0435\u0435\u0440 \u0433\u043E\u043B\u043E\u0441\u043E\u0432\u043E\u0433\u043E");
    document.body.append(bar2);
  }
  bar2.hidden = false;
  const audio = player.audio;
  if (audio.parentNode !== bar2) bar2.append(audio);
  let controls = $(".voiceBarControls", bar2);
  if (!controls) {
    controls = document.createElement("div");
    controls.className = "voiceBarControls";
    bar2.append(controls);
  }
  controls.innerHTML = circle("miniVoiceToggle", audio.paused ? "\u0412\u043E\u0441\u043F\u0440\u043E\u0438\u0437\u0432\u0435\u0441\u0442\u0438" : "\u041F\u0430\u0443\u0437\u0430", audio.paused ? "play" : "pause") + btn("miniVoiceJump", player.title, "message-circle") + btn("miniVoiceSpeed", speedLabel(playbackSpeed()), "", "speed") + circle("miniVoiceClose", "\u0417\u0430\u043A\u0440\u044B\u0442\u044C \u043F\u043B\u0435\u0435\u0440", "x");
  bind("miniVoiceToggle", () => audio.paused ? audio.play() : audio.pause());
  bind("miniVoiceJump", async () => {
    if (state.active !== player.room) await state.open(player.room);
    if (state.active === player.room) await state.jump(player.message);
  });
  bind("miniVoiceClose", () => {
    audio.pause();
    audio.remove();
    bar2.remove();
    activePlayer = void 0;
  });
}
function updateBar(player) {
  if (activePlayer !== player) return;
  const button2 = $("#miniVoiceToggle");
  if (!button2) return;
  button2.innerHTML = I(player.audio.paused ? "play" : "pause");
  button2.setAttribute("aria-label", player.audio.paused ? "\u0412\u043E\u0441\u043F\u0440\u043E\u0438\u0437\u0432\u0435\u0441\u0442\u0438" : "\u041F\u0430\u0443\u0437\u0430");
}
var playbackSpeed = () => speeds.includes(prefs("voiceSpeed")) ? prefs("voiceSpeed") : 1;
var speedLabel = (n) => String(n).replace(".", ",") + "\xD7";
document.addEventListener("click", (e) => {
  if (!e.target.closest(".sound .speed,#miniVoiceSpeed")) return;
  const rate2 = speeds[(speeds.indexOf(playbackSpeed()) + 1) % speeds.length];
  setPref("voiceSpeed", rate2);
  for (const el of $$(".sound .speed,#miniVoiceSpeed")) el.textContent = speedLabel(rate2);
  for (const audio of $$(".sound audio,#voiceBar audio")) audio.playbackRate = rate2;
});
function progress(range) {
  range.parentElement.style.setProperty("--progress", range.value + "%");
}
document.addEventListener("input", (e) => {
  if (e.target.matches(".sound input")) progress(e.target);
});
async function peaks(box, blob) {
  if (!blob || blob.size > 6e6 || !window.OfflineAudioContext) return;
  const ctx = new OfflineAudioContext(1, 1, 16e3);
  const buffer = await ctx.decodeAudioData(await blob.arrayBuffer());
  if (!box.isConnected) return;
  const data = buffer.getChannelData(0), values = [];
  for (let i = 0; i < 42; i++) {
    let max = 0;
    for (let j = Math.floor(i * data.length / 42); j < (i + 1) * data.length / 42; j += 4)
      max = Math.max(max, Math.abs(data[j]));
    values.push(Math.sqrt(max));
  }
  const top = Math.max(0.01, ...values);
  $(".bars", box).innerHTML = values.map((v) => '<i style="height:' + Math.max(10, Math.round(v / top * 100)) + '%"></i>').join("");
  box.dataset.length = buffer.duration;
}
async function audioPlayer(button2, m) {
  const box = button2.closest(".sound");
  if (!box || button2.disabled) return;
  const range = $("input", box), text = $("small", box);
  const rid = state.active;
  let audio = activePlayer?.room === rid && activePlayer.message === m.id ? activePlayer.audio : $("audio", box);
  if (audio) {
    if (!audio.paused) return audio.pause();
    return audio.play();
  }
  audio = document.createElement("audio");
  const player = { audio, room: rid, message: m.id, title: m.kind === "voice" ? "\u0413\u043E\u043B\u043E\u0441\u043E\u0432\u043E\u0435" : m.filename || "\u0410\u0443\u0434\u0438\u043E" };
  box.append(audio);
  const length = () => Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : Number(box.dataset.length) || m.duration || 0;
  const seek = () => {
    if (length() && audio.readyState) audio.currentTime = length() * Number(range.value) / 100;
  };
  range.oninput = seek;
  audio.onloadedmetadata = () => {
    audio.playbackRate = playbackSpeed();
    if (+range.value) seek();
  };
  audio.ontimeupdate = () => {
    if (!length()) return;
    text.textContent = duration(audio.currentTime) + " / " + duration(length());
    range.value = 100 * audio.currentTime / length();
    progress(range);
  };
  const reset = () => {
    button2.innerHTML = I("play", 18);
    button2.setAttribute("aria-label", "\u0412\u043E\u0441\u043F\u0440\u043E\u0438\u0437\u0432\u0435\u0441\u0442\u0438");
  };
  audio.onpause = () => {
    reset();
    updateBar(player);
  };
  audio.onended = () => {
    reset();
    range.value = 0;
    progress(range);
    text.textContent = duration(length());
    updateBar(player);
  };
  audio.onplay = () => {
    for (const a of $$("audio")) if (a !== audio && !a.closest("#call")) a.pause();
    if (activePlayer !== player) {
      activePlayer?.audio.remove();
      activePlayer = player;
      voiceBar(player);
    }
    updateBar(player);
    button2.innerHTML = I("pause", 18);
    button2.setAttribute("aria-label", "\u041F\u0430\u0443\u0437\u0430");
  };
  button2.disabled = true;
  button2.innerHTML = I("loader-circle", 18);
  try {
    const url = await urlFor(state.active, m.id);
    if (!box.isConnected) return;
    if (m.kind === "voice") peaks(box, voiceBlobs.get(url)).catch(() => {
    });
    audio.src = url;
    audio.defaultPlaybackRate = audio.playbackRate = playbackSpeed();
    await audio.play();
  } catch (e) {
    reset();
    audio.remove();
    throw problem("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0432\u043E\u0441\u043F\u0440\u043E\u0438\u0437\u0432\u0435\u0441\u0442\u0438. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0441\u043A\u0430\u0447\u0430\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u044C.");
  } finally {
    button2.disabled = false;
  }
}
function startMeter(stream, context) {
  const canvas = $("#levels");
  if (!canvas || !context) return () => {
  };
  const ctx = canvas.getContext("2d"), analyser = context.createAnalyser();
  context.createMediaStreamSource(stream).connect(analyser);
  analyser.fftSize = 1024;
  const samples = new Float32Array(analyser.fftSize), bars = Array(48).fill(0);
  const timer2 = setInterval(() => {
    if (canvas.dataset.paused) return;
    analyser.getFloatTimeDomainData(samples);
    let sum = 0;
    for (const v of samples) sum += v * v;
    bars.push(Math.min(1, Math.sqrt(sum / samples.length) * 6));
    bars.shift();
    ctx.clearRect(0, 0, 480, 112);
    ctx.fillStyle = getComputedStyle(canvas).color;
    bars.forEach((v, i) => {
      const h2 = 6 + 100 * Math.sqrt(v);
      ctx.fillRect(i * 10 + 2, 56 - h2 / 2, 6, h2);
    });
  }, 65);
  return () => clearInterval(timer2);
}
async function playRound(button2, m) {
  const v = $("video", button2), rid = state.active;
  if (!v || button2.disabled) return;
  if (!v.paused) {
    v.pause();
    return;
  }
  if (state.phone?.busy) throw problem("\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0437\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u0435 \u0437\u0432\u043E\u043D\u043E\u043A");
  for (const a of $$(".clip video,.sound audio,#voiceBar audio")) if (a !== v) a.pause();
  const status = $("span", button2);
  const label = () => m.duration ? duration(m.duration) : "\u0412\u0438\u0434\u0435\u043E";
  const reset = () => {
    clearTimeout(v.stall);
    button2.classList.remove("playing");
    button2.setAttribute("aria-label", "\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043A\u0440\u0443\u0436\u043E\u043A");
    status.textContent = label();
  };
  v.onpause = v.onended = reset;
  button2.ontransitionend = (event) => {
    if (event.propertyName === "width" && button2.classList.contains("playing"))
      button2.scrollIntoView({ block: "nearest" });
  };
  v.onplaying = () => {
    clearTimeout(v.stall);
    if (button2.classList.contains("playing")) return;
    button2.classList.add("playing");
    button2.setAttribute("aria-label", "\u041F\u0440\u0438\u043E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C");
    button2.scrollIntoView({ block: "nearest" });
  };
  v.onwaiting = () => {
    clearTimeout(v.stall);
    v.stall = setTimeout(() => {
      if (!v.paused && v.isConnected) {
        v.pause();
        v.removeAttribute("src");
        v.load();
        reset();
        toast("\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043D\u0430 \u043A\u0440\u0443\u0436\u043E\u043A \u0435\u0449\u0451 \u0440\u0430\u0437");
      }
    }, 6e3);
  };
  v.ontimeupdate = () => {
    if (!v.paused) status.textContent = duration(Math.max(0, (m.duration || v.duration || 0) - v.currentTime));
  };
  button2.disabled = true;
  try {
    if (!v.src || v.error) {
      status.textContent = "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430\u2026";
      if (v.error) cache.delete(rid + ":" + m.id);
      const url = await urlFor(rid, m.id);
      if (!button2.isConnected || rid !== state.active) return;
      v.src = url;
      v.hidden = false;
    }
    v.muted = false;
    if (v.ended) v.currentTime = 0;
    await v.play();
  } catch (e) {
    reset();
    if (button2.isConnected) {
      v.removeAttribute("src");
      v.load();
      toast("\u041A\u0440\u0443\u0436\u043E\u043A \u043D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0441\u044F. \u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u0435\u0449\u0451 \u0440\u0430\u0437");
    }
  } finally {
    button2.disabled = false;
  }
}
async function showFile(m, save = false, album = []) {
  const rid = state.active;
  if (!save && ["photo", "video", "round"].includes(m.kind)) {
    const index = album.findIndex((item) => item.id === m.id);
    const controls = album.length > 1 ? `<div class="row albumControls">
      ${btn("albumPrev", "\u041D\u0430\u0437\u0430\u0434", "arrow-left")}<small>${index + 1} / ${album.length}</small>${btn("albumNext", "\u0414\u0430\u043B\u0435\u0435", "arrow-right")}</div>` : "";
    sheet(
      m.kind === "photo" ? "\u0424\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u044F" : "\u0412\u0438\u0434\u0435\u043E",
      `<div class="viewer">\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430\u2026</div>${controls}${btn("saveFile", "\u0421\u043A\u0430\u0447\u0430\u0442\u044C \xB7 " + bytesLabel(m.size), "download")}`,
      "gallery"
    );
    const target = $(".viewer");
    if (controls) {
      const step = (offset) => showFile(album[index + offset], false, album);
      $("#albumPrev").disabled = index <= 0;
      $("#albumNext").disabled = index >= album.length - 1;
      bind("albumPrev", () => step(-1));
      bind("albumNext", () => step(1));
      let x;
      target.ontouchstart = (e) => {
        x = e.touches[0].clientX;
      };
      target.ontouchend = (e) => {
        const offset = e.changedTouches[0].clientX - x;
        if (offset > 70 && index > 0) void step(-1);
        if (offset < -70 && index < album.length - 1) void step(1);
      };
    }
    let url;
    try {
      url = await urlFor(rid, m.id);
    } catch (e) {
      if (target.isConnected) {
        target.innerHTML = btn("retryFile", "\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0443", "refresh-cw");
        bind("retryFile", () => showFile(m, false, album));
        bind("saveFile", () => showFile(m, true));
      }
      return;
    }
    if (!target.isConnected) return;
    target.innerHTML = m.kind === "photo" ? `<img src="${url}" alt="\u0424\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u044F">` : `<video controls playsinline autoplay src="${url}"></video>`;
    bind("saveFile", () => saveUrl(url, m.filename));
    return;
  }
  saveUrl(await urlFor(rid, m.id), m.filename);
}
function saveUrl(url, name) {
  const a = document.createElement("a");
  a.href = url;
  a.download = name || "\u0424\u0430\u0439\u043B";
  a.rel = "noopener";
  document.body.append(a);
  a.click();
  a.remove();
}
async function library() {
  const rid = state.active, items = [];
  sheet(
    "\u041C\u0435\u0434\u0438\u0430 \u0438 \u0444\u0430\u0439\u043B\u044B",
    '<div id="library" class="stack"></div>' + btn("moreFiles", "\u0417\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0435\u0449\u0451")
  );
  const parent = $("#library");
  async function more2() {
    const out = await api("mediaList", { room: rid, before: items.at(-1)?.id });
    if (!parent.isConnected) return;
    items.push(...out.items);
    $("#moreFiles").hidden = out.items.length < 60;
    parent.insertAdjacentHTML(
      "beforeend",
      out.items.map(
        (m) => `<div class="libraryItem">${attachment(m, rid)}${circle("goto" + m.id, "\u041A \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044E", "arrow-up-right")}</div>`
      ).join("")
    );
    if (!items.length)
      parent.innerHTML = showEmpty("images", "\u0417\u0434\u0435\u0441\u044C \u043F\u043E\u043A\u0430 \u043D\u0435\u0442 \u0444\u0430\u0439\u043B\u043E\u0432");
    for (const m of out.items)
      bind("goto" + m.id, () => {
        close();
        return state.jump(m.id);
      });
  }
  parent.onclick = safe((e) => {
    const b = e.target.closest("[data-voice],[data-media]");
    if (!b) return;
    const m = items.find((m2) => m2.id === +(b.dataset.media || b.dataset.voice));
    if (m) return b.dataset.voice ? audioPlayer(b, m) : showFile(m);
  });
  bind("moreFiles", more2);
  await more2();
}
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
function attach(files, manual = "", durationSec = 0) {
  if (!files?.length) return;
  if (files.length > 10) throw problem("\u0417\u0430 \u0440\u0430\u0437 \u043C\u043E\u0436\u043D\u043E \u043F\u0440\u0438\u043A\u0440\u0435\u043F\u0438\u0442\u044C \u0434\u043E 10 \u0444\u0430\u0439\u043B\u043E\u0432");
  const rid = state.active;
  if (files.some((f) => !f.size || f.size > 20 * 1024 * 1024))
    throw problem("\u041A\u0430\u0436\u0434\u044B\u0439 \u0444\u0430\u0439\u043B \u0434\u043E\u043B\u0436\u0435\u043D \u0431\u044B\u0442\u044C \u043E\u0442 1 \u0431\u0430\u0439\u0442\u0430 \u0434\u043E 20 \u041C\u0411");
  const urls = files.map((f) => URL.createObjectURL(f));
  if (!manual) files = files.map((f) => {
    const mime = { jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", webp: "image/webp", gif: "image/gif", mov: "video/quicktime", mp4: "video/mp4", m4v: "video/mp4", webm: "video/webm" }[f.name.split(".").pop().toLowerCase()];
    return typeof mime === "string" && (!f.type || f.type === "application/octet-stream" || f.type === "video/x-m4v") ? new File([f], f.name, { type: mime }) : f;
  });
  const types = files.map((f) => manual || mediaKind(f));
  const ctl = new AbortController();
  const label = manual === "voice" ? "\u0413\u043E\u043B\u043E\u0441\u043E\u0432\u043E\u0435 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435" : manual === "round" ? "\u0412\u0438\u0434\u0435\u043E\u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435" : files.length > 1 ? "\u0412\u043B\u043E\u0436\u0435\u043D\u0438\u044F" : "\u0412\u043B\u043E\u0436\u0435\u043D\u0438\u0435";
  const cards = files.map((f, i) => {
    const preview = types[i] === "photo" ? `<img class="preview" alt="\u0424\u043E\u0442\u043E" src="${urls[i]}">` : types[i] === "video" || types[i] === "round" ? `<video class="preview ${types[i]}" controls playsinline src="${urls[i]}"></video>` : ["audio", "voice"].includes(types[i]) ? `<audio class="preview" controls src="${urls[i]}"></audio>` : I("file", 28);
    return `<div class="previewItem">${preview}<small>${h(f.name)} \xB7 ${bytesLabel(f.size)}</small></div>`;
  });
  sheet(
    label,
    `<div class="attachments">${cards.join("")}</div><form><textarea name="caption" rows="2" maxlength="4000" placeholder="\u041F\u043E\u0434\u043F\u0438\u0441\u044C" aria-label="\u041F\u043E\u0434\u043F\u0438\u0441\u044C"></textarea>
 ${!manual && types.some((t) => ["photo", "video"].includes(t)) ? '<label class="check"><input name="document" type="checkbox">\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u043E\u0440\u0438\u0433\u0438\u043D\u0430\u043B\u044B \u043A\u0430\u043A \u0444\u0430\u0439\u043B\u044B</label>' : ""}
 <small id="uploadState">\u0414\u043E 20 \u041C\u0411 \u043D\u0430 \u0444\u0430\u0439\u043B</small>${submit("\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C", "arrow-up")}</form>`,
    "",
    () => {
      ctl.abort();
      urls.forEach((u) => URL.revokeObjectURL(u));
    }
  );
  const nonces = files.map(() => crypto.randomUUID());
  const progress2 = $("#uploadState");
  const album = files.length > 1 && types.every((type) => type === "photo" || type === "video") ? crypto.randomUUID() : void 0;
  const uploaded = [];
  let index = 0;
  form(async ({ caption, document: document2 }) => {
    for (; index < files.length; index++) {
      if (rid !== state.active || ctl.signal.aborted) return;
      let f = files[index], kind = document2 && ["photo", "video"].includes(types[index]) ? "file" : types[index];
      progress2.textContent = "\u041E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u044E " + (index + 1) + " \u0438\u0437 " + files.length + "\u2026";
      if (kind === "photo" && f.type !== "image/gif") f = await photoFile(f);
      const out = uploaded[index] ||= await api(
        "upload",
        { room: rid, kind, duration: durationSec },
        f,
        ctl.signal
      );
      if (ctl.signal.aborted || rid !== state.active) return;
      await state.send(
        { file: out.file, album: document2 ? void 0 : album, text: index ? "" : caption, nonce: nonces[index] },
        false
      );
    }
    if (progress2.isConnected) close();
  });
}
function capture(video = false) {
  if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder)
    throw problem("\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442 \u0437\u0430\u043F\u0438\u0441\u044C");
  if (state.phone?.busy) throw problem("\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0437\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u0435 \u0437\u0432\u043E\u043D\u043E\u043A");
  const rid = state.active;
  const host = $("#inlineRecording");
  if (!host || !host.hidden) return;
  if (modal.open) close();
  $("#write")?.blur();
  const picker = $("#picker");
  if (picker) picker.hidden = true;
  host.hidden = false;
  const dock = host.closest(".dockInner");
  dock.classList.add("isRecording");
  for (const a of $$(".sound audio,#voiceBar audio")) a.pause();
  let context, stopMeter, pausedAt = 0, pausedTotal = 0, finished = 0;
  if (!video && window.AudioContext) try {
    context = new AudioContext();
    context.resume().catch(() => {
    });
  } catch {
  }
  const elapsed = () => Math.max(0, ((finished || pausedAt || Date.now()) - start - pausedTotal) / 1e3);
  let stream, recorder, start, timer2, cancelled = false;
  const stop2 = () => {
    clearInterval(timer2);
    stopMeter?.();
    if (context && context.state !== "closed") context.close().catch(() => {
    });
    stream?.getTracks().forEach((t) => t.stop());
  };
  const controller = new AbortController();
  const preview = { url: "" };
  const observer = new MutationObserver(() => {
    if (!host.isConnected || state.active !== rid) dismiss();
  });
  function dismiss() {
    if (cancelled) return;
    cancelled = true;
    controller.abort();
    observer.disconnect();
    if (recorder && recorder.state !== "inactive") recorder.stop();
    stop2();
    if (preview.url) URL.revokeObjectURL(preview.url);
    host.replaceChildren();
    host.hidden = true;
    dock.classList.remove("isRecording");
  }
  observer.observe($("#root"), { subtree: true, childList: true });
  host.innerHTML = `<div class="record">${video ? '<video id="mirror" autoplay muted playsinline></video>' : '<canvas id="levels" width="480" height="112" aria-label="\u0423\u0440\u043E\u0432\u0435\u043D\u044C \u043C\u0438\u043A\u0440\u043E\u0444\u043E\u043D\u0430"></canvas>'}<b id="counter">00:00</b><small>${video ? "\u0414\u043E 60 \u0441\u0435\u043A\u0443\u043D\u0434" : "\u0414\u043E 5 \u043C\u0438\u043D\u0443\u0442 \xB7 \u043C\u043E\u0436\u043D\u043E \u043F\u0440\u043E\u0441\u043B\u0443\u0448\u0430\u0442\u044C \u043F\u0435\u0440\u0435\u0434 \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u043E\u0439"}</small></div><div class="voiceControls">${video ? "" : btn("pauseRecord", "\u041F\u0430\u0443\u0437\u0430", "pause")}${btn("stopRecord", video ? "\u0417\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u044C" : "\u0413\u043E\u0442\u043E\u0432\u043E", "square", "btn primary")}</div>${btn("cancelRecord", "\u041E\u0442\u043C\u0435\u043D\u0430")}`;
  bind("cancelRecord", dismiss);
  const button2 = $("#stopRecord");
  button2.disabled = true;
  if (!video) $("#pauseRecord").disabled = true;
  return (async () => {
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        video: video ? {
          facingMode: "user",
          width: { ideal: 480 },
          height: { ideal: 480 }
        } : false,
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true, channelCount: 1 }
      });
      if (cancelled) return stop2();
      if (video) {
        $("#mirror").srcObject = stream;
        $("#mirror").play().catch(() => {
        });
      }
      const options3 = video ? ["video/mp4", "video/webm;codecs=vp8,opus", "video/webm"] : ["audio/webm;codecs=opus", "audio/mp4", "audio/ogg;codecs=opus"];
      const mimeType = options3.find((t) => MediaRecorder.isTypeSupported(t));
      const parts = [];
      recorder = new MediaRecorder(stream, {
        ...mimeType ? { mimeType } : {},
        audioBitsPerSecond: 96e3,
        videoBitsPerSecond: 9e5
      });
      recorder.ondataavailable = (e) => {
        if (e.data.size) parts.push(e.data);
      };
      recorder.onerror = () => {
        if (!cancelled) {
          dismiss();
          toast("\u0417\u0430\u043F\u0438\u0441\u044C \u043F\u0440\u0435\u0440\u0432\u0430\u043D\u0430");
        }
      };
      recorder.onstop = safe(() => {
        stop2();
        if (cancelled || rid !== state.active) return;
        const type = recorder.mimeType.split(";")[0] || parts[0]?.type.split(";")[0] || options3[0].split(";")[0];
        const file = new File(
          parts,
          video ? "\u0412\u0438\u0434\u0435\u043E." + type.split("/")[1] : "\u0413\u043E\u043B\u043E\u0441." + (type === "audio/mp4" ? "m4a" : type.split("/")[1]),
          { type }
        );
        if (!file.size) {
          dismiss();
          throw problem("\u0417\u0430\u043F\u0438\u0441\u044C \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u043A\u043E\u0440\u043E\u0442\u043A\u0430\u044F");
        }
        const duration2 = Math.max(1, Math.round(elapsed()));
        const kind = video ? "round" : "voice";
        preview.url = URL.createObjectURL(file);
        host.innerHTML = `<div class="record previewRecording">${video ? `<video class="preview round" playsinline controls src="${preview.url}" aria-label="\u041F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043A\u0440\u0443\u0436\u043E\u043A"></video>` : `<audio class="preview" controls src="${preview.url}" aria-label="\u041F\u0440\u043E\u0441\u043B\u0443\u0448\u0430\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u044C"></audio>`}
          <small id="recordingStatus" role="status">\u0417\u0430\u043F\u0438\u0441\u044C \u0433\u043E\u0442\u043E\u0432\u0430 \u043A \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0435</small></div>
          <div class="voiceControls">${btn("cancelRecord", "\u041E\u0442\u043C\u0435\u043D\u0430", "x")}${btn("sendRecording", "\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C", "arrow-up", "btn primary")}</div>`;
        bind("cancelRecord", dismiss);
        const nonce = crypto.randomUUID();
        let uploaded;
        bind("sendRecording", async () => {
          const sendButton = $("#sendRecording");
          const status = $("#recordingStatus");
          sendButton.disabled = true;
          status.textContent = "\u041E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u043C\u2026";
          try {
            uploaded ||= (await api("upload", { room: rid, kind, duration: duration2 }, file, controller.signal)).file;
            if (cancelled || state.active !== rid) return;
            await state.send({ file: uploaded, text: "", nonce }, false);
            dismiss();
          } catch (e) {
            if (!cancelled) status.textContent = e.show || e.status ? e.message : "\u0417\u0430\u043F\u0438\u0441\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u043B\u0430\u0441\u044C. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0435\u0449\u0451 \u0440\u0430\u0437.";
          } finally {
            sendButton.disabled = false;
          }
        });
      });
      if (video) recorder.start();
      else recorder.start(500);
      start = Date.now();
      button2.disabled = false;
      if (!video) {
        try {
          stopMeter = startMeter(stream, context);
        } catch {
        }
        const pause = $("#pauseRecord");
        pause.disabled = false;
        bind("pauseRecord", () => {
          if (recorder.state === "recording") {
            recorder.pause();
            pausedAt = Date.now();
            $("#levels").dataset.paused = "yes";
          } else if (recorder.state === "paused") {
            recorder.resume();
            pausedTotal += Date.now() - pausedAt;
            pausedAt = 0;
            delete $("#levels").dataset.paused;
          }
          const label = pausedAt ? "\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C" : "\u041F\u0430\u0443\u0437\u0430";
          pause.innerHTML = I(pausedAt ? "play" : "pause", 18) + label;
          pause.title = label;
          pause.setAttribute("aria-label", label);
        });
      }
      const end = () => {
        finished = pausedAt || Date.now();
        button2.disabled = true;
        if (!video) $("#pauseRecord").disabled = true;
        if (recorder.state !== "inactive") recorder.stop();
      };
      bind("stopRecord", end);
      timer2 = setInterval(() => {
        const seconds = elapsed();
        $("#counter").textContent = duration(seconds);
        if (seconds >= (video ? 60 : 300)) end();
      }, 250);
    } catch (e) {
      stop2();
      if (!cancelled) {
        dismiss();
        throw e;
      }
    }
  })();
}

// web/community.js
async function support() {
  sheet("\u0411\u043E\u0442 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0438", '<p id="supportPeople" class="muted" role="status">\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043C \u043A\u043E\u043C\u0430\u043D\u0434\u0443\u2026</p>');
  const marker = $("#supportPeople");
  const { members } = await api("supportTeam");
  if (!marker.isConnected) return;
  const available = members.filter((p) => p.nick !== state.me.nick);
  sheet("\u0411\u043E\u0442 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0438", available.length ? `<p>\u041A\u043E\u043C\u0443 \u043D\u0430\u043F\u0438\u0441\u0430\u0442\u044C?</p><div class="menu">${available.map((p, i) => entry("supportPerson" + i, p.name, "headphones", "@" + p.nick)).join("")}</div>` : '<p class="muted">\u0421\u0435\u0439\u0447\u0430\u0441 \u043D\u0435\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B\u0445 \u0441\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A\u043E\u0432 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0438.</p>');
  available.forEach((p, i) => bind("supportPerson" + i, () => state.person(p.nick)));
}
async function editSupport(back2) {
  const marker = $("#modalTitle");
  const { members } = await api("supportTeam");
  if (!marker.isConnected) return;
  sheet("\u041A\u043E\u043C\u0430\u043D\u0434\u0430 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0438", `<form>
    ${[0, 1, 2].map((i) => `<label>\u0421\u043E\u0442\u0440\u0443\u0434\u043D\u0438\u043A ${i + 1}<input name="support${i}" value="${h(members[i]?.nick)}"
      placeholder="@\u043D\u0438\u043A" autocapitalize="off" autocomplete="off" maxlength="25"></label>`).join("")}
    ${submit("\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043A\u043E\u043C\u0430\u043D\u0434\u0443")}</form>${btn("backCommunity", "\u0412 \u0430\u0434\u043C\u0438\u043D-\u043F\u0430\u043D\u0435\u043B\u044C")}`);
  bind("backCommunity", back2);
  form(async (fields) => {
    await api("adminSupport", { members: Object.values(fields).map((n) => n.trim()).filter(Boolean) });
    toast("\u041A\u043E\u043C\u0430\u043D\u0434\u0430 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0438 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0430");
    await back2();
  });
}
function editAnnouncement(back2) {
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
  bind("backCommunity", back2);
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
    if (!ctl.signal.aborted) await back2();
  });
  bind("unpublishAnnouncement", async () => {
    await api("adminAnnouncement", { remove: true });
    if (ctl.signal.aborted) return;
    await state.sync();
    if (!ctl.signal.aborted) await back2();
  });
}
async function viewAnnouncement() {
  const notice = state.announcement;
  if (!notice) {
    sheet("\u041E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435", '<p class="muted">\u0421\u0435\u0439\u0447\u0430\u0441 \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0439 \u043D\u0435\u0442.</p>');
    return;
  }
  let url;
  const ctl = new AbortController();
  sheet(notice.title, `<div id="announcementImage" hidden></div><p class="announcementBody">${h(notice.body)}</p>`, "", () => {
    ctl.abort();
    if (url) URL.revokeObjectURL(url);
  });
  const image = $("#announcementImage");
  if (!notice.file) return;
  const blob = await api("announcementFile", { published: notice.published }, null, ctl.signal);
  if (ctl.signal.aborted) return;
  url = URL.createObjectURL(blob);
  image.innerHTML = `<img src="${url}" alt="\u0424\u043E\u0442\u043E \u043E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u044F">`;
  image.hidden = false;
}
function announcementBanner() {
  const el = $("#announcementBanner");
  if (!el) return;
  const notice = state.announcement;
  const key2 = "announcement." + state.me.id;
  el.hidden = !notice || state.view !== "chats" || prefs(key2) === notice.published;
  if (el.hidden || el.dataset.published === String(notice.published)) return;
  el.dataset.published = notice.published;
  el.innerHTML = entry("readAnnouncement", notice.title, "megaphone", "\u041E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435") + btn("dismissAnnouncement", "\u0421\u043A\u0440\u044B\u0442\u044C", "x", "circle");
  bind("readAnnouncement", viewAnnouncement);
  bind("dismissAnnouncement", () => {
    setPref(key2, notice.published);
    el.hidden = true;
  });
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
function savePhoneNumber(number) {
  setPref(key("number"), number);
  dismissPhoneOffer();
}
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
  const number = prefs(key("number"), "");
  const contacts2 = prefs(key("list"), []);
  sheet("\u0422\u0435\u043B\u0435\u0444\u043E\u043D \u0438 \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u044B", `
    <form id="phoneNumberForm"><label>\u041D\u043E\u043C\u0435\u0440 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430<input type="tel" name="phone" inputmode="tel"
      autocomplete="tel" placeholder="+7 9XX XXX-XX-XX" value="${h(number)}" required></label>
    <small>\u0424\u043E\u0440\u043C\u0430\u0442 +7 9XX XXX-XX-XX. \u041D\u043E\u043C\u0435\u0440 \u0438 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0435 \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u044B \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u044E\u0442\u0441\u044F \u043D\u0430 \u044D\u0442\u043E\u043C \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435.</small>
    ${submit("\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043D\u043E\u043C\u0435\u0440")}</form>
    ${canPickContacts() ? btn("pickPhoneContacts", "\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u044B", "users-round", "btn primary") : '<p class="muted">\u0412 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435 \u043C\u043E\u0436\u043D\u043E \u0438\u043C\u043F\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u044B \u0438\u0437 \u0444\u0430\u0439\u043B\u0430 vCard (.vcf).</p>'}
    ${btn("importVcard", "\u0418\u043C\u043F\u043E\u0440\u0442 \u0438\u0437 vCard", "download")}
    ${contacts2.length ? "<h3>\u041A\u043E\u043D\u0442\u0430\u043A\u0442\u044B \u043D\u0430 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435</h3>" : ""}
    <div class="menu">${contacts2.map((p, i) => entry("phoneInvite" + i, p.name, "user-round", p.tel)).join("")}</div>
    ${number || contacts2.length ? btn("clearPhoneContacts", "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0434\u0430\u043D\u043D\u044B\u0435 \u0441 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430", "trash-2") : ""}`);
  const intact = () => state.me?.id === account && Boolean($("#phoneNumberForm"));
  form(({ phone: phone2 }) => {
    savePhoneNumber(normalizePhoneNumber(phone2));
    toast("\u041D\u043E\u043C\u0435\u0440 \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D");
    phoneContacts();
  }, "#phoneNumberForm");
  bind("pickPhoneContacts", async () => {
    try {
      const contacts3 = await navigator.contacts.select(["name", "tel"], { multiple: true });
      if (!intact() || !contacts3.length) return;
      mergeContacts(contacts3);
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
    const contacts3 = text.replace(/\r?\n[ \t]/g, "").split(/BEGIN:VCARD/i).slice(1, 201).map((card) => ({
      name: [card.match(/^FN(?:;[^:]*)?:(.*)$/im)?.[1]?.trim()],
      tel: [...card.matchAll(/^TEL(?:;[^:]*)?:(.*)$/gim)].map((match) => match[1].replace(/^tel:/i, ""))
    }));
    if (!contacts3.some((contact2) => contact2.tel.length)) throw problem("\u0412 \u0444\u0430\u0439\u043B\u0435 \u043D\u0435\u0442 \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u043E\u0432 \u0441 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430\u043C\u0438.");
    mergeContacts(contacts3);
    dismissPhoneOffer();
    phoneContacts();
  });
  bind("clearPhoneContacts", () => {
    setPref(key("number"), "");
    setPref(key("list"), []);
    phoneContacts();
  });
  for (const [i, p] of contacts2.entries()) bind("phoneInvite" + i, () => {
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
function offerPhoneContacts() {
  const el = $("#phoneContactsOffer");
  if (!el || !state.me || !matchMedia("(pointer:coarse)").matches || prefs(key("seen"), false)) return;
  el.innerHTML = `<div class="pushOfferTitle">${I("users-round", 20)}<div><b>\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0442\u0435\u043B\u0435\u0444\u043E\u043D \u0438 \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u044B?</b>
    <small>\u0412\u044B\u0431\u0435\u0440\u0438 \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u044B, \u0447\u0442\u043E\u0431\u044B \u043F\u0440\u0438\u0433\u043B\u0430\u0448\u0430\u0442\u044C \u0438\u0445 \u0432 ssait.</small></div></div>
    <div class="pushOfferActions">${btn("setupPhone", "\u041D\u0430\u0441\u0442\u0440\u043E\u0438\u0442\u044C", "", "btn primary")}${btn("laterPhone", "\u041F\u043E\u0437\u0436\u0435")}</div>`;
  el.hidden = false;
  bind("setupPhone", () => {
    dismissPhoneOffer();
    phoneContacts();
  });
  bind("laterPhone", dismissPhoneOffer);
}

// web/onboarding.js
var themes = [["auto", "\u041A\u0430\u043A \u0432 \u0441\u0438\u0441\u0442\u0435\u043C\u0435"], ["light", "\u0421\u0432\u0435\u0442\u043B\u0430\u044F"], ["dark", "\u0422\u0451\u043C\u043D\u0430\u044F"]];
var accents = [["orange", "\u041A\u043E\u0440\u0430\u043B\u043B"], ["violet", "\u0421\u0438\u0440\u0435\u043D\u0435\u0432\u044B\u0439"], ["blue", "\u0418\u043D\u0434\u0438\u0433\u043E"], ["mint", "\u041C\u044F\u0442\u043D\u044B\u0439"]];
function isAndroidApp() {
  if (new URLSearchParams(location.search).get("app") === "android") {
    setPref("androidApp", true);
    return true;
  }
  return Boolean(prefs("androidApp"));
}
function options(choices, selected2) {
  return choices.map(([value, label]) => `<option value="${value}" ${value === selected2 ? "selected" : ""}>${label}</option>`).join("");
}
function offerOnboarding() {
  const u = state.me;
  const key2 = "onboarding." + u.id;
  if (!isAndroidApp() || prefs(key2) || location.hash || $("#modal").open) return false;
  sheet("\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430 ssait", `<form id="firstProfileSetup">
    <label>\u0418\u043C\u044F \u0432 \u043C\u0435\u0441\u0441\u0435\u043D\u0434\u0436\u0435\u0440\u0435<input name="name" autocomplete="nickname" maxlength="36" value="${h(u.name)}" required></label>
    <label>\u041E \u0441\u0435\u0431\u0435<textarea name="bio" rows="2" maxlength="160" placeholder="\u041D\u0435\u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u043E">${h(u.bio)}</textarea></label>
    <div class="row onboardingAppearance">
      <label>\u0422\u0435\u043C\u0430<select name="theme">${options(themes, prefs("theme", "auto"))}</select></label>
      <label>\u0426\u0432\u0435\u0442<select name="accent">${options(accents, prefs("accent", "orange"))}</select></label>
    </div>
    <label>\u041D\u043E\u043C\u0435\u0440 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430<input name="phone" type="tel" autocomplete="tel" inputmode="tel" placeholder="+7 9XX XXX-XX-XX"></label>
    <small>\u041D\u043E\u043C\u0435\u0440 \u043C\u043E\u0436\u043D\u043E \u043F\u0440\u043E\u043F\u0443\u0441\u0442\u0438\u0442\u044C. \u0415\u0441\u043B\u0438 \u0443\u043A\u0430\u0436\u0435\u0442\u0435 \u0435\u0433\u043E, \u043E\u043D \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u0441\u044F \u043D\u0430 \u044D\u0442\u043E\u043C \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435.</small>
    ${submit("\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C")}</form>${btn("skipProfileSetup", "\u041F\u043E\u0437\u0436\u0435")}`);
  bind("skipProfileSetup", () => {
    setPref(key2, true);
    close();
  });
  form(async ({ name, bio, theme, accent, phone: phone2 }, el) => {
    const number = phone2.trim() ? normalizePhoneNumber(phone2) : "";
    if (name.trim() !== u.name || bio.trim() !== u.bio)
      await api("profile", { nick: u.nick, name, bio });
    if (!el.isConnected || state.me?.id !== u.id) return;
    setPref("theme", theme);
    setPref("accent", accent);
    if (number) savePhoneNumber(number);
    setPref(key2, true);
    applyTheme();
    close();
    await state.sync();
  }, "#firstProfileSetup");
  return true;
}

// web/stickers.js
var memeStickers = [
  ["\u2615", "\u042F \u0432 \u0440\u0435\u0441\u0443\u0440\u0441\u0435", "#ffe6ab"],
  ["\u{1F986}", "\u042D\u0442\u043E \u0431\u0430\u0437\u0430", "#a3e6e1"],
  ["\u{1F31A}", "\u041D\u0443 \u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C", "#dbceff"],
  ["\u{1FAE0}", "\u0412\u0441\u0451 \u043F\u043E \u043F\u043B\u0430\u043D\u0443", "#ffd1dc"],
  ["\u{1F440}", "\u0412\u0438\u0436\u0443 \u0434\u0432\u0438\u0436", "#b8e3ff"],
  ["\u{1F9A5}", "\u0429\u0430, \u043F\u044F\u0442\u044C \u043C\u0438\u043D\u0443\u0442", "#ffdbb0"],
  ["\u{1FABF}", "\u042F \u0442\u0443\u0442 \u0433\u043B\u0430\u0432\u043D\u044B\u0439", "#c6f6a8"],
  ["\u{1F9C3}", "\u041C\u043E\u0437\u0433 \u043D\u0430 \u043F\u0430\u0443\u0437\u0435", "#f1cafa"],
  ["\u{1FAE1}", "\u041F\u0440\u0438\u043D\u044F\u0442\u043E, \u0431\u043E\u0441\u0441", "#aee9da"],
  ["\u{1F408}", "\u0421\u0435\u0440\u044C\u0451\u0437\u043D\u044B\u0439 \u043A\u043E\u0442", "#ffc9b1"],
  ["\u{1F37F}", "\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0430\u0439", "#f9e89e"],
  ["\u{1F576}", "\u0423\u0440\u043E\u0432\u0435\u043D\u044C: \u043B\u0435\u0433\u0435\u043D\u0434\u0430", "#c7d7ff"],
  ["\u{1F99D}", "\u042F \u0432\u0441\u0451 \u0432\u0438\u0434\u0435\u043B", "#c9dded"],
  ["\u{1F680}", "\u0412\u0437\u043B\u0435\u0442\u0430\u0435\u043C", "#c0e8ff"],
  ["\u{1F9E0}", "\u0418\u043D\u0442\u0435\u0440\u0435\u0441\u043D\u044B\u0439 \u0445\u043E\u0434", "#f7cae6"],
  ["\u{1F5FF}", "\u0411\u0435\u0437 \u043A\u043E\u043C\u043C\u0435\u043D\u0442\u0430\u0440\u0438\u0435\u0432", "#d8e1e9"],
  ["\u{1F62E}", "\u0412\u043E\u0442 \u044D\u0442\u043E \u043F\u043E\u0432\u043E\u0440\u043E\u0442", "#fcd6a5"],
  ["\u{1F4A4}", "\u0412\u044B\u0448\u0435\u043B \u0438\u0437 \u0447\u0430\u0442\u0430", "#dedbff"],
  ["\u{1F91D}", "\u0414\u043E\u0433\u043E\u0432\u043E\u0440\u0438\u043B\u0438\u0441\u044C", "#b5edbf"],
  ["\u{1F438}", "\u0421\u043F\u043E\u043A\u043E\u0439\u043D\u043E, \u044F \u043F\u0440\u043E\u0444\u0438", "#d9f3af"],
  ["\u{1F9EF}", "\u0413\u043E\u0440\u0438\u043C \u043A\u0440\u0430\u0441\u0438\u0432\u043E", "#ffc2a8"],
  ["\u{1F427}", "\u042F \u043F\u0440\u043E\u0441\u0442\u043E \u043C\u0438\u043C\u043E", "#c7e9fc"],
  ["\u26A1", "\u0411\u044B\u0441\u0442\u0440\u043E \u0438 \u0441\u0442\u0440\u0430\u043D\u043D\u043E", "#e1d3ff"],
  ["\u{1F32E}", "\u041F\u0435\u0440\u0435\u0440\u044B\u0432 \u043D\u0430 \u043C\u0435\u043C\u044B", "#ffe5bb"]
];
var storage = () => "stickers." + state.me?.id;
var saved = () => prefs(storage() + ".favorites", []);
var recent = () => prefs(storage() + ".recent", []);
var isFavorite = (key2) => saved().includes(key2);
function stickerKeys(tab) {
  return tab === "favorites" ? saved() : tab === "recent" ? recent() : [...memeStickers.map((_, i) => "m" + i), ...Array.from({ length: 12 }, (_, i) => "s" + (i + 1))];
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
function rememberSticker(key2) {
  setList(storage() + ".recent", [key2, ...recent().filter((value) => value !== key2)].slice(0, 24));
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
  if (key2.startsWith("c")) {
    const blob2 = await api("stickerFavoriteFile", { key: key2 });
    return new File([blob2], "ssait-sticker." + (blob2.type === "image/webp" ? "webp" : "png"), { type: blob2.type });
  }
  if (key2.startsWith("f")) {
    const file = await stickersTransaction("readonly", (store) => store.get(storage() + ":" + key2));
    if (!file) throw problem("\u042D\u0442\u043E\u0442 \u0441\u0442\u0438\u043A\u0435\u0440 \u0431\u044B\u043B \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D \u043D\u0430 \u0434\u0440\u0443\u0433\u043E\u043C \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435");
    return file;
  }
  if (key2.startsWith("s")) {
    const response = await fetch("./face" + Number(key2.slice(1)) + ".webp");
    if (!response.ok) throw problem("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u0442\u0438\u043A\u0435\u0440");
    return new File([await response.blob()], "ssait-sticker.webp", { type: "image/webp" });
  }
  const [icon, text, color] = memeStickers[Number(key2.slice(1))];
  const canvas = document.createElement("canvas");
  canvas.width = 400;
  canvas.height = 400;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(16, 25, 368, 338, 62);
  ctx.fill();
  ctx.fillStyle = "#252337";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "142px system-ui";
  ctx.fillText(icon, 200, 155);
  ctx.font = "bold 34px system-ui";
  ctx.fillText(text, 200, 295, 335);
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/webp", 0.89));
  if (!blob) throw problem("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0431\u0440\u0430\u0442\u044C \u0441\u0442\u0438\u043A\u0435\u0440");
  return new File([blob], "ssait-meme." + (blob.type === "image/webp" ? "webp" : "png"), { type: blob.type });
}
function downloadSticker(file) {
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = file.name || "ssait-sticker";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 2e3);
}

// web/chat-tools.js
async function bookmarksPanel() {
  sheet("\u041D\u0430 \u043F\u043E\u0442\u043E\u043C", '<div id="bookmarksList" class="menu"></div>');
  const list2 = $("#bookmarksList");
  let before;
  async function load() {
    const { items } = await api("bookmarks", { before });
    if (!list2.isConnected) return;
    if (!before && !items.length) list2.textContent = "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u0435 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435 \u0447\u0435\u0440\u0435\u0437 \u0435\u0433\u043E \u043C\u0435\u043D\u044E.";
    list2.insertAdjacentHTML("beforeend", items.map((m) => entry("savedJump" + m.id, m.body || (m.sticker ? "\u0421\u0442\u0438\u043A\u0435\u0440" : "\u0412\u043B\u043E\u0436\u0435\u043D\u0438\u0435"), "bookmark", m.author + " \xB7 " + brief(m.created))).join(""));
    for (const m of items) bind("savedJump" + m.id, async () => {
      await state.open(m.room);
      await state.jump(m.id);
    });
    if (items.length === 40) {
      before = items.at(-1).id;
      list2.insertAdjacentHTML("beforeend", btn("moreBookmarks", "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0435\u0449\u0451"));
      bind("moreBookmarks", async () => {
        $("#moreBookmarks").remove();
        await load();
      });
    }
  }
  await load();
}
async function topicsPanel(r, openTopic) {
  sheet("\u0422\u0435\u043C\u044B \u0433\u0440\u0443\u043F\u043F\u044B", '<p id="topicsLoading" role="status">\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043C \u0442\u0435\u043C\u044B\u2026</p>');
  const marker = $("#topicsLoading");
  const { topics } = await api("topics", { room: r.id });
  if (!marker.isConnected) return;
  sheet("\u0422\u0435\u043C\u044B \u0433\u0440\u0443\u043F\u043F\u044B", `
    <div class="menu">${entry("allTopics", "\u0412\u0441\u0435 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F", "messages-square")}
      ${topics.map((topic) => entry("topic" + topic.id, topic.name, "hash")).join("")}</div>
    ${manage(r, 1) ? `<form><label>\u041D\u043E\u0432\u0430\u044F \u0442\u0435\u043C\u0430<input name="name" maxlength="36" required></label>${submit("\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u0442\u0435\u043C\u0443")}</form>` : ""}`);
  bind("allTopics", () => openTopic(null));
  for (const topic of topics) bind("topic" + topic.id, () => openTopic(topic));
  if (manage(r, 1)) form(async ({ name }) => openTopic(await api("newTopic", { room: r.id, name })));
}
async function joinRequests(r) {
  sheet("\u0417\u0430\u044F\u0432\u043A\u0438 \u043D\u0430 \u0432\u0441\u0442\u0443\u043F\u043B\u0435\u043D\u0438\u0435", '<div id="requestsList" class="stack"></div>');
  const list2 = $("#requestsList");
  const { requests } = await api("joinRequests", { room: r.id });
  if (!list2.isConnected) return;
  list2.innerHTML = requests.map((p) => `<article class="suggestion"><b>${h(p.name)} \xB7 @${h(p.nick)}</b>
    <div class="row">${btn("approve" + p.id, "\u041F\u0440\u0438\u043D\u044F\u0442\u044C")}${btn("deny" + p.id, "\u041E\u0442\u043A\u043B\u043E\u043D\u0438\u0442\u044C")}</div></article>`).join("") || "<p>\u0417\u0430\u044F\u0432\u043E\u043A \u043F\u043E\u043A\u0430 \u043D\u0435\u0442.</p>";
  for (const p of requests) for (const [prefix, accept] of [["approve", true], ["deny", false]]) {
    bind(prefix + p.id, async () => {
      await api("reviewJoin", { room: r.id, person: p.id, accept });
      await state.sync();
      if (list2.isConnected) await joinRequests(r);
    });
  }
}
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
  const list2 = $("#myPacks");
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
      if (!list2.isConnected) return;
      if (key2.startsWith("c")) files.push(key2.slice(1));
      else files.push((await api("upload", { room: room2, kind: "photo" }, await stickerFile(key2))).file);
    }
    const { token } = await api("createStickerPack", { title, files });
    if (list2.isConnected) packLink(token, title);
  });
  const { packs } = await api("myStickerPacks");
  if (!list2.isConnected) return;
  list2.innerHTML = packs.map((p, i) => `<div class="row">${entry("myPack" + i, p.title, "link")}${btn("revokePack" + i, "\u041E\u0442\u043A\u043B\u044E\u0447\u0438\u0442\u044C")}</div>`).join("");
  for (const [i, p] of packs.entries()) {
    bind("myPack" + i, () => packLink(p.token, p.title));
    bind("revokePack" + i, async () => {
      await api("revokeStickerPack", { token: p.token });
      toast("\u0421\u0441\u044B\u043B\u043A\u0430 \u043E\u0442\u043A\u043B\u044E\u0447\u0435\u043D\u0430");
      if (list2.isConnected) await stickerPacks();
    });
  }
}
async function openStickerPack(token) {
  sheet("\u041D\u0430\u0431\u043E\u0440 \u0441\u0442\u0438\u043A\u0435\u0440\u043E\u0432", '<p id="packLoading" role="status">\u041E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u043C \u043D\u0430\u0431\u043E\u0440\u2026</p>');
  const marker = $("#packLoading");
  const pack2 = await api("stickerPack", { token });
  if (!marker.isConnected) return;
  sheet(pack2.title, `<p>\u0421\u0442\u0438\u043A\u0435\u0440\u043E\u0432 \u0432 \u043D\u0430\u0431\u043E\u0440\u0435 \xB7 ${pack2.files.length}</p>
    <p id="packStatus" role="status"></p>${btn("savePack", "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0432\u0435\u0441\u044C \u043D\u0430\u0431\u043E\u0440", "plus", "btn primary")}`);
  const status = $("#packStatus");
  const imported = /* @__PURE__ */ new Set();
  bind("savePack", async () => {
    const button2 = $("#savePack");
    button2.disabled = true;
    try {
      for (const { position } of pack2.files) {
        if (!status.isConnected) return;
        if (imported.has(position)) continue;
        status.textContent = "\u0414\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u043E \xB7 " + imported.size + " \u0438\u0437 " + pack2.files.length;
        const blob = await api("stickerPackFile", { token, position });
        await keepSticker(new File([blob], "sticker", { type: blob.type }));
        imported.add(position);
      }
      close();
      toast("\u041D\u0430\u0431\u043E\u0440 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D \u0432 \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435");
    } finally {
      button2.disabled = false;
    }
  });
}

// web/notifications.js
var pushSupported = () => "serviceWorker" in navigator && "Notification" in window && "PushManager" in window;
function needsInstallation() {
  const apple = /iPad|iPhone|iPod/.test(navigator.userAgent) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
  return apple && !navigator.standalone && !matchMedia("(display-mode: standalone)").matches;
}
var workerRegistration;
function preparePushWorker() {
  if (!workerRegistration) {
    const scope = new URL("./", location.href);
    workerRegistration = navigator.serviceWorker.register(new URL("sw.js", scope).href, {
      scope: scope.href,
      updateViaCache: "none"
    }).catch((error) => {
      workerRegistration = null;
      throw error;
    });
  }
  return workerRegistration;
}
async function pushRegistration() {
  const timerAt = Date.now() + 8e3;
  const scope = new URL("./", location.href);
  let registered;
  try {
    const current = await navigator.serviceWorker.getRegistration(scope.href);
    registered = current?.scope === scope.href && current.active ? current : await preparePushWorker();
  } catch {
    throw problem("\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u0441\u043C\u043E\u0433 \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u0441\u0435\u0440\u0432\u0438\u0441 \u0443\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u0439 \u044D\u0442\u043E\u0433\u043E \u0447\u0430\u0442\u0430.");
  }
  if (registered.scope === scope.href) {
    do {
      if (registered.active?.state === "activated") return registered;
      await new Promise((resolve) => setTimeout(resolve, 150));
    } while (Date.now() < timerAt);
  }
  workerRegistration = null;
  throw problem("\u0421\u0435\u0440\u0432\u0438\u0441 \u0443\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u0439 \u0447\u0430\u0442\u0430 \u0435\u0449\u0451 \u0437\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u0442\u0441\u044F. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0441\u043D\u043E\u0432\u0430.");
}
async function inspectPush({ tryWithoutExisting = false } = {}) {
  const reg = await pushRegistration();
  let key2;
  try {
    key2 = Uint8Array.from(atob(state.vapid.replaceAll("-", "+").replaceAll("_", "/")), (c) => c.charCodeAt(0));
    if (key2.length !== 65 || key2[0] !== 4) throw Error();
  } catch {
    throw problem("\u0421\u0435\u0440\u0432\u0435\u0440 \u043F\u0435\u0440\u0435\u0434\u0430\u043B \u043D\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u043F\u043E\u0434\u043F\u0438\u0441\u043A\u0438.");
  }
  try {
    const existing = await reg.pushManager.getSubscription();
    const actual = new Uint8Array(existing?.options?.applicationServerKey || []);
    const keyMatches = actual.length === key2.length && actual.every((value, i) => value === key2[i]);
    return { reg, key: key2, existing, keyMatches };
  } catch {
    if (tryWithoutExisting) return { reg, key: key2, existing: null, keyMatches: false };
    throw problem("\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u0441\u043C\u043E\u0433 \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C \u043F\u043E\u0434\u043F\u0438\u0441\u043A\u0443 \u043D\u0430 \u044D\u0442\u043E\u043C \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435.");
  }
}
var preferenceKey = (id) => "pushEnabled." + id;
var fallbackKey = (id) => "pushWhileOpen." + id;
var fallbackEnabled = () => Boolean(state.me && prefs(fallbackKey(state.me.id)));
async function showLocalNotification(type = "test", room2) {
  const reg = await pushRegistration();
  try {
    await reg.showNotification("ssait", {
      body: type === "test" ? "\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u043F\u043E\u043A\u0430\u0437\u0430 \u0443\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u0439" : type === "call" ? "\u0412\u0445\u043E\u0434\u044F\u0449\u0438\u0439 \u0437\u0432\u043E\u043D\u043E\u043A" : "\u041D\u043E\u0432\u043E\u0435 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435",
      tag: type === "test" ? "ssait-local-test" : "ssait-" + type + "-" + room2,
      icon: new URL("notification.png", reg.scope).href,
      badge: new URL("notification-badge.png", reg.scope).href,
      data: { room: room2 }
    });
  } catch {
    throw problem("\u0423\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E \u043D\u0435 \u043F\u043E\u043A\u0430\u0437\u0430\u043B\u043E \u0443\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u0435. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u0435 \u0434\u043B\u044F ssait.");
  }
}
function notifyWhileOpen(type, room2) {
  if (document.hidden && fallbackEnabled() && window.Notification?.permission === "granted")
    void showLocalNotification(type, room2).catch(() => {
    });
}
async function enablePush({ renew = false } = {}) {
  if (Notification.permission !== "granted" && await Notification.requestPermission() !== "granted")
    throw problem("\u0420\u0430\u0437\u0440\u0435\u0448\u0438\u0442\u0435 \u0443\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F \u0432 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430\u0445 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430 \u0438\u043B\u0438 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u044F.");
  const id = state.me.id;
  const { reg, key: key2, existing, keyMatches } = await inspectPush({ tryWithoutExisting: true });
  setPref(preferenceKey(id), true);
  let sub;
  try {
    if (existing && (!keyMatches || renew)) await existing.unsubscribe();
    sub = keyMatches && !renew ? existing : await reg.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: key2
    });
  } catch {
    setPref(fallbackKey(id), true);
    dismissPushOffer();
    throw problem("\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u043E\u0442\u043A\u043B\u043E\u043D\u0438\u043B \u043F\u043E\u0434\u043F\u0438\u0441\u043A\u0443. \u0423\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B, \u043F\u043E\u043A\u0430 \u043C\u0435\u0441\u0441\u0435\u043D\u0434\u0436\u0435\u0440 \u043E\u0442\u043A\u0440\u044B\u0442.");
  }
  try {
    await api("subscribe", { subscription: sub.toJSON() });
  } catch (error) {
    if (error.status === 401) throw error;
    setPref(fallbackKey(id), true);
    dismissPushOffer();
    throw problem((error.status ? error.message + ". " : "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043F\u043E\u0434\u043F\u0438\u0441\u043A\u0443. ") + "\u0423\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B, \u043F\u043E\u043A\u0430 \u043C\u0435\u0441\u0441\u0435\u043D\u0434\u0436\u0435\u0440 \u043E\u0442\u043A\u0440\u044B\u0442.");
  }
  setPref(fallbackKey(id), false);
  dismissPushOffer();
  return sub;
}
async function disablePush(existing) {
  await api("unsubscribe");
  setPref(preferenceKey(state.me.id), false);
  setPref(fallbackKey(state.me.id), false);
  dismissPushOffer();
  if (existing) await existing.unsubscribe();
}
function dismissPushOffer() {
  if (state.me) setPref("pushOfferDismissed." + state.me.id, true);
  const banner = $("#pushOffer");
  if (banner) banner.hidden = true;
}
async function offerPush(openSettings) {
  const banner = $("#pushOffer");
  if (!banner || !state.me || !state.vapid) return;
  const id = state.me.id;
  const optedIn = prefs(preferenceKey(id));
  if (optedIn === false) return;
  const installFirst = needsInstallation();
  if (!installFirst && !pushSupported()) return;
  let repairFailed = false;
  if (!installFirst && Notification.permission === "granted") {
    try {
      const { existing, keyMatches } = await inspectPush();
      if (keyMatches && (await api("pushStatus", { endpoint: existing.endpoint })).enabled) {
        setPref(preferenceKey(id), true);
        setPref(fallbackKey(id), false);
        return;
      }
      const portal = optedIn === true || existing ? null : await navigator.serviceWorker.getRegistration("/");
      const legacySubscription = await portal?.pushManager.getSubscription();
      const legacyEnabled = legacySubscription && (await api("pushStatus", { endpoint: legacySubscription.endpoint })).enabled;
      if (optedIn === true || legacyEnabled) {
        await enablePush();
        return;
      }
    } catch {
      repairFailed = true;
    }
  }
  if (!repairFailed && !optedIn && prefs("pushOfferDismissed." + id) && (installFirst || Notification.permission !== "granted")) return;
  if (!banner.isConnected) return;
  const blocked = !installFirst && Notification.permission === "denied";
  const action = installFirst ? "\u041A\u0430\u043A \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C" : blocked ? "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438" : "\u0420\u0430\u0437\u0440\u0435\u0448\u0438\u0442\u044C";
  banner.innerHTML = `<div class="pushOfferTitle">${I("bell", 20)}<div><b>\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0443\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F?</b>
    <small>${installFirst ? "\u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 ssait \u0441 \u044D\u043A\u0440\u0430\u043D\u0430 \xAB\u0414\u043E\u043C\u043E\u0439\xBB \u0434\u043B\u044F \u0443\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u0439." : blocked ? "\u0423\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F \u0441\u0435\u0439\u0447\u0430\u0441 \u0437\u0430\u043F\u0440\u0435\u0449\u0435\u043D\u044B \u0432 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435." : repairFailed ? "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u043F\u043E\u0434\u043F\u0438\u0441\u043A\u0443. \u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435." : "\u0423\u0437\u043D\u0430\u0432\u0430\u0439\u0442\u0435 \u043E \u043D\u043E\u0432\u044B\u0445 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F\u0445 \u0438 \u0437\u0432\u043E\u043D\u043A\u0430\u0445."}</small></div></div>
    <div class="pushOfferActions">${btn("allowPushOffer", action, "", "btn primary")}${btn("laterPushOffer", "\u041F\u043E\u0437\u0436\u0435")}</div>`;
  banner.hidden = false;
  bind("laterPushOffer", dismissPushOffer);
  bind("allowPushOffer", async () => {
    if (installFirst) return install();
    if (blocked) return openSettings();
    const button2 = $("#allowPushOffer");
    button2.disabled = true;
    try {
      await enablePush();
      toast("\u0423\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u044B");
    } finally {
      button2.disabled = false;
    }
  });
}

// web/channel-comments.js
async function showComments(message, room2) {
  sheet("\u041A\u043E\u043C\u043C\u0435\u043D\u0442\u0430\u0440\u0438\u0438", `
    <div id="channelCommentList" class="stack" aria-live="polite"></div>
    <form id="channelCommentForm">
      <label>\u041A\u043E\u043C\u043C\u0435\u043D\u0442\u0430\u0440\u0438\u0439<textarea name="body" maxlength="700" rows="2" required></textarea></label>
      ${submit("\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C", "send")}
    </form>`);
  const list2 = $("#channelCommentList");
  let before;
  async function load(reset = false) {
    if (reset) before = null;
    const result = await api("channelComments", { room: room2, post: message.id, before });
    if (!list2.isConnected) return;
    if (reset) list2.replaceChildren();
    if (!before && !result.comments.length) list2.textContent = "\u041A\u043E\u043C\u043C\u0435\u043D\u0442\u0430\u0440\u0438\u0435\u0432 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442.";
    list2.insertAdjacentHTML("beforeend", result.comments.map((c) => `
      <article class="channelComment">
        ${avatar(c, "mini")}
        <div><b>${h(c.name)}${checkmark(c.verification)}</b> <small>${brief(c.created)}</small>
        <p dir="auto">${h(c.body)}</p>
        ${c.person === state.me.id || result.moderator ? btn("removeComment" + c.id, "\u0423\u0434\u0430\u043B\u0438\u0442\u044C", "trash-2", "plain") : ""}</div>
      </article>`).join(""));
    for (const c of result.comments) bind("removeComment" + c.id, async () => {
      await api("commentDelete", { room: room2, post: message.id, id: c.id });
      await load(true);
      await state.sync();
    });
    if (result.comments.length === 30) {
      before = result.comments.at(-1).id;
      list2.insertAdjacentHTML("beforeend", btn("olderComments", "\u0420\u0430\u043D\u0435\u0435"));
      bind("olderComments", async () => {
        $("#olderComments").remove();
        await load();
      });
    }
  }
  form(async ({ body }, el) => {
    if (!body.trim()) throw problem("\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043A\u043E\u043C\u043C\u0435\u043D\u0442\u0430\u0440\u0438\u0439.");
    await api("commentAdd", { room: room2, post: message.id, body });
    if (list2.isConnected) {
      el.reset();
      await load(true);
    }
    await state.sync();
  }, "#channelCommentForm");
  await load(true);
}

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

// web/assistant-api.js
var tasks = {
  draft: "\u041D\u0430\u043F\u0438\u0448\u0438 \u043A\u043E\u0440\u043E\u0442\u043A\u0438\u0439 \u0447\u0435\u0440\u043D\u043E\u0432\u0438\u043A \u043E\u0442\u0432\u0435\u0442\u0430 \u043D\u0430 \u0440\u0443\u0441\u0441\u043A\u043E\u043C \u043F\u043E \u043F\u0440\u043E\u0441\u044C\u0431\u0435 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F.",
  rewrite: "\u041F\u0435\u0440\u0435\u043F\u0438\u0448\u0438 \u0442\u0435\u043A\u0441\u0442 \u044F\u0441\u043D\u043E \u0438 \u0435\u0441\u0442\u0435\u0441\u0442\u0432\u0435\u043D\u043D\u043E \u043F\u043E-\u0440\u0443\u0441\u0441\u043A\u0438, \u0441\u043E\u0445\u0440\u0430\u043D\u0438 \u0441\u043C\u044B\u0441\u043B.",
  summary: "\u041A\u0440\u0430\u0442\u043A\u043E \u043F\u0435\u0440\u0435\u0441\u043A\u0430\u0436\u0438 \u0434\u0430\u043D\u043D\u044B\u0439 \u0442\u0435\u043A\u0441\u0442 \u043F\u043E-\u0440\u0443\u0441\u0441\u043A\u0438. \u041D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u044F\u0439 \u043D\u043E\u0432\u044B\u0445 \u0444\u0430\u043A\u0442\u043E\u0432."
};
var loading;
function loadCloudAssistant() {
  if (window.puter?.ai?.chat) return Promise.resolve(window.puter);
  loading ??= new Promise((resolve, reject) => {
    const script = document.createElement("script");
    const fail = () => {
      clearTimeout(timeout);
      script.remove();
      reject(new Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u044C\u0441\u044F \u043A Puter."));
    };
    const timeout = setTimeout(fail, 15e3);
    script.src = "https://js.puter.com/v2/";
    script.referrerPolicy = "no-referrer";
    script.onload = () => {
      clearTimeout(timeout);
      if (window.puter?.ai?.chat) resolve(window.puter);
      else fail();
    };
    script.onerror = fail;
    document.head.append(script);
  }).catch((error) => {
    loading = void 0;
    throw error;
  });
  return loading;
}
async function cloudDraft(puter, mode, text) {
  if (!Object.hasOwn(tasks, mode)) throw new Error("\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0437\u0430\u0434\u0430\u0447\u0443.");
  const result = await puter.ai.chat([
    { role: "system", content: tasks[mode] + " \u0412\u044B\u0432\u0435\u0434\u0438 \u0442\u043E\u043B\u044C\u043A\u043E \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442." },
    { role: "user", content: text.slice(0, 1800) }
  ], false, { model: "gpt-4.1-nano", max_tokens: 300 });
  const answer = result?.message?.content;
  if (typeof answer !== "string" || !answer.trim())
    throw new Error("\u041C\u043E\u0434\u0435\u043B\u044C \u0432\u0435\u0440\u043D\u0443\u043B\u0430 \u043F\u0443\u0441\u0442\u043E\u0439 \u043E\u0442\u0432\u0435\u0442. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u043F\u0435\u0440\u0435\u0444\u043E\u0440\u043C\u0443\u043B\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0437\u0430\u043F\u0440\u043E\u0441.");
  return answer.trim();
}

// web/assistant.js
function assistant({ apply } = {}) {
  let service;
  sheet("\u041E\u0431\u043B\u0430\u0447\u043D\u044B\u0439 \u043F\u043E\u043C\u043E\u0449\u043D\u0438\u043A", `
    <p id="assistantStatus" role="status">\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0430\u0435\u043C Puter\u2026</p>
    <div id="assistantConnect"></div>
    <form id="cloudDraft" hidden>
      <label>\u0417\u0430\u0434\u0430\u0447\u0430<select name="mode">
        <option value="draft">\u041D\u0430\u043F\u0438\u0441\u0430\u0442\u044C \u0447\u0435\u0440\u043D\u043E\u0432\u0438\u043A</option>
        <option value="rewrite">\u041F\u0435\u0440\u0435\u0444\u043E\u0440\u043C\u0443\u043B\u0438\u0440\u043E\u0432\u0430\u0442\u044C</option>
        <option value="summary">\u041A\u0440\u0430\u0442\u043A\u043E \u043F\u0435\u0440\u0435\u0441\u043A\u0430\u0437\u0430\u0442\u044C</option>
      </select></label>
      <label>\u0422\u0435\u043A\u0441\u0442 \u0438\u043B\u0438 \u043F\u0440\u043E\u0441\u044C\u0431\u0430<textarea name="text" maxlength="1800" rows="4" required placeholder="\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \u043F\u043E\u043C\u043E\u0433\u0438 \u0432\u0435\u0436\u043B\u0438\u0432\u043E \u043F\u0435\u0440\u0435\u043D\u0435\u0441\u0442\u0438 \u0432\u0441\u0442\u0440\u0435\u0447\u0443"></textarea></label>
      <small>\u041F\u0440\u0438 \u0437\u0430\u043F\u0440\u043E\u0441\u0435 \u0432\u0432\u0435\u0434\u0451\u043D\u043D\u044B\u0439 \u0437\u0434\u0435\u0441\u044C \u0442\u0435\u043A\u0441\u0442 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u0432 Puter. \u0414\u0435\u0439\u0441\u0442\u0432\u0443\u0435\u0442 \u0431\u0435\u0441\u043F\u043B\u0430\u0442\u043D\u044B\u0439 \u043C\u0435\u0441\u044F\u0447\u043D\u044B\u0439 \u043B\u0438\u043C\u0438\u0442 \u0441\u0435\u0440\u0432\u0438\u0441\u0430.</small>
      ${submit("\u041F\u043E\u043B\u0443\u0447\u0438\u0442\u044C \u043E\u0442\u0432\u0435\u0442", "sparkles")}
    </form>
    <div id="assistantResult" class="stack"></div>`);
  const result = $("#assistantResult");
  const status = $("#assistantStatus");
  const connect = $("#assistantConnect");
  const draft = $("#cloudDraft");
  const setStatus = (message) => {
    status.hidden = !message;
    status.textContent = message;
  };
  function renderAuth(force = false) {
    if (!status.isConnected) return;
    const signedIn = !force && service.auth.isSignedIn();
    draft.hidden = !signedIn;
    connect.replaceChildren();
    setStatus(signedIn ? "" : "\u0414\u043B\u044F \u043E\u0431\u043B\u0430\u0447\u043D\u043E\u0439 \u0433\u0435\u043D\u0435\u0440\u0430\u0446\u0438\u0438 \u0432\u043E\u0439\u0434\u0438\u0442\u0435 \u0432 Puter.");
    if (signedIn) return;
    connect.innerHTML = btn("assistantLogin", "\u0412\u043E\u0439\u0442\u0438 \u0432 Puter", "arrow-right", "btn primary");
    bind("assistantLogin", async () => {
      const button2 = $("#assistantLogin");
      button2.disabled = true;
      try {
        await service.auth.signIn();
        renderAuth();
      } catch {
        if (status.isConnected) setStatus("\u0412\u0445\u043E\u0434 \u043D\u0435 \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D. \u0420\u0430\u0437\u0440\u0435\u0448\u0438\u0442\u0435 \u0432\u0441\u043F\u043B\u044B\u0432\u0430\u044E\u0449\u0435\u0435 \u043E\u043A\u043D\u043E \u0438 \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0441\u043D\u043E\u0432\u0430.");
      } finally {
        button2.disabled = false;
      }
    });
  }
  async function connectService() {
    connect.replaceChildren();
    setStatus("\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0430\u0435\u043C Puter\u2026");
    try {
      service = await loadCloudAssistant();
      renderAuth();
    } catch (e) {
      if (!status.isConnected) return;
      setStatus(e.message);
      connect.innerHTML = btn("assistantRetry", "\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435", "refresh-cw");
      bind("assistantRetry", connectService);
    }
  }
  form(async ({ mode, text }) => {
    if (!text.trim() || !service) return;
    result.replaceChildren();
    setStatus("\u0416\u0434\u0451\u043C \u043E\u0442\u0432\u0435\u0442 \u043E\u0442 \u043E\u0431\u043B\u0430\u0447\u043D\u043E\u0439 \u043C\u043E\u0434\u0435\u043B\u0438\u2026");
    let timer2;
    try {
      const answer = await Promise.race([
        cloudDraft(service, mode, text.trim()),
        new Promise((_, reject) => {
          timer2 = setTimeout(() => reject(new Error("\u041E\u0442\u0432\u0435\u0442 \u0437\u0430\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442\u0441\u044F. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u043F\u043E\u0437\u0434\u043D\u0435\u0435.")), 45e3);
        })
      ]);
      if (!result.isConnected) return;
      setStatus("");
      result.innerHTML = `<p class="assistantAnswer">${h(answer)}</p>
        ${btn("copyAssistant", "\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C", "copy")}
        ${apply ? btn("applyAssistant", "\u0412\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0432 \u043F\u043E\u043B\u0435 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F", "arrow-right", "btn primary") : ""}`;
      bind("copyAssistant", () => copy(answer));
      bind("applyAssistant", () => apply(answer));
    } catch (e) {
      if (!result.isConnected) return;
      const code = String(e?.code || e?.error?.code || "");
      if (/(auth|401|login)/i.test(code)) renderAuth(true);
      else setStatus(/(quota|credit|402|429|limit)/i.test(code) ? "\u041B\u0438\u043C\u0438\u0442 Puter \u0438\u0441\u0447\u0435\u0440\u043F\u0430\u043D. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u043F\u043E\u0437\u0434\u043D\u0435\u0435." : e instanceof Error ? e.message : "Puter \u043D\u0435 \u0441\u043C\u043E\u0433 \u0437\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u044C \u0437\u0430\u043F\u0440\u043E\u0441. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u043F\u043E\u0437\u0434\u043D\u0435\u0435.");
    } finally {
      clearTimeout(timer2);
    }
  }, "#cloudDraft");
  void connectService();
}

// web/thread.js
var labels = [
  "\u0423\u043B\u044B\u0431\u043A\u0430",
  "\u041A\u043B\u0430\u0441\u0441",
  "\u0423\u0434\u0438\u0432\u043B\u0435\u043D\u0438\u0435",
  "\u0421\u043E\u043D",
  "\u041F\u043E\u0434\u043C\u0438\u0433\u0438\u0432\u0430\u043D\u0438\u0435",
  "\u0411\u0435\u0437 \u0441\u0438\u043B",
  "\u0421\u043C\u0435\u0445",
  "\u041B\u044E\u0431\u043E\u0432\u044C",
  "\u0417\u043B\u043E\u0441\u0442\u044C",
  "\u0414\u0440\u0430\u0437\u043D\u044E\u0441\u044C",
  "\u0413\u0440\u0443\u0441\u0442\u044C",
  "\u041E\u0447\u043A\u0438"
];
var emoji = [
  "\u{1FAF6}",
  "\u{1FAE0}",
  "\u{1F90D}",
  "\u{1F9E1}",
  "\u2764\uFE0F\u200D\u{1F525}",
  "\u{1FAE1}",
  "\u{1FAE3}",
  "\u{1F979}",
  "\u{1F90C}",
  "\u{1F91D}",
  "\u{1FAC2}",
  "\u{1F5FF}",
  "\u{1F480}",
  "\u{1F98B}",
  "\u{1FA90}",
  "\u{1F353}",
  "\u{1F600}",
  "\u{1F603}",
  "\u{1F601}",
  "\u{1F606}",
  "\u{1F605}",
  "\u{1F602}",
  "\u{1F923}",
  "\u{1F642}",
  "\u{1F643}",
  "\u{1F609}",
  "\u{1F60A}",
  "\u{1F607}",
  "\u{1F970}",
  "\u{1F60D}",
  "\u{1F929}",
  "\u{1F618}",
  "\u{1F60B}",
  "\u{1F61C}",
  "\u{1F92A}",
  "\u{1F917}",
  "\u{1F92D}",
  "\u{1FAE0}",
  "\u{1F92B}",
  "\u{1F914}",
  "\u{1F610}",
  "\u{1F636}",
  "\u{1F60F}",
  "\u{1F612}",
  "\u{1F644}",
  "\u{1F62C}",
  "\u{1F60C}",
  "\u{1F614}",
  "\u{1F634}",
  "\u{1F60E}",
  "\u{1F913}",
  "\u{1F9D0}",
  "\u{1F62E}",
  "\u{1F973}",
  "\u{1F62D}",
  "\u{1F622}",
  "\u{1F624}",
  "\u{1F621}",
  "\u{1F631}",
  "\u{1F633}",
  "\u{1F97A}",
  "\u{1F972}",
  "\u{1F92F}",
  "\u{1F91D}",
  "\u{1FAF6}",
  "\u{1F44D}",
  "\u{1F44E}",
  "\u{1F44F}",
  "\u{1F64C}",
  "\u{1F64F}",
  "\u{1F44C}",
  "\u{1F44B}",
  "\u270C\uFE0F",
  "\u{1F91F}",
  "\u{1F4AA}",
  "\u{1F440}",
  "\u2764\uFE0F",
  "\u{1F9E1}",
  "\u{1F49B}",
  "\u{1F49A}",
  "\u{1F499}",
  "\u{1F49C}",
  "\u{1F5A4}",
  "\u{1F90D}",
  "\u{1F494}",
  "\u{1F525}",
  "\u{1F4AF}",
  "\u2B50",
  "\u26A1",
  "\u{1F4A5}",
  "\u{1F389}",
  "\u2728",
  "\u{1F680}",
  "\u{1F37F}",
  "\u2615",
  "\u{1F381}",
  "\u{1F33F}",
  "\u{1F408}",
  "\u{1F436}",
  "\u{1F98A}",
  "\u{1F438}",
  "\u{1F989}",
  "\u{1F433}",
  "\u{1F31E}",
  "\u{1F319}",
  "\u{1F327}\uFE0F",
  "\u{1F308}",
  "\u2744\uFE0F",
  "\u{1F3C6}",
  "\u{1F3AF}",
  "\u{1F3B5}",
  "\u2705"
];
var reply = null;
var edit = null;
var typing = 0;
var pending2 = null;
var retry = null;
var atBottom = true;
var drafts = /* @__PURE__ */ new Map();
try {
  for (const [k, v] of JSON.parse(
    sessionStorage.getItem("ssait.chat.drafts") || "[]"
  ))
    if (typeof v === "string") drafts.set(k, v);
} catch {
}
var draftFor = (id) => drafts.get(state.me.id + ":" + id);
var draftKey = () => state.me.id + ":" + state.active + (state.topic ? ":" + state.topic.id : "");
var draftPending = /* @__PURE__ */ new Map();
var readStart;
var jumpToLatest = false;
var readingPositions = /* @__PURE__ */ new Map();
function rememberReadingPosition() {
  const timeline = $("#history");
  if (!timeline || !state.active || state.topic) return;
  if (nearEnd()) {
    readingPositions.delete(state.active);
    return;
  }
  const top = timeline.getBoundingClientRect().top;
  const row2 = $$("#stream .msg").find((item) => item.getBoundingClientRect().bottom >= top);
  if (row2) readingPositions.set(state.active, +row2.dataset.id);
}
function queueDraft(key2, room2, topic, body) {
  const prior = draftPending.get(key2);
  if (prior) clearTimeout(prior.timer);
  const job = { room: room2, topic, body };
  job.timer = setTimeout(() => flushDraft(key2, job), 450);
  draftPending.set(key2, job);
}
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
async function loadDraft(field) {
  const key2 = draftKey();
  const initial = field.value;
  try {
    const remote = await api("draft", { room: state.active, topic: state.topic?.id });
    if (!field.isConnected || key2 !== draftKey() || field.value !== initial || draftPending.has(key2)) return;
    if (remote.updated) {
      field.value = remote.body;
      if (remote.body) drafts.set(key2, remote.body);
      else drafts.delete(key2);
      resize();
    } else if (initial) queueDraft(key2, state.active, state.topic?.id, initial);
  } catch {
  }
}
var nickColor = (p) => p.sender % 7;
var pick = (id) => state.chat.find((m) => m.id === id);
var summary = (m) => m.body || (m.sticker ? "\u0421\u0442\u0438\u043A\u0435\u0440" : m.filename || "\u0412\u043B\u043E\u0436\u0435\u043D\u0438\u0435");
function pretty(text) {
  const re = /(https?:\/\/[^\s<>"\u0000-\u001f]+|@[a-zA-Z][a-zA-Z0-9_]{2,23}\b|\*\*[^*\n]+\*\*|__[^_\n]+__|~~[^~\n]+~~|\x60[^\x60\n]+\x60|\|\|[^|\n]+\|\|)/g;
  const tags = { "**": "strong", __: "em", "~~": "del" };
  return text.split(re).map((part, i) => {
    if (i % 2 === 0) return h(part);
    if (/^https?:/.test(part)) {
      try {
        const u = new URL(part);
        if (["https:", "http:"].includes(u.protocol) && !u.username && !u.password)
          return `<a href="${h(u.href)}" target="_blank" rel="noopener noreferrer nofollow ugc" title="${h(u.hostname)}">${h(part)}</a>`;
      } catch {
      }
      return h(part);
    }
    if (part.startsWith("@"))
      return `<button type="button" class="mention" data-nick="${h(part.slice(1))}">${h(part)}</button>`;
    if (part.startsWith("||"))
      return `<button type="button" class="spoiler" aria-label="\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0442\u0435\u043A\u0441\u0442">${h(part.slice(2, -2))}</button>`;
    if (part.charCodeAt(0) === 96)
      return "<code>" + h(part.slice(1, -1)) + "</code>";
    const tag = tags[part.slice(0, 2)];
    return "<" + tag + ">" + h(part.slice(2, -2)) + "</" + tag + ">";
  }).join("");
}
function poll(m) {
  const total = m.votes.reduce((a, x) => a + x.n, 0);
  return `<div class="poll"><small>\u0410\u043D\u043E\u043D\u0438\u043C\u043D\u044B\u0439 \u043E\u043F\u0440\u043E\u0441${m.closed ? " \xB7 \u0417\u0430\u0432\u0435\u0440\u0448\u0451\u043D" : ""}</small>${m.poll.map((opt, i) => {
    const v = m.votes.find((x) => x.choice === i), pct = total ? Math.round((v?.n || 0) * 100 / total) : 0;
    return `<button data-vote="${i}" ${m.closed ? "disabled" : ""} class="${v?.mine ? "chosen" : ""}"><span style="width:${pct}%"></span>${I(v?.mine ? "circle-check" : "circle", 16)}<b>${h(opt)}</b><small>${pct}%</small></button>`;
  }).join(
    ""
  )}<small>${words(total, "\u0433\u043E\u043B\u043E\u0441", "\u0433\u043E\u043B\u043E\u0441\u0430", "\u0433\u043E\u043B\u043E\u0441\u043E\u0432")}</small></div>`;
}
function bubble(m, r, album = []) {
  const mine = m.sender === state.me.id, group2 = isGroup(r) && !mine;
  const receipt = mine && r.kind === "direct";
  const sticker = m.sticker && Number(m.sticker) >= 1 && Number(m.sticker) <= 12;
  return `<div class="msg ${mine ? "mine" : ""} ${m.sticker ? "sticker" : m.kind === "round" ? "roundMsg" : ""}" data-id="${m.id}">
 ${group2 ? avatar(m, "mini") : ""}
 <div class="bubble">
 ${group2 ? `<button class="author tone${nickColor(m)} ${m.rewardGreen ? "greenNick" : m.referrals >= 10 ? "goldNick" : ""}" data-nick="${h(m.nick)}">${h(m.name)}${m.referrals >= 10 ? " \u2726" : ""}${nameMarks(m)}</button>` : ""}
 ${m.forwarded ? `<div class="fwd">${I("forward", 14)} \u041E\u0442 ${h(m.forwarded)}</div>` : ""}
 ${m.reply ? `<button class="quote" data-quote="${m.quote == null ? "" : m.reply}">${column(m.quoteName || "\u041E\u0442\u0432\u0435\u0442", m.quote || "\u0421\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435 \u0443\u0434\u0430\u043B\u0435\u043D\u043E")}</button>` : ""}
 ${sticker ? `<img class="stickerImg" src="./face${Number(m.sticker)}.webp" alt="${labels[+m.sticker - 1]}">` : ""}
 ${album.length ? `<div class="albumGrid">${album.map((part) => `<div data-album-id="${part.id}">${attachment(part, r.id)}</div>`).join("")}</div>` : m.sticker === "photo" ? `<img class="stickerImg customSticker" alt="\u0424\u043E\u0442\u043E\u0441\u0442\u0438\u043A\u0435\u0440" data-msg="${m.id}" data-room="${r.id}">` : m.file ? attachment(m, r.id) : ""}
 ${m.body ? `<p dir="auto">${pretty(m.body)}</p>` : ""}
 ${m.poll ? poll(m) : ""}
 ${r.kind === "channel" ? `<button data-comments="${m.id}" class="postComments">${I("message-circle", 17)} ${m.comments ? "\u041A\u043E\u043C\u043C\u0435\u043D\u0442\u0430\u0440\u0438\u0438 \xB7 " + m.comments : "\u041A\u043E\u043C\u043C\u0435\u043D\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C"}</button>` : ""}
 <div class="meta">${m.reacts?.map((x) => `<button class="reaction ${x.mine ? "chosen" : ""}" data-react="${h(x.value)}">${h(x.value)} ${x.n}</button>`).join("") || ""}<span class="space"></span>${m.expires ? `<span title="\u0418\u0441\u0447\u0435\u0437\u043D\u0435\u0442 ${day(m.expires)} \u0432 ${clock(m.expires)}">${I("timer", 13)}</span>` : ""}
 ${m.edited ? "\u0438\u0437\u043C. " : ""}<time title="${brief(m.created)}">${clock(m.created)}</time>${receipt ? `<span class="tick ${r.peerSeen >= m.id ? "read" : ""}" title="${r.peerSeen >= m.id ? "\u041F\u0440\u043E\u0447\u0438\u0442\u0430\u043D\u043E" : "\u041E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043E"}">${I(r.peerSeen >= m.id ? "check-check" : "check", 16)}</span>` : ""}
 <button aria-label="\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u0441 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435\u043C" class="dots">${I("ellipsis", 17)}</button></div></div></div>`;
}
function markRead(el, m, r) {
  const tick = $(".tick", el);
  if (!tick) return;
  const read = r.peerSeen >= m.id;
  if (tick.classList.contains("read") === read) return;
  tick.classList.toggle("read", read);
  tick.title = read ? "\u041F\u0440\u043E\u0447\u0438\u0442\u0430\u043D\u043E" : "\u041E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043E";
  tick.innerHTML = I(read ? "check-check" : "check", 16);
}
function nearEnd() {
  const el = $("#history");
  return !el || el.scrollHeight - el.scrollTop - el.clientHeight < 96;
}
function canMarkThreadRead() {
  const first = state.chat[0]?.id;
  return Boolean(first && nearEnd() && (jumpToLatest || !readStart || readStart >= first));
}
function updateHistoryButtons() {
  const unread = $("#firstUnread");
  if (unread) unread.hidden = !readStart;
  const sections = $("#threadSections");
  sections.hidden = ![...sections.children].some((item) => !item.hidden);
  $("#toEnd").hidden = !state.focus && nearEnd() && (!state.chat.length || canMarkThreadRead());
}
function renderThread(force = false, prepend = false) {
  const r = room(), timeline = $("#history");
  if (!r || !timeline) return;
  readStart = state.topic ? null : r.firstUnread;
  const sub = r.kind === "closed" ? "\u0422\u043E\u043B\u044C\u043A\u043E \u0447\u0442\u0435\u043D\u0438\u0435" : r.blocked ? "\u0417\u0430\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u043D" : r.typing ? r.nick ? "\u041F\u0435\u0447\u0430\u0442\u0430\u0435\u0442" : r.typing + " \u043F\u0435\u0447\u0430\u0442\u0430\u0435\u0442" : r.nick ? statusLine(r) : r.kind === "saved" ? "\u041B\u0438\u0447\u043D\u044B\u0435 \u0437\u0430\u043C\u0435\u0442\u043A\u0438" : r.kind === "channel" ? words(r.count, "\u043F\u043E\u0434\u043F\u0438\u0441\u0447\u0438\u043A", "\u043F\u043E\u0434\u043F\u0438\u0441\u0447\u0438\u043A\u0430", "\u043F\u043E\u0434\u043F\u0438\u0441\u0447\u0438\u043A\u043E\u0432") : words(r.count, "\u0443\u0447\u0430\u0441\u0442\u043D\u0438\u043A", "\u0443\u0447\u0430\u0441\u0442\u043D\u0438\u043A\u0430", "\u0443\u0447\u0430\u0441\u0442\u043D\u0438\u043A\u043E\u0432");
  const info2 = avatar(r, "compact") + column(r.name, sub, nameMarks(r));
  if ($("#info")._html !== info2) {
    $("#info").innerHTML = info2;
    $("#info")._html = info2;
  }
  $("#info").classList.toggle("typing", !!r.typing);
  $("#info").disabled = r.kind === "saved";
  const canCall = !r.blocked && ["direct", "group"].includes(r.kind);
  $("#audioCall").hidden = $("#videoCall").hidden = !canCall;
  const running = state.calls.find((a) => a.room === r.id);
  $("#inCall").hidden = !running;
  if (running)
    $("#inCall").textContent = state.phone.busy ? "\u0412\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u043A \u0437\u0432\u043E\u043D\u043A\u0443" : "\u041F\u0440\u0438\u0441\u043E\u0435\u0434\u0438\u043D\u0438\u0442\u044C\u0441\u044F \xB7 " + running.count;
  $("#pinBar").hidden = !state.pin;
  if (state.pin)
    $("#pinBar").innerHTML = I("pin", 17) + column("\u0417\u0430\u043A\u0440\u0435\u043F\u043B\u0435\u043D\u043E", state.pin.preview) + I("chevron-right", 17);
  const remaining = Math.ceil((r.silence - Date.now() - (state.clockOffset || 0)) / 1e3);
  const silence = r.antispam && remaining > 0;
  $("#muteInfo").hidden = !silence;
  if (silence) {
    $("#muteInfo").textContent = "\u0410\u043D\u0442\u0438\u0441\u043F\u0430\u043C \xB7 \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0430 \u0447\u0435\u0440\u0435\u0437 " + Math.floor(remaining / 60) + ":" + String(remaining % 60).padStart(2, "0");
    $("#picker").hidden = true;
  }
  $("#compose").hidden = !!silence || !writeable(r);
  $("#locked").hidden = !!writeable(r) || r.kind === "closed";
  $("#locked").textContent = r.blocked ? "\u0420\u0430\u0437\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u0442\u044C" : r.muted ? "\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0443\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F" : "\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0443\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F";
  const oldH = timeline.scrollHeight, oldTop = timeline.scrollTop;
  const snap = force || !prepend && atBottom && !state.focus;
  const list2 = $("#stream"), known = new Map([...list2.children].map((el) => [el.dataset.key, el]));
  if (!state.chat.length) {
    const extra = r.kind === "group" || r.kind === "channel" ? r.owns ? btn("inviteGroup", "\u041F\u0440\u0438\u0433\u043B\u0430\u0441\u0438\u0442\u044C", "user-plus") : "" : r.kind === "saved" ? "" : writeable(r) ? btn("wave", "\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u043F\u0440\u0438\u0432\u0435\u0442", "hand") : "";
    const blank2 = showEmpty(
      r.kind === "saved" ? "bookmark" : "messages-square",
      r.kind === "saved" ? "\u0418\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435" : "\u041D\u0435\u0442 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0439",
      r.kind === "saved" ? "\u0421\u043E\u0445\u0440\u0430\u043D\u044F\u0439\u0442\u0435 \u0437\u0434\u0435\u0441\u044C \u0444\u0430\u0439\u043B\u044B, \u0441\u0441\u044B\u043B\u043A\u0438 \u0438 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F." : "",
      extra
    );
    if (list2._empty !== blank2) {
      list2.innerHTML = blank2;
      list2._empty = blank2;
      bind("wave", () => send({ text: "\u041F\u0440\u0438\u0432\u0435\u0442! \u{1F44B}" }));
      bind("inviteGroup", state.info);
    }
    updateHistoryButtons();
    return;
  }
  list2._empty = null;
  let cursor = list2.firstElementChild;
  function row2(key2, signature, create2, m) {
    let node = known.get(key2);
    known.delete(key2);
    if (!node || node._sig !== signature) {
      const template = document.createElement("template");
      template.innerHTML = create2();
      const next = template.content.firstElementChild;
      next.dataset.key = key2;
      next._sig = signature;
      if (node) {
        if (cursor === node) cursor = next;
        const clip = $(".clip.round", node);
        if (clip && $(".clip.round", next)) $(".clip.round", next).replaceWith(clip);
        const sound2 = $(".sound", node);
        if (sound2 && $(".sound", next)) $(".sound", next).replaceWith(sound2);
        node.replaceWith(next);
      }
      node = next;
    }
    if (m) markRead(node, m, r);
    if (node !== cursor) list2.insertBefore(node, cursor);
    cursor = node.nextElementSibling;
  }
  let date = "";
  if (state.older)
    row2("older", "older", () => btn("older", "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0440\u0430\u043D\u044C\u0448\u0435", "arrow-up"));
  for (let i = 0; i < state.chat.length; i++) {
    const m = state.chat[i];
    const album = [m];
    if (m.album) {
      while (i + 1 < state.chat.length && state.chat[i + 1].album === m.album && state.chat[i + 1].sender === m.sender && album.length < 10) album.push(state.chat[++i]);
    }
    const dayLabel = day(m.created);
    if (dayLabel !== date) {
      row2(
        "date" + m.id,
        dayLabel,
        () => `<div class="day"><span>${dayLabel}</span></div>`
      );
      date = dayLabel;
    }
    if (readStart && album.some((item) => item.id === readStart))
      row2("unreadLine", "unreadLine", () => '<div class="day unreadLine"><span>\u041D\u0435\u043F\u0440\u043E\u0447\u0438\u0442\u0430\u043D\u043D\u044B\u0435</span></div>');
    row2(String(m.id), JSON.stringify(album), () => bubble(m, r, album.length > 1 ? album : []), m);
  }
  if (state.focus)
    row2("newer", "newer", () => btn("newer", "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0434\u0430\u043B\u044C\u0448\u0435", "arrow-down"));
  known.forEach((node) => node.remove());
  if (state.older) bind("older", () => more(true));
  if (state.focus) bind("newer", () => more(false));
  if (prepend) timeline.scrollTop = oldTop + timeline.scrollHeight - oldH;
  else if (snap) timeline.scrollTop = timeline.scrollHeight;
  updateHistoryButtons();
}
async function more(back2) {
  const rid = state.active;
  if (!state.chat.length) return;
  const out = await api("history", {
    room: rid,
    topic: state.topic?.id,
    [back2 ? "before" : "after"]: back2 ? state.chat[0].id : state.chat.at(-1).id
  });
  if (state.active !== rid) return;
  if (back2) {
    state.chat = [...out.chat, ...state.chat];
    state.older = out.chat.length === 50;
  } else {
    state.chat = [...state.chat, ...out.chat];
    state.focus = out.chat.length === 50;
  }
  renderThread(false, back2);
}
async function jump(id) {
  const rid = state.active;
  if (!pick(id)) {
    const topic = state.topic?.id;
    const { chat } = await api("history", { room: rid, around: id });
    if (rid !== state.active || topic !== state.topic?.id) return;
    state.chat = chat;
    state.focus = true;
    state.older = true;
    renderThread();
  }
  const el = $('#stream [data-id="' + id + '"]') || $('#stream [data-album-id="' + id + '"]')?.closest(".msg");
  if (el) {
    el.scrollIntoView({ block: "center", behavior: "smooth" });
    el.classList.add("flash");
    setTimeout(() => el.classList.remove("flash"), 1600);
  }
}
function editBar() {
  const el = $("#composerContext");
  el.hidden = !reply && !edit;
  if (!el.hidden)
    el.innerHTML = I(edit ? "pencil" : "reply", 17) + column(edit ? "\u0420\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435" : reply.name, summary(edit || reply)) + circle("cancelContext", "\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C", "x");
  bind("cancelContext", cancel);
}
function resize() {
  const field = $("#write");
  if (!field) return;
  field.style.height = "auto";
  field.style.height = field.scrollHeight + "px";
  const ready = !!field.value.trim() || !!edit;
  $("#send").hidden = !ready;
  $("#record").hidden = ready;
  $("#quickRound").hidden = ready;
  if (!edit) {
    const key2 = draftKey();
    if ((drafts.get(key2) || "") !== field.value) queueDraft(key2, state.active, state.topic?.id, field.value);
    if (field.value) drafts.set(draftKey(), field.value);
    else drafts.delete(draftKey());
    try {
      sessionStorage.setItem(
        "ssait.chat.drafts",
        JSON.stringify([...drafts].slice(-50))
      );
    } catch {
    }
  }
}
function cancel() {
  if (edit) $("#write").value = drafts.get(draftKey()) || "";
  reply = edit = null;
  resize();
  editBar();
}
function respond(m, asEdit = false) {
  cancel();
  if (asEdit) {
    edit = m;
    $("#write").value = m.body;
  } else reply = m;
  editBar();
  resize();
  $("#write").focus();
}
async function operation(action, data = {}) {
  const rid = state.active;
  await api(action, { room: rid, ...data });
  if (action === "delete" || action === "hide")
    state.chat = state.chat.filter((m) => m.id !== data.id);
  if (state.active === rid) {
    if (state.focus && data.id && pick(data.id)) {
      state.chat = (await api("history", { room: rid, around: data.id })).chat;
    }
    await state.sync();
  }
}
async function react(m, value) {
  await operation("react", {
    id: m.id,
    value: m.reacts.some((x) => x.mine && x.value === value) ? "" : value
  });
}
function messageActions(m) {
  const r = room(), mine = m.sender === state.me.id;
  const canDelete = mine || isGroup(r) && manage(r, 4);
  const items = [
    ["reply", "\u041E\u0442\u0432\u0435\u0442\u0438\u0442\u044C", "reply", writeable(r), () => respond(m)],
    [
      "edit",
      "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C",
      "pencil",
      mine && writeable(r) && !m.poll && !m.sticker && !m.forwarded,
      () => respond(m, true)
    ],
    ["saveLater", m.bookmarked ? "\u0423\u0431\u0440\u0430\u0442\u044C \u0437\u0430\u043A\u043B\u0430\u0434\u043A\u0443" : "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043D\u0430 \u043F\u043E\u0442\u043E\u043C", "bookmark", !m.expires, async () => {
      await api("bookmark", { room: r.id, id: m.id, value: !m.bookmarked });
      close();
      m.bookmarked = !m.bookmarked;
      toast(m.bookmarked ? "\u0414\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u043E \u0432 \xAB\u041D\u0430 \u043F\u043E\u0442\u043E\u043C\xBB" : "\u0417\u0430\u043A\u043B\u0430\u0434\u043A\u0430 \u0441\u043D\u044F\u0442\u0430");
      await state.sync();
    }],
    ["copyMessage", "\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C", "copy", !!m.body, () => copy(m.body)],
    ["keepSticker", "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0441\u0442\u0438\u043A\u0435\u0440", "star", Boolean(m.sticker), async () => {
      if (m.sticker === "photo") {
        const blob = await api("download", { room: r.id, id: m.id });
        await keepSticker(new File([blob], "ssait-sticker", { type: blob.type }));
      } else if (!isFavorite("s" + m.sticker)) await toggleFavorite("s" + m.sticker);
      close();
      toast("\u0421\u0442\u0438\u043A\u0435\u0440 \u0432 \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u043C");
    }],
    ["download", "\u0421\u043A\u0430\u0447\u0430\u0442\u044C", "download", !!m.file, () => showFile(m, true)],
    [
      "saveMessage",
      "\u0412 \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435",
      "bookmark",
      !m.poll && !m.expires && r.kind !== "saved",
      async () => {
        const { id } = await api("saved");
        await forward(m, id);
      }
    ],
    [
      "forward",
      "\u041F\u0435\u0440\u0435\u0441\u043B\u0430\u0442\u044C",
      "forward",
      !m.poll && !m.expires,
      () => forwardMenu(m)
    ],
    [
      "pin",
      r.pin === m.id ? "\u041E\u0442\u043A\u0440\u0435\u043F\u0438\u0442\u044C" : "\u0417\u0430\u043A\u0440\u0435\u043F\u0438\u0442\u044C",
      "pin",
      !m.expires && (!isGroup(r) || manage(r, 8)),
      () => operation("pin", { id: r.pin === m.id ? null : m.id })
    ],
    [
      "closePoll",
      "\u0417\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u044C \u043E\u043F\u0440\u043E\u0441",
      "chart-no-axes-column",
      m.poll && !m.closed && canDelete,
      () => operation("closePoll", { id: m.id })
    ],
    [
      "hide",
      "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0443 \u043C\u0435\u043D\u044F",
      "eye-off",
      !mine,
      () => confirmBox(
        "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0443 \u0441\u0435\u0431\u044F?",
        "\u041E\u0441\u0442\u0430\u043B\u044C\u043D\u044B\u0435 \u0443\u0447\u0430\u0441\u0442\u043D\u0438\u043A\u0438 \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0430\u0442 \u0432\u0438\u0434\u0435\u0442\u044C \u044D\u0442\u043E \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435.",
        "\u0423\u0434\u0430\u043B\u0438\u0442\u044C",
        () => operation("hide", { id: m.id })
      )
    ],
    [
      "delete",
      "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0434\u043B\u044F \u0432\u0441\u0435\u0445",
      "trash-2",
      canDelete,
      () => confirmBox(
        "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435?",
        "\u041E\u043D\u043E \u0438\u0441\u0447\u0435\u0437\u043D\u0435\u0442 \u0443 \u0432\u0441\u0435\u0445 \u0443\u0447\u0430\u0441\u0442\u043D\u0438\u043A\u043E\u0432 \u0447\u0430\u0442\u0430.",
        "\u0423\u0434\u0430\u043B\u0438\u0442\u044C",
        () => operation("delete", { id: m.id })
      )
    ]
  ].filter((entry2) => entry2[3]);
  sheet(
    "\u0421\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435",
    `<div class="reactions">${reactions.map((x) => `<button class="${m.reacts.some((y) => y.mine && x === y.value) ? "chosen" : ""}" data-r="${x}">${x}</button>`).join("")}</div><div class="menu">${items.map(([id, text, ic]) => btn(id, text, ic, id === "delete" ? "menuBtn negative" : "menuBtn")).join("")}</div>`,
    "actions"
  );
  for (const [id, , , , fn] of items)
    bind(id, () => {
      close();
      return fn();
    });
  for (const el of $$("[data-r]", modal))
    el.onclick = safe(() => {
      close();
      return react(m, el.dataset.r);
    });
}
async function forward(m, rid) {
  await api("forward", { room: rid, id: m.id, nonce: crypto.randomUUID() });
  close();
  toast(
    "\u0421\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E \u0438\u043B\u0438 \u043F\u0435\u0440\u0435\u0441\u043B\u0430\u043D\u043E".replace(
      "\u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E \u0438\u043B\u0438 \u043F\u0435\u0440\u0435\u0441\u043B\u0430\u043D\u043E",
      state.rooms.find((r) => r.id === rid)?.kind === "saved" ? "\u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E" : "\u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043E"
    )
  );
  await state.sync(rid === state.active);
}
function forwardMenu(m) {
  const list2 = state.rooms.filter(writeable);
  sheet(
    "\u041F\u0435\u0440\u0435\u0441\u043B\u0430\u0442\u044C",
    `<input type="search" id="to" placeholder="\u041F\u043E\u0438\u0441\u043A \u043F\u043E \u0447\u0430\u0442\u0430\u043C"><div class="menu">${list2.map((r) => `<button class="menuBtn" id="forward${r.id}">${avatar(r, "compact")}${h(r.name)}</button>`).join("")}</div>${btn("toNick", "\u041F\u043E \u043D\u0438\u043A\u0443", "at-sign")}`
  );
  for (const r of list2) bind("forward" + r.id, () => forward(m, r.id));
  $("#to").oninput = (e) => {
    for (const r of list2)
      $("#forward" + r.id).hidden = !r.name.toLowerCase().includes(e.target.value.toLowerCase());
  };
  bind("toNick", () => {
    sheet(
      "\u041F\u0435\u0440\u0435\u0441\u043B\u0430\u0442\u044C \u043F\u043E \u043D\u0438\u043A\u0443",
      `<form><label>\u041D\u0438\u043A<input required name="nick" placeholder="@\u043D\u0438\u043A" autocapitalize="off"></label>${submit("\u041F\u0435\u0440\u0435\u0441\u043B\u0430\u0442\u044C")}</form>`
    );
    form(async (data) => forward(m, (await api("direct", data)).id));
  });
}
function handleClick(e) {
  const el = e.target.closest("button,a"), m = pick(Number(e.target.closest("[data-album-id]")?.dataset.albumId || e.target.closest(".msg")?.dataset.id));
  if (!m || e.target.closest("input,a,audio,video,.speed")) return;
  if (el) {
    const { vote, nick, react: value, quote, media, voice } = el.dataset;
    if (el.dataset.comments) return showComments(m, state.active);
    if (quote !== void 0) return quote ? jump(+quote) : null;
    if (nick) return state.person(nick);
    if (value) return react(m, value);
    if (vote !== void 0)
      return operation("vote", { id: m.id, choice: +vote });
    if (media) return m.kind === "round" ? playRound(el, m) : showFile(m, false, m.album ? state.chat.filter((part) => part.album === m.album && part.sender === m.sender) : []);
    if (voice) return audioPlayer(el, m);
    if (el.classList.contains("spoiler"))
      return el.classList.toggle("revealed");
  }
  if (el?.classList.contains("dots") || e.target.closest(".stickerImg") || matchMedia("(pointer:coarse)").matches && !window.getSelection()?.toString())
    messageActions(m);
}
async function send(fields = {}, clear = true, replaying = false) {
  const rid = state.active, field = $("#write");
  if (!rid || !field) return;
  if (pending2) throw problem("\u0414\u043E\u0436\u0434\u0438\u0442\u0435\u0441\u044C \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0438 \u043F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0435\u0433\u043E \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F");
  const value = field.value;
  const changing = !replaying && !!edit && !fields.file && !fields.sticker && !fields.poll;
  const text = fields.text ?? value;
  if (changing === false && !text.trim() && !fields.file && !fields.sticker)
    return;
  const action = changing ? "edit" : "send";
  const args = { room: rid, topic: state.topic?.id, text, ...fields };
  if (changing) args.id = edit.id;
  else {
    if (reply && !replaying) args.reply = reply.id;
    if (!args.nonce) {
      const key2 = JSON.stringify(args);
      if (retry?.key !== key2) retry = { key: key2, nonce: crypto.randomUUID() };
      args.nonce = retry.nonce;
    }
  }
  const token = pending2 = crypto.randomUUID();
  const sendBtn = $("#send");
  const status = $("#outgoingStatus");
  status.textContent = "\u041E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u043C\u2026";
  status.hidden = false;
  sendBtn.disabled = true;
  try {
    const sent = await api(action, args);
    if (sent.silenced) toast("\u0410\u043D\u0442\u0438\u0441\u043F\u0430\u043C \xB7 \u043C\u0443\u0442 \u043D\u0430 2 \u043C\u0438\u043D\u0443\u0442\u044B");
    if (rid !== state.active || token !== pending2 || !field.isConnected) return;
    retry = null;
    status.hidden = true;
    if (clear && field.value === value) field.value = "";
    if (changing) field.value = drafts.get(draftKey()) || "";
    edit = reply = null;
    editBar();
    resize();
    state.focus = false;
    atBottom = true;
    if (changing && pick(args.id)) {
      pick(args.id).body = text;
      pick(args.id).edited = Date.now();
    }
    await state.sync(!changing);
    if (!matchMedia("(pointer:coarse)").matches && clear && field.isConnected)
      field.focus();
  } catch (error) {
    if (rid === state.active && token === pending2 && status.isConnected) {
      status.textContent = "\u0421\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435 \u043D\u0435 \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u043B\u043E\u0441\u044C.";
      if (clear && !changing) {
        status.insertAdjacentHTML("beforeend", btn("retryOutgoing", "\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C"));
        bind("retryOutgoing", () => send(args, field.value === value, true));
      }
    }
    throw error;
  } finally {
    if (token === pending2) pending2 = null;
    sendBtn.disabled = false;
  }
}
async function makeSticker(blank2 = false) {
  const rid = state.active;
  const file = blank2 ? null : await choose("image/*");
  if (!blank2 && !file || rid !== state.active) return;
  let img;
  if (file) {
    const src = URL.createObjectURL(await photoFile(file, true));
    img = new Image();
    img.src = src;
    try {
      await img.decode();
    } finally {
      URL.revokeObjectURL(src);
    }
  }
  if (rid !== state.active) return;
  $("#picker").hidden = true;
  sheet("\u041D\u043E\u0432\u044B\u0439 \u0441\u0442\u0438\u043A\u0435\u0440", `<form>
    <canvas class="sample" width="400" height="400" aria-label="\u0420\u0438\u0441\u0443\u0439\u0442\u0435 \u043F\u0430\u043B\u044C\u0446\u0435\u043C \u0438\u043B\u0438 \u043C\u044B\u0448\u044C\u044E"></canvas>
    <div class="brushes"><input aria-label="\u0426\u0432\u0435\u0442 \u043A\u0438\u0441\u0442\u0438" type="color" value="#ff5522" id="ink">
    <input aria-label="\u0422\u043E\u043B\u0449\u0438\u043D\u0430 \u043A\u0438\u0441\u0442\u0438" type="range" min="3" max="55" value="12" id="pen">
    ${circle("undoInk", "\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C \u0448\u0442\u0440\u0438\u0445", "undo-2")}${circle("clearInk", "\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u044C", "trash-2")}</div>
    <small>\u0427\u0430\u0442 \xAB${h(room().name)}\xBB \xB7 \u0440\u0438\u0441\u0443\u0439\u0442\u0435 \u043F\u0430\u043B\u044C\u0446\u0435\u043C \u0438\u043B\u0438 \u043C\u044B\u0448\u044C\u044E</small>${submit("\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0441\u0442\u0438\u043A\u0435\u0440")}</form>`);
  const canvas = $(".sample"), ctx = canvas.getContext("2d"), history2 = [];
  let pointer = null, count = 0;
  function reset() {
    ctx.clearRect(0, 0, 400, 400);
    if (img) ctx.drawImage(img, 0, 0, 400, 400);
    count = 0;
    history2.length = 0;
  }
  reset();
  bind("clearInk", reset);
  bind("undoInk", () => {
    if (history2.length) {
      ctx.putImageData(history2.pop(), 0, 0);
      count--;
    }
  });
  function point(e) {
    const box = canvas.getBoundingClientRect();
    return [(e.clientX - box.left) * 400 / box.width, (e.clientY - box.top) * 400 / box.height];
  }
  canvas.onpointerdown = (e) => {
    if (pointer !== null) return;
    pointer = e.pointerId;
    canvas.setPointerCapture(pointer);
    history2.push(ctx.getImageData(0, 0, 400, 400));
    if (history2.length > 16) history2.shift();
    count++;
    ctx.lineWidth = Number($("#pen").value);
    ctx.strokeStyle = ctx.fillStyle = $("#ink").value;
    ctx.lineCap = ctx.lineJoin = "round";
    const [x, y] = point(e);
    ctx.beginPath();
    ctx.arc(x, y, ctx.lineWidth / 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x, y);
  };
  canvas.onpointermove = (e) => {
    if (pointer === e.pointerId) {
      ctx.lineTo(...point(e));
      ctx.stroke();
    }
  };
  canvas.onlostpointercapture = (e) => {
    if (pointer === e.pointerId) pointer = null;
  };
  form(async () => {
    if (!img && !count) throw problem("\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043D\u0430\u0440\u0438\u0441\u0443\u0439\u0442\u0435 \u0441\u0442\u0438\u043A\u0435\u0440");
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/webp", 0.9));
    if (!blob || !canvas.isConnected || rid !== state.active) return;
    const file2 = new File([blob], "sticker." + blob.type.split("/")[1], { type: blob.type });
    const out = await api("upload", { room: rid, kind: "photo" }, file2);
    if (!canvas.isConnected || rid !== state.active) return;
    close();
    await send({ file: out.file, sticker: "photo", text: "" }, false);
    try {
      rememberSticker(await keepSticker(file2));
    } catch {
    }
  });
}
var stickerTab = "packs";
var stickerPreviewUrls = [];
function clearStickerPreviews() {
  for (const url of stickerPreviewUrls.splice(0)) URL.revokeObjectURL(url);
}
var pickerTabs = [
  ["packs", "\u041A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044F"],
  ["recent", "\u041D\u0435\u0434\u0430\u0432\u043D\u0438\u0435"],
  ["favorites", "\u0418\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435"]
];
function stickerCard(key2) {
  if (key2.startsWith("s")) {
    const number = +key2.slice(1);
    return `<img width="66" height="66" src="./face${number}.webp" alt="${labels[number - 1]}">`;
  }
  if (key2.startsWith("m")) {
    const [icon, text, color] = memeStickers[Number(key2.slice(1))];
    return `<span class="memeTile" style="--meme-color:${color}"><b>${icon}</b><small>${h(text)}</small></span>`;
  }
  return '<img width="66" height="66" alt="\u0421\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u044B\u0439 \u0441\u0442\u0438\u043A\u0435\u0440">';
}
async function sendSticker(key2) {
  const rid = state.active;
  if (key2.startsWith("s")) {
    await send({ sticker: Number(key2.slice(1)), text: "" }, false);
  } else {
    const file = await stickerFile(key2);
    if (state.active !== rid) return;
    const out = await api("upload", { room: rid, kind: "photo" }, file);
    if (state.active !== rid) return;
    await send({ file: out.file, sticker: "photo", text: "" }, false);
  }
  rememberSticker(key2);
  const picker = $("#picker");
  if (picker && state.active === rid) picker.hidden = true;
}
function emojis(stickers = false) {
  const tray = $("#picker");
  if (!tray) return;
  clearStickerPreviews();
  tray.hidden = false;
  const keys = stickers ? stickerKeys(stickerTab) : [];
  tray.innerHTML = `<div class="row pickerTop">${btn("emojiTab", "\u042D\u043C\u043E\u0434\u0437\u0438", "", stickers ? "plain" : "plain strong")}
    ${btn("stickerTab", "\u0421\u0442\u0438\u043A\u0435\u0440\u044B", "", stickers ? "plain strong" : "plain")}${circle("closePicker", "\u0417\u0430\u043A\u0440\u044B\u0442\u044C", "x")}</div>` + (stickers ? `<div class="stickerTabs" aria-label="\u0420\u0430\u0437\u0434\u0435\u043B\u044B \u0441\u0442\u0438\u043A\u0435\u0440\u043E\u0432">${pickerTabs.map(([key2, label]) => btn("stickers-" + key2, label, "", stickerTab === key2 ? "tab selected" : "tab")).join("")}</div>
    <div class="stickerActions">${btn("makeSticker", "\u0418\u0437 \u0444\u043E\u0442\u043E", "camera")}${btn("drawSticker", "\u041D\u0430\u0440\u0438\u0441\u043E\u0432\u0430\u0442\u044C", "pencil")}${btn("importStickers", "\u0418\u043C\u043F\u043E\u0440\u0442", "download")}</div>
    <div class="faces stickerGrid">${keys.map((key2, i) => `<div class="stickerCell">
      <button type="button" data-sticker-key="${h(key2)}" aria-label="\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0441\u0442\u0438\u043A\u0435\u0440">${stickerCard(key2)}</button>
      ${circle("stickerOpts" + i, "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u0441\u043E \u0441\u0442\u0438\u043A\u0435\u0440\u043E\u043C", "ellipsis", "stickerMore")}</div>`).join("")}</div>
    ${keys.length ? "" : `<small>${stickerTab === "recent" ? "\u041E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043D\u044B\u0435 \u0441\u0442\u0438\u043A\u0435\u0440\u044B \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u0437\u0434\u0435\u0441\u044C." : "\u0421\u043E\u0445\u0440\u0430\u043D\u044F\u0439\u0442\u0435 \u0441\u0442\u0438\u043A\u0435\u0440\u044B \u0438\u0437 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438 \u0438\u043B\u0438 \u043F\u0435\u0440\u0435\u043F\u0438\u0441\u043A\u0438."}</small>`}` : `<div class="emojis">${emoji.map((e) => `<button type="button" data-emoji="${e}">${e}</button>`).join("")}</div>`);
  bind("makeSticker", () => makeSticker());
  bind("drawSticker", () => makeSticker(true));
  bind("importStickers", async () => {
    const files = await choose("image/png,image/webp,image/jpeg", true);
    if (!files?.length) return;
    if (files.length > 20) throw problem("\u0417\u0430 \u0440\u0430\u0437 \u043C\u043E\u0436\u043D\u043E \u0438\u043C\u043F\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0434\u043E 20 \u043A\u0430\u0440\u0442\u0438\u043D\u043E\u043A");
    let imported = 0;
    for (const file of files) {
      try {
        await keepSticker(file);
        imported++;
      } catch {
      }
    }
    stickerTab = "favorites";
    emojis(true);
    toast(imported ? "\u0418\u043C\u043F\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u043E \xB7 " + imported + " \u0438\u0437 " + files.length : "\u041A\u0430\u0440\u0442\u0438\u043D\u043A\u0438 \u0438\u043C\u043F\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C");
  });
  bind("emojiTab", () => emojis());
  bind("stickerTab", () => emojis(true));
  bind("closePicker", () => {
    tray.hidden = true;
    clearStickerPreviews();
  });
  for (const [tab] of pickerTabs) bind("stickers-" + tab, async () => {
    stickerTab = tab;
    emojis(true);
    if (tab === "favorites") {
      try {
        if (await refreshFavorites() && stickerTab === tab && tray.isConnected && !tray.hidden) emojis(true);
      } catch {
      }
    }
  });
  for (const [i, key2] of keys.entries()) {
    const button2 = $('[data-sticker-key="' + CSS.escape(key2) + '"]', tray);
    if (key2.startsWith("f") || key2.startsWith("c")) stickerFile(key2).then((file) => {
      if (!button2.isConnected) return;
      const url = URL.createObjectURL(file);
      stickerPreviewUrls.push(url);
      $("img", button2).src = url;
    }).catch(() => {
    });
    button2.onclick = safe(async () => {
      button2.disabled = true;
      try {
        await sendSticker(key2);
      } finally {
        button2.disabled = false;
      }
    });
    bind("stickerOpts" + i, () => {
      sheet("\u0421\u0442\u0438\u043A\u0435\u0440", btn("favoriteSticker", isFavorite(key2) ? "\u0423\u0431\u0440\u0430\u0442\u044C \u0438\u0437 \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0433\u043E" : "\u0412 \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435", "star") + btn("exportSticker", "\u0421\u043A\u0430\u0447\u0430\u0442\u044C \u0444\u0430\u0439\u043B", "download"));
      bind("favoriteSticker", async () => {
        await toggleFavorite(key2);
        close();
        emojis(true);
      });
      bind("exportSticker", async () => downloadSticker(await stickerFile(key2)));
    });
  }
  const grid = $(".emojis", tray);
  if (grid) grid.onclick = (e) => {
    const value = e.target.closest("[data-emoji]")?.dataset.emoji;
    const field = $("#write");
    if (!value || !field) return;
    field.setRangeText(value, field.selectionStart, field.selectionEnd, "end");
    resize();
  };
}
function option(n) {
  return `<input name="answer" placeholder="\u0412\u0430\u0440\u0438\u0430\u043D\u0442 ${n}" maxlength="90" ${n < 3 ? "required" : ""}>`;
}
function createPoll() {
  sheet(
    "\u041D\u043E\u0432\u044B\u0439 \u043E\u043F\u0440\u043E\u0441",
    `<form><label>\u0412\u043E\u043F\u0440\u043E\u0441<input required maxlength="220" name="question" placeholder="\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0432\u043E\u043F\u0440\u043E\u0441"></label><div class="stack" id="answers">${option(1)}${option(2)}</div>${btn("addOpt", "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0432\u0430\u0440\u0438\u0430\u043D\u0442", "plus")}<small>\u041E\u0434\u0438\u043D \u043E\u0442\u0432\u0435\u0442. \u0418\u043C\u0435\u043D\u0430 \u0443\u0447\u0430\u0441\u0442\u043D\u0438\u043A\u043E\u0432 \u0433\u043E\u043B\u043E\u0441\u043E\u0432\u0430\u043D\u0438\u044F \u0441\u043A\u0440\u044B\u0442\u044B.</small>${submit("\u041E\u043F\u0443\u0431\u043B\u0438\u043A\u043E\u0432\u0430\u0442\u044C")}</form>`
  );
  bind("addOpt", () => {
    const count = $$("#answers input").length;
    $("#answers").insertAdjacentHTML("beforeend", option(count + 1));
    if (count === 9) $("#addOpt").hidden = true;
  });
  form(async ({ question }, el) => {
    const poll2 = new FormData(el).getAll("answer").map((x) => x.trim()).filter(Boolean);
    await send({ text: question, poll: poll2 }, false);
    close();
  });
}
async function planned() {
  const { list: list2 } = await api("planned", { room: state.active });
  sheet(
    "\u041E\u0442\u043B\u043E\u0436\u0435\u043D\u043D\u044B\u0435",
    list2.length ? list2.map(
      (item) => `<div class="row">${column(day(item.due) + " \xB7 " + clock(item.due), item.body)}${circle("cancel" + item.id, "\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0443", "trash-2")}</div>`
    ).join("") : showEmpty("calendar-clock", "\u041D\u0435\u0442 \u043E\u0442\u043B\u043E\u0436\u0435\u043D\u043D\u044B\u0445 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0439")
  );
  for (const item of list2)
    bind("cancel" + item.id, async () => {
      await api("cancelPlan", { room: state.active, id: item.id });
      await planned();
    });
}
function sendOptions() {
  const field = $("#write");
  const when = new Date(Date.now() + 36e5);
  sheet(
    "\u041E\u0442\u043F\u0440\u0430\u0432\u043A\u0430",
    `<form><textarea name="text" rows="3" maxlength="4000" required placeholder="\u0421\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435">${h(field.value)}</textarea>
 <label>\u041A\u0430\u043A \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C<select name="mode" id="mode"><option value="silent">\u0411\u0435\u0437 \u0437\u0432\u0443\u043A\u0430</option><option value="schedule">\u041F\u043E \u0440\u0430\u0441\u043F\u0438\u0441\u0430\u043D\u0438\u044E</option><option value="60">\u0418\u0441\u0447\u0435\u0437\u043D\u0435\u0442 \u0447\u0435\u0440\u0435\u0437 \u043C\u0438\u043D\u0443\u0442\u0443</option><option value="3600">\u0418\u0441\u0447\u0435\u0437\u043D\u0435\u0442 \u0447\u0435\u0440\u0435\u0437 \u0447\u0430\u0441</option><option value="86400">\u0418\u0441\u0447\u0435\u0437\u043D\u0435\u0442 \u0447\u0435\u0440\u0435\u0437 \u0441\u0443\u0442\u043A\u0438</option><option value="604800">\u0418\u0441\u0447\u0435\u0437\u043D\u0435\u0442 \u0447\u0435\u0440\u0435\u0437 \u043D\u0435\u0434\u0435\u043B\u044E</option></select></label>
 <div id="when" hidden><label>\u041C\u0435\u0441\u0442\u043D\u043E\u0435 \u0432\u0440\u0435\u043C\u044F<input type="datetime-local" value="${new Date(+when - when.getTimezoneOffset() * 6e4).toISOString().slice(0, 16)}" name="due"></label><small>\u041F\u043E\u044F\u0432\u0438\u0442\u0441\u044F \u043F\u0440\u0438 \u043F\u0435\u0440\u0432\u043E\u043C \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0438 \u0443\u0447\u0430\u0441\u0442\u043D\u0438\u043A\u0430 \u043F\u043E\u0441\u043B\u0435 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u043E\u0433\u043E \u0432\u0440\u0435\u043C\u0435\u043D\u0438, \u0431\u0435\u0437 push-\u0443\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F.</small></div>${submit("\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C")}</form>${btn("planned", "\u041E\u0442\u043B\u043E\u0436\u0435\u043D\u043D\u044B\u0435", "calendar-clock")}`
  );
  bind("planned", planned);
  $("#mode").onchange = () => $("#when").hidden = $("#mode").value !== "schedule";
  form(async ({ text, mode, due }) => {
    if (mode === "schedule") {
      await api("schedule", {
        room: state.active,
        text,
        due: +new Date(due),
        nonce: crypto.randomUUID()
      });
      field.value = "";
      resize();
      cancel();
      toast("\u0421\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435 \u043E\u0442\u043B\u043E\u0436\u0435\u043D\u043E");
    } else
      await send({
        text,
        ...mode === "silent" ? { silent: true } : { ttl: +mode }
      });
    close();
  });
}
function add() {
  sheet(
    "\u041F\u0440\u0438\u043A\u0440\u0435\u043F\u0438\u0442\u044C",
    `<div class="attachGrid">${[
      ["media", "\u0424\u043E\u0442\u043E \u0438 \u0432\u0438\u0434\u0435\u043E", "images"],
      ["file", "\u0414\u043E\u043A\u0443\u043C\u0435\u043D\u0442", "file"],
      ["voice", "\u0413\u043E\u043B\u043E\u0441\u043E\u0432\u043E\u0435", "mic"],
      ["round", "\u0412\u0438\u0434\u0435\u043E\u043A\u0440\u0443\u0436\u043E\u043A", "circle-play"],
      ["poll", "\u041E\u043F\u0440\u043E\u0441", "chart-no-axes-column"],
      ["shareContact", "\u041A\u043E\u043D\u0442\u0430\u043A\u0442", "contact"]
    ].map(([id, t, icon]) => btn(id, t, icon, "attachmentButton")).join(
      ""
    )}</div><a class="entry" id="gamesLink" href="https://ssait.ru/" target="_blank" rel="noopener noreferrer">${I("gamepad-2")}${column("\u0418\u0433\u0440\u044B", "ssait.ru")}${I("arrow-up-right")}</a>${entry("assistantCompose", "\u041F\u043E\u043C\u043E\u0449\u043D\u0438\u043A", "sparkles", "\u041F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u0438\u0442\u044C \u0447\u0435\u0440\u043D\u043E\u0432\u0438\u043A")}${entry("options", "\u041F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u044B \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0438", "clock-3", "\u0422\u0430\u0439\u043C\u0435\u0440, \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0430 \u0431\u0435\u0437 \u0437\u0432\u0443\u043A\u0430 \u0438 \u043F\u043E \u0440\u0430\u0441\u043F\u0438\u0441\u0430\u043D\u0438\u044E")}${entry("format", "\u0424\u043E\u0440\u043C\u0430\u0442 \u0442\u0435\u043A\u0441\u0442\u0430", "type", "\u0416\u0438\u0440\u043D\u044B\u0439, \u043A\u0443\u0440\u0441\u0438\u0432, \u043A\u043E\u0434 \u0438 \u0441\u043A\u0440\u044B\u0442\u044B\u0439 \u0442\u0435\u043A\u0441\u0442")}`
  );
  bind("assistantCompose", () => {
    const rid = state.active;
    assistant({ apply(text) {
      const field = $("#write");
      if (!field || state.active !== rid || !writeable(room())) return;
      close();
      const available = 4e3 - field.value.length;
      const addition = (field.value && !field.value.endsWith("\n") ? "\n" : "") + text;
      field.setRangeText(addition.slice(0, Math.max(0, available)), field.value.length, field.value.length, "end");
      resize();
      if (addition.length > available) toast("\u0427\u0435\u0440\u043D\u043E\u0432\u0438\u043A \u043E\u0433\u0440\u0430\u043D\u0438\u0447\u0435\u043D 4000 \u0441\u0438\u043C\u0432\u043E\u043B\u0430\u043C\u0438");
    } });
  });
  bind("media", async () => {
    const files = await choose("image/*,video/*", true);
    if (files?.length) attach(files);
  });
  bind("file", async () => {
    const files = await choose("", true);
    if (files?.length) attach(files);
  });
  bind("round", () => capture(true));
  bind("voice", () => capture(false));
  bind("poll", createPoll);
  bind("options", sendOptions);
  bind(
    "format",
    () => sheet(
      "\u0424\u043E\u0440\u043C\u0430\u0442 \u0442\u0435\u043A\u0441\u0442\u0430",
      "<p>**<b>\u0416\u0438\u0440\u043D\u044B\u0439</b>**</p><p>__<em>\u041A\u0443\u0440\u0441\u0438\u0432</em>__</p><p>~~<del>\u0417\u0430\u0447\u0451\u0440\u043A\u043D\u0443\u0442\u044B\u0439</del>~~</p><p>&#96;<code>\u041A\u043E\u0434</code>&#96;</p><p>||\u0421\u043A\u0440\u044B\u0442\u044B\u0439 \u0442\u0435\u043A\u0441\u0442||</p>"
    )
  );
  bind("shareContact", async () => {
    const { contacts: contacts2 } = await api("contacts");
    const people = [state.me, ...contacts2];
    sheet(
      "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043A\u043E\u043D\u0442\u0430\u043A\u0442",
      people.map(
        (p) => `<button class="person" id="share${p.id}">${avatar(p)}${column(p.name, "@" + p.nick)}</button>`
      ).join("")
    );
    for (const p of people)
      bind(
        "share" + p.id,
        () => confirmBox(
          "\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u043A\u043E\u043D\u0442\u0430\u043A\u0442?",
          p.name + " \xB7 @" + p.nick,
          "\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C",
          () => send({ text: "@" + p.nick }, false),
          false
        )
      );
  });
}
function attachThread(id) {
  clearStickerPreviews();
  jumpToLatest = false;
  const resume = state.topic ? null : readingPositions.get(id);
  reply = edit = pending2 = null;
  typing = 0;
  atBottom = true;
  state.focus = false;
  state.older = false;
  const thread = $(".thread");
  thread.innerHTML = `<header class="threadHead">${circle("back", "\u041D\u0430\u0437\u0430\u0434", "arrow-left", "back")}
 <button id="info" class="person"></button>
 <div class="tools">${circle("searchThread", "\u041F\u043E\u0438\u0441\u043A \u0432 \u0447\u0430\u0442\u0435", "search")}${circle("audioCall", "\u041F\u043E\u0437\u0432\u043E\u043D\u0438\u0442\u044C", "phone")}${circle("videoCall", "\u0412\u0438\u0434\u0435\u043E\u0437\u0432\u043E\u043D\u043E\u043A", "video")}${circle("details", "\u0421\u0432\u0435\u0434\u0435\u043D\u0438\u044F \u043E \u0447\u0430\u0442\u0435", "ellipsis-vertical")}</div></header>
 <div id="threadSections" class="threadSections">${room()?.kind === "group" ? btn("topics", state.topic?.name || "\u0422\u0435\u043C\u044B", "hash") : ""}
 ${state.topic ? "" : btn("firstUnread", "\u041A \u043D\u0435\u043F\u0440\u043E\u0447\u0438\u0442\u0430\u043D\u043D\u043E\u043C\u0443", "arrow-down")}${resume ? btn("resumeChat", "\u0413\u0434\u0435 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u043B\u0441\u044F", "bookmark") : ""}</div>
 <button id="inCall" hidden></button><button id="pinBar" hidden></button>
 <div id="history"><div id="stream" role="log" aria-label="\u0421\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F"></div></div>
 <div class="dock"><div class="dockInner">
 ${circle("toEnd", "\u041A \u043D\u043E\u0432\u044B\u043C \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F\u043C", "arrow-down")}
 <div id="picker" hidden></div>
 <div id="composerContext" hidden></div>
 <div id="outgoingStatus" role="status" hidden></div>
 <div id="muteInfo" role="status" hidden></div>
 <button id="locked" class="btn" hidden></button>
 <section id="inlineRecording" hidden aria-label="\u0417\u0430\u043F\u0438\u0441\u044C \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F"></section>
 <form id="compose">
 ${circle("attach", "\u041F\u0440\u0438\u043A\u0440\u0435\u043F\u0438\u0442\u044C", "paperclip")}<div class="textField"><textarea id="write" enterkeyhint="enter" rows="1" autocomplete="off" placeholder="\u0421\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435" maxlength="4000" aria-label="\u0421\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435"></textarea>${circle("emoji", "\u042D\u043C\u043E\u0434\u0437\u0438 \u0438 \u0441\u0442\u0438\u043A\u0435\u0440\u044B", "smile")}</div>
 ${circle("quickRound", "\u0412\u0438\u0434\u0435\u043E\u043A\u0440\u0443\u0436\u043E\u043A", "circle-dot")}${circle("record", "\u0413\u043E\u043B\u043E\u0441\u043E\u0432\u043E\u0435 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435", "mic", "accent")}<button id="send" class="circle accent" type="submit" aria-label="\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C" hidden>${I("arrow-up", 24)}</button>
 </form></div></div>`;
  $("#toEnd").hidden = true;
  const field = $("#write"), el = $("#history");
  field.value = drafts.get(draftKey()) || "";
  resize();
  void loadDraft(field);
  bind("firstUnread", () => readStart ? jump(readStart) : void 0);
  bind("resumeChat", () => jump(resume));
  bind("topics", () => topicsPanel(room(), async (topic) => {
    close();
    state.topic = topic;
    state.chat = [];
    state.pin = null;
    attachThread(id);
    await state.sync(true);
  }));
  bind("back", () => state.back());
  bind("info", state.info);
  bind("details", state.info);
  bind("searchThread", () => state.search(true));
  bind("pinBar", () => state.pin && jump(state.pin.id));
  bind("inCall", () => state.call(state.calls.find((a) => a.room === id)?.video));
  bind("audioCall", () => state.call(false));
  bind("videoCall", () => state.call(true));
  bind("toEnd", async () => {
    jumpToLatest = true;
    state.focus = false;
    atBottom = true;
    state.chat = [];
    await state.sync(true);
  });
  bind("attach", add);
  bind("quickRound", () => capture(true));
  bind("record", () => capture(false));
  bind("locked", async () => {
    const r = room();
    if (r.blocked) return state.info();
    await operation("preferences", { key: "muted", value: !r.muted });
  });
  $("#send").oncontextmenu = (e) => {
    e.preventDefault();
    if (!edit) sendOptions();
  };
  bind("emoji", () => {
    if ($("#picker").hidden) emojis();
    else $("#picker").hidden = true;
  });
  $("#send").onpointerdown = (e) => {
    if (document.activeElement === field) e.preventDefault();
  };
  $("#compose").onsubmit = safe((e) => {
    e.preventDefault();
    $("#picker").hidden = true;
    return send();
  });
  field.oninput = () => {
    resize();
    if (!state.me.ghost && field.value.trim() && Date.now() - typing > 3500) {
      typing = Date.now();
      api("typing", { room: id, value: true }).catch(() => {
      });
    }
  };
  field.onkeydown = (e) => {
    if (e.key === "Escape") {
      cancel();
      $("#picker").hidden = true;
    }
    if (e.key === "Enter" && !e.shiftKey && !e.isComposing && e.keyCode !== 229 && (!matchMedia("(pointer:coarse), (max-width: 720px)").matches || prefs("mobileEnter", "line") === "send")) {
      e.preventDefault();
      $("#compose").requestSubmit();
    }
    if (e.key === "ArrowUp" && !field.value && !reply && !edit) {
      const last = [...state.chat].reverse().find(
        (m) => m.sender === state.me.id && !m.poll && !m.sticker && !m.forwarded
      );
      if (last) {
        e.preventDefault();
        respond(last, true);
      }
    }
  };
  field.onpaste = safe((e) => {
    if (e.clipboardData.files.length) {
      e.preventDefault();
      attach([...e.clipboardData.files]);
    }
  });
  thread.ondragover = (e) => {
    if (e.dataTransfer.types.includes("Files") && writeable(room()))
      e.preventDefault();
  };
  thread.ondrop = safe((e) => {
    e.preventDefault();
    if (writeable(room()) && e.dataTransfer.files.length)
      attach([...e.dataTransfer.files]);
  });
  el.onscroll = () => {
    atBottom = nearEnd();
    updateHistoryButtons();
  };
  el.onclick = safe((e) => {
    $("#picker").hidden = true;
    return handleClick(e);
  });
  el.oncontextmenu = (e) => {
    if (e.target.closest("a,video,img.photo") || window.getSelection()?.toString())
      return;
    const m = pick(+e.target.closest(".msg")?.dataset.id);
    if (m) {
      e.preventDefault();
      messageActions(m);
    }
  };
  el.ondblclick = safe((e) => {
    if (e.target.closest("button,a,input")) return;
    const m = pick(+e.target.closest(".msg")?.dataset.id);
    if (m && writeable(room())) respond(m);
  });
  let touch;
  el.addEventListener("touchstart", (e) => {
    if (e.touches.length !== 1) return;
    const t = e.touches[0];
    const message = e.target.closest(".msg");
    if (!message || e.target.closest("audio,video,input")) return;
    touch = { x: t.clientX, y: t.clientY, id: Number(message.dataset.id), row: message };
  }, { passive: true });
  el.addEventListener("touchmove", (e) => {
    if (!touch) return;
    const t = e.touches[0];
    if (!t) return;
    const dx = t.clientX - touch.x, dy = t.clientY - touch.y;
    if (Math.abs(dy) > 36 || Math.abs(dx) < 9) return;
    touch.row.style.translate = Math.max(-32, Math.min(32, dx / 3)) + "px 0";
  }, { passive: true });
  const resetSwipe = () => {
    touch?.row.style.removeProperty("translate");
    touch = null;
  };
  el.addEventListener("touchcancel", resetSwipe);
  el.addEventListener("touchend", (e) => {
    if (!touch) return;
    const t = e.changedTouches[0], message = pick(touch.id);
    if (message && t && writeable(room()) && Math.abs(touch.x - t.clientX) > 66 && Math.abs(touch.y - t.clientY) < 36)
      respond(message);
    resetSwipe();
  }, { passive: true });
  renderThread(true);
}
function fitKeyboard() {
  const view2 = window.visualViewport;
  const root2 = $("#root");
  if (!view2 || view2.scale !== 1 || !root2) return;
  const focused = document.activeElement?.id === "write";
  const lifted = focused && (innerHeight - view2.height > 70 || view2.offsetTop > 0);
  root2.classList.toggle("keyboard", lifted);
  if (lifted) root2.style.setProperty("--keyboard-height", Math.round(view2.height) + "px");
  else root2.style.removeProperty("--keyboard-height");
  root2.style.height = lifted ? Math.round(view2.height) + "px" : "";
  root2.style.top = lifted ? Math.round(view2.offsetTop) + "px" : "";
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
function storyStrip() {
  const el = $("#storyStrip");
  if (!el) return;
  const groups = reel();
  const show = state.view === "people" || state.view === "chats" && !$("#find").value;
  el.hidden = !show;
  if (!show) return;
  const items = [...groups].map(([owner, items2]) => {
    const p = items2[0];
    return `<button type="button" class="storyThumb ${items2.some((v) => !v.seen) && owner !== state.me.id ? "fresh" : ""}" id="story${owner}">${avatar(p, "compact")}<span>${owner === state.me.id ? "\u041C\u043E\u044F" : h(p.name)}</span></button>`;
  });
  const html = `<button class="storyThumb" id="newStory"><span class="addStory">${I("plus", 20)}</span><span>\u0418\u0441\u0442\u043E\u0440\u0438\u044F</span></button>` + items.join("");
  if (el._html === html) return;
  el.innerHTML = html;
  el._html = html;
  bind("newStory", createStory);
  for (const owner of groups.keys()) bind("story" + owner, () => openStory(owner));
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
 ${own ? `<div class="row">${btn("viewers", "\u041F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u044B", "eye")}${circle("deleteStory", "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0438\u0441\u0442\u043E\u0440\u0438\u044E", "trash-2")}</div>` : btn("respondStory", "\u041D\u0430\u043F\u0438\u0441\u0430\u0442\u044C", "message-circle")}`,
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
  if (own) {
    $("#viewers").innerHTML = I("eye") + " " + story.viewers.length;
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
  content.classList.add("shade" + story.shade);
  if (story.file) {
    const blob = await api("storyFile", { id: p.id });
    if (!content.isConnected) return;
    url = URL.createObjectURL(blob);
    content.innerHTML = (story.kind === "video" ? `<video src="${url}" controls playsinline></video>` : `<img src="${url}" alt="\u0424\u043E\u0442\u043E \u0432 \u0438\u0441\u0442\u043E\u0440\u0438\u0438">`) + (story.caption ? `<p>${h(story.caption)}</p>` : "");
  } else {
    content.classList.add("justText");
    content.innerHTML = "<p>" + h(story.caption) + "</p>";
  }
}
function createStory() {
  let file, url;
  const ctl = new AbortController();
  sheet(
    "\u041D\u043E\u0432\u0430\u044F \u0438\u0441\u0442\u043E\u0440\u0438\u044F",
    `<p class="muted">\u0418\u0441\u0442\u043E\u0440\u0438\u044F \u0432\u0438\u0434\u043D\u0430 24 \u0447\u0430\u0441\u0430. \u0410\u0432\u0442\u043E\u0440 \u0432\u0438\u0434\u0438\u0442 \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u044B.</p>
 <form><div id="storyPreview" hidden></div>
 <label>\u041A\u0442\u043E \u0443\u0432\u0438\u0434\u0438\u0442 \u0438\u0441\u0442\u043E\u0440\u0438\u044E<select name="audience">
   <option value="conversations">\u041C\u043E\u0438 \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u044B \u0438 \u0442\u0435, \u043A\u043E\u043C\u0443 \u044F \u043F\u0438\u0441\u0430\u043B</option>
   <option value="mutual">\u0412\u0437\u0430\u0438\u043C\u043D\u044B\u0435 \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u044B</option>
   <option value="private">\u0422\u043E\u043B\u044C\u043A\u043E \u044F</option>
 </select></label>
 <textarea maxlength="360" name="caption" rows="4" placeholder="\u0422\u0435\u043A\u0441\u0442 \u0438\u0441\u0442\u043E\u0440\u0438\u0438" aria-label="\u0422\u0435\u043A\u0441\u0442 \u0438\u0441\u0442\u043E\u0440\u0438\u0438"></textarea>
 <div class="swatches">${["\u041A\u043E\u0440\u0430\u043B\u043B", "\u041C\u043E\u0440\u0435", "\u041B\u0435\u0441", "\u0421\u043B\u0438\u0432\u0430", "\u0413\u0440\u0430\u0444\u0438\u0442"].map((name, i) => `<label class="shade${i}" title="${name}"><input type="radio" name="shade" value="${i}" aria-label="${name}" ${i ? "" : "checked"}>${I("check")}</label>`).join("")}</div>
 ${btn("storyUpload", "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0444\u043E\u0442\u043E \u0438\u043B\u0438 \u0432\u0438\u0434\u0435\u043E", "image")}<small>\u0414\u043E 20 \u041C\u0411</small>${submit("\u041E\u043F\u0443\u0431\u043B\u0438\u043A\u043E\u0432\u0430\u0442\u044C")}</form>`,
    "",
    () => {
      ctl.abort();
      if (url) URL.revokeObjectURL(url);
    }
  );
  bind("storyUpload", async () => {
    const selected2 = await choose("image/*,video/*");
    if (!selected2 || ctl.signal.aborted) return;
    if (selected2.size > 20 * 1024 * 1024)
      throw problem("\u041C\u0430\u043A\u0441\u0438\u043C\u0430\u043B\u044C\u043D\u044B\u0439 \u0440\u0430\u0437\u043C\u0435\u0440 \u0444\u0430\u0439\u043B\u0430 \u2014 20 \u041C\u0411");
    const kind = mediaKind(selected2);
    if (!["photo", "video"].includes(kind))
      throw problem("\u041F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u044E\u0442\u0441\u044F JPG, PNG, GIF, WebP, MP4, MOV \u0438 WebM");
    file = kind === "photo" && selected2.type !== "image/gif" ? await photoFile(selected2) : selected2;
    if (ctl.signal.aborted) return;
    if (url) URL.revokeObjectURL(url);
    url = URL.createObjectURL(file);
    $("#storyPreview").hidden = false;
    $("#storyPreview").innerHTML = (kind === "photo" ? `<img alt="\u0424\u043E\u0442\u043E" src="${url}">` : `<video controls playsinline src="${url}"></video>`) + circle("clearStory", "\u0423\u0431\u0440\u0430\u0442\u044C \u0444\u0430\u0439\u043B", "x");
    bind("clearStory", () => {
      file = null;
      $("#storyPreview").hidden = true;
      $("#storyPreview").replaceChildren();
      URL.revokeObjectURL(url);
    });
  });
  form(async ({ caption, shade, audience }) => {
    let key2 = null;
    if (file)
      key2 = (await api("storyMedia", { kind: mediaKind(file) }, file, ctl.signal)).file;
    if (ctl.signal.aborted) return;
    await api("postStory", { caption, shade: +shade, file: key2, audience });
    close();
    await state.sync();
    toast("\u0418\u0441\u0442\u043E\u0440\u0438\u044F \u043E\u043F\u0443\u0431\u043B\u0438\u043A\u043E\u0432\u0430\u043D\u0430");
  });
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
function login(mode = "login", id = googleId) {
  googleId = id;
  const referral = currentReferral();
  if (referral && mode === "login" && !document.querySelector(".auth")) mode = "signup";
  const signup = mode === "signup", profile = mode === "register", recover2 = mode === "recover", enter = mode === "login";
  const prev = $(".auth [name=nick]")?.value || "";
  close();
  root.innerHTML = `<div class="authPage"><header class="siteHead">${logo}<div class="tools">${circle("theme", "\u0421\u043C\u0435\u043D\u0438\u0442\u044C \u0442\u0435\u043C\u0443", document.documentElement.dataset.mode === "dark" ? "sun" : "moon")}${btn("install", "\u0423\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C", "download", "btn install")}</div></header>
 <main class="welcome">
 <div class="illustration" aria-hidden="true"><div class="orbits"></div><img src="./scene.webp" alt="" fetchpriority="high"></div>
 <div class="auth">
 ${referral ? '<p class="muted">\u041F\u0440\u0438\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u0435 \u0432 ssait</p>' : ""}
 ${location.hash.startsWith("#join=") ? '<p class="muted">\u0412\u0430\u0441 \u043F\u0440\u0438\u0433\u043B\u0430\u0441\u0438\u043B\u0438 \u0432 \u0447\u0430\u0442. \u0412\u043E\u0439\u0434\u0438\u0442\u0435 \u0438\u043B\u0438 \u0437\u0430\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u0443\u0439\u0442\u0435\u0441\u044C, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043F\u0440\u0438\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u0435 \u0438 \u0440\u0435\u0448\u0438\u0442\u044C, \u0432\u0441\u0442\u0443\u043F\u0430\u0442\u044C \u043B\u0438 \u0432 \u0447\u0430\u0442.</p>' : ""}
 <h1>${profile ? "\u041F\u0440\u043E\u0444\u0438\u043B\u044C" : recover2 ? "\u041D\u043E\u0432\u044B\u0439 \u043F\u0430\u0440\u043E\u043B\u044C" : "\u0421\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F"}</h1>
 ${profile ? "" : recover2 ? '<p class="muted">\u0423\u043A\u0430\u0436\u0438\u0442\u0435 \u0440\u0435\u0437\u0435\u0440\u0432\u043D\u044B\u0439 \u043A\u043B\u044E\u0447 \u0438\u0437 \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043A \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u0438. \u041F\u0440\u0438 \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0438 \u0437\u0430\u0432\u0435\u0440\u0448\u0430\u0442\u0441\u044F \u0432\u0441\u0435 \u0434\u0440\u0443\u0433\u0438\u0435 \u0441\u0435\u0430\u043D\u0441\u044B \u0438 \u043E\u0442\u043A\u043B\u044E\u0447\u0438\u0442\u0441\u044F \u0434\u0432\u0443\u0445\u044D\u0442\u0430\u043F\u043D\u0430\u044F \u0437\u0430\u0449\u0438\u0442\u0430.</p>' : `<div class="segment">${btn("enter", "\u0412\u0445\u043E\u0434", "", enter ? "tab selected" : "tab")}${btn("signup", "\u0420\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044F", "", signup ? "tab selected" : "tab")}</div>`}
 ${(enter || signup) && (new URLSearchParams(location.search).get("app") === "android" || prefs("androidApp")) ? "<small>\u041F\u043E\u0441\u043B\u0435 \u0432\u0445\u043E\u0434\u0430 \u043C\u043E\u0436\u043D\u043E \u043D\u0430\u0441\u0442\u0440\u043E\u0438\u0442\u044C \u043F\u0440\u043E\u0444\u0438\u043B\u044C, \u0442\u0435\u043C\u0443 \u0438 \u043D\u043E\u043C\u0435\u0440 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430.</small>" : ""}
 <form>
 ${profile || signup ? `<label>\u0418\u043C\u044F<span class="field">${I("user-round", 19)}<input name="name" autocomplete="nickname" maxlength="36" placeholder="\u041A\u0430\u043A \u0432\u0430\u0441 \u043D\u0430\u0437\u044B\u0432\u0430\u0442\u044C"></span></label>` : ""}
 <label>\u041D\u0438\u043A<span class="field">${I("at-sign", 19)}<input name="nick" required value="${h(prev)}" autocomplete="username" autocapitalize="off" spellcheck="false" maxlength="25" placeholder="${enter || recover2 ? "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043D\u0438\u043A" : "\u041E\u0442 3 \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432 \u043B\u0430\u0442\u0438\u043D\u0438\u0446\u0435\u0439"}"></span></label>
 ${recover2 ? '<label>\u0420\u0435\u0437\u0435\u0440\u0432\u043D\u044B\u0439 \u043A\u043B\u044E\u0447<input name="recovery" required maxlength="80" autocomplete="off"></label>' : ""}
 ${profile ? "" : passField(recover2 ? "\u041D\u043E\u0432\u044B\u0439 \u043F\u0430\u0440\u043E\u043B\u044C" : "\u041F\u0430\u0440\u043E\u043B\u044C", "password", enter)}
 <div id="otpSlot" hidden></div>
 <p class="error" role="alert"></p>
 ${submit(profile ? "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C" : signup ? "\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u0430\u043A\u043A\u0430\u0443\u043D\u0442" : recover2 ? "\u0412\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u0434\u043E\u0441\u0442\u0443\u043F" : "\u0412\u043E\u0439\u0442\u0438", "arrow-right")}
 </form>
 ${enter ? btn("forgot", "\u0417\u0430\u0431\u044B\u043B\u0438 \u043F\u0430\u0440\u043E\u043B\u044C?", "", "plain") : recover2 ? btn("enter", "\u0412\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u043A\u043E \u0432\u0445\u043E\u0434\u0443", "", "plain") : ""}
 <div id="google"></div></div></main></div>`;
  bind("enter", () => login());
  bind("signup", () => login("signup"));
  bind("forgot", () => login("recover"));
  bind("install", install);
  offerInstall();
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
        const out = await api(mode, (signup || profile) && currentReferral() ? { ...fields, ref: currentReferral() } : fields);
        if (out.session) localStorage.setItem(sessionKey, out.session);
        await state.sync(true);
      } catch (e) {
        if (e.status === 428) {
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

// web/relay.js
var raw = (b) => Uint8Array.from(atob(b), (c) => c.charCodeAt(0));
var pack = (b) => btoa(String.fromCharCode(...new Uint8Array(b)));
var bytes = (s) => new TextEncoder().encode(s);
var alg = { name: "ECDH", namedCurve: "P-256" };
var rate = 16e3;
var encode = (x) => 128 + Math.round(
  Math.sign(x) * 127 * Math.log1p(255 * Math.min(1, Math.abs(x))) / Math.LN2 / 8
);
var decode = (x) => Math.sign(x - 128) * (Math.pow(256, Math.abs(x - 128) / 127) - 1) / 255;
async function protect(key2, binding, input) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const cipher = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv, additionalData: bytes(binding) },
    key2,
    input
  );
  return pack([...iv, ...new Uint8Array(cipher)]);
}
async function recover(key2, binding, packet) {
  const data = raw(packet);
  return new Uint8Array(
    await crypto.subtle.decrypt(
      {
        name: "AES-GCM",
        iv: data.subarray(0, 12),
        additionalData: bytes(binding)
      },
      key2,
      data.subarray(12)
    )
  );
}
function decodeAudio(ctx, data, peer) {
  if (!data.length) return;
  const buffer = ctx.createBuffer(1, data.length, rate);
  const out = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) out[i] = decode(data[i]);
  if (!peer.output) {
    peer.output = ctx.createGain();
    peer.output.connect(ctx.destination);
  }
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.connect(peer.output);
  const now = ctx.currentTime;
  if (!peer.next || peer.next < now - 0.03) peer.next = now + 0.25;
  if (peer.next - now > 1.8) return;
  source.start(Math.max(now, peer.next));
  peer.next += buffer.duration;
}
var Relay = class {
  constructor(session, client2, audio, ready) {
    this.s = session;
    this.client = client2;
    this.ctx = audio;
    this.ready = ready;
    this.buffer = [];
    this.seq = 0;
    this.closed = false;
    this.index = 0;
    this.canvas = document.createElement("canvas");
  }
  async request(p, key2) {
    if (this.closed || p.relay || p.removed) return;
    if (!p.keyPromise) {
      p.keyPromise = crypto.subtle.generateKey(alg, false, ["deriveKey"]);
    }
    const pair = await p.keyPromise;
    if (this.closed || p.removed) return;
    if (!p.keySent) {
      p.keySent = true;
      const pub = pack(await crypto.subtle.exportKey("raw", pair.publicKey));
      try {
        await p.signal({ type: "relay", key: pub });
      } catch (e) {
        p.keySent = false;
        throw e;
      }
    }
    if (!key2 || p.relay) return;
    const publicKey = await crypto.subtle.importKey(
      "raw",
      raw(key2),
      alg,
      false,
      []
    );
    const secret = await crypto.subtle.deriveKey(
      { name: "ECDH", public: publicKey },
      pair.privateKey,
      { name: "AES-GCM", length: 256 },
      false,
      ["encrypt", "decrypt"]
    );
    if (this.closed || p.removed) return;
    p.relay = { key: secret, after: 0 };
    p.pc.close();
    p.player.srcObject = null;
    p.frame = document.createElement("img");
    p.frame.alt = "";
    p.frame.className = "relayFrame";
    p.el.prepend(p.frame);
    await this.begin();
  }
  async begin() {
    if (this.running || this.closed) return;
    this.running = true;
    const ctx = this.ctx;
    if (!ctx) throw problem("\u0414\u043B\u044F \u0440\u0435\u0437\u0435\u0440\u0432\u043D\u043E\u0439 \u0441\u0432\u044F\u0437\u0438 \u043D\u0443\u0436\u0435\u043D Web Audio");
    if (ctx.state === "suspended") ctx.resume().catch(() => {
    });
    this.source = ctx.createMediaStreamSource(new MediaStream([this.s.audio]));
    const sample = (chunk) => {
      if (this.closed || this.s.muted) return;
      const ratio = ctx.sampleRate / rate;
      for (; this.index < chunk.length; this.index += ratio)
        this.buffer.push(encode(chunk[Math.floor(this.index)]));
      this.index -= chunk.length;
      if (this.buffer.length > rate * 2)
        this.buffer.splice(0, this.buffer.length - rate);
    };
    try {
      await ctx.audioWorklet.addModule("./audio.js?v=22");
      if (this.closed) return;
      this.tap = new AudioWorkletNode(ctx, "ssait-tap");
      this.tap.port.onmessage = (e) => sample(e.data);
    } catch {
      this.tap = ctx.createScriptProcessor(2048, 1, 1);
      this.tap.onaudioprocess = (e) => sample(e.inputBuffer.getChannelData(0));
    }
    this.source.connect(this.tap);
    this.tap.connect(ctx.destination);
    this.loop();
  }
  async image() {
    const view2 = $("#selfView");
    if (!view2 || !view2.videoWidth || !view2.videoHeight || !this.s.camera && !this.s.share)
      return new Uint8Array();
    const scale = Math.min(
      1,
      (this.s.share ? 664 : 384) / Math.max(view2.videoWidth, view2.videoHeight)
    );
    this.canvas.width = Math.round(view2.videoWidth * scale);
    this.canvas.height = Math.round(view2.videoHeight * scale);
    this.canvas.getContext("2d").drawImage(view2, 0, 0, this.canvas.width, this.canvas.height);
    const shot = await new Promise(
      (resolve) => this.canvas.toBlob(resolve, "image/jpeg", 0.57)
    );
    if (!shot || shot.size > 21e3 || !this.s.camera && !this.s.share)
      return new Uint8Array();
    return new Uint8Array(await shot.arrayBuffer());
  }
  async loop() {
    if (this.closed) return;
    const s = this.s, start = performance.now();
    let delay = 280;
    try {
      const list2 = [...s.peers.values()].filter((p) => p.relay && !p.removed);
      if (!list2.length) {
        this.buffer.length = 0;
        delay = 650;
        return;
      }
      const seq = ++this.seq;
      const frame = await this.image();
      const samples = this.s.muted ? [] : this.buffer.slice(-rate);
      this.buffer.length = 0;
      const input = new Uint8Array([
        samples.length >> 8,
        samples.length & 255,
        ...samples,
        ...frame
      ]);
      const to = await Promise.all(
        list2.map(async (p) => ({
          person: p.person,
          client: p.client,
          after: p.relay.after,
          packet: await protect(
            p.relay.key,
            [s.id, this.client, p.client, seq].join(":"),
            input
          )
        }))
      );
      if (this.closed) return;
      const out = await api("exchange", {
        room: s.room,
        call: s.id,
        client: this.client,
        seq,
        to
      });
      if (this.closed || out.ended) return;
      for (const packet of out.packets) {
        const p = s.peers.get(packet.sender);
        if (!p?.relay || p.removed || packet.seq <= p.relay.after) continue;
        const msg = await recover(
          p.relay.key,
          [s.id, p.client, this.client, packet.seq].join(":"),
          packet.packet
        );
        if (this.closed || p.removed) return;
        const n = msg[0] * 256 + msg[1];
        if (n > rate || 2 + n > msg.length) continue;
        p.relay.after = packet.seq;
        p.live = Date.now();
        if (n) decodeAudio(this.ctx, msg.subarray(2, 2 + n), p);
        if (msg.length > n + 2) {
          p.frame.src = "data:image/jpeg;base64," + pack(msg.subarray(n + 2));
          p.frame.hidden = false;
        } else p.frame.hidden = true;
        this.ready(p);
      }
    } catch (e) {
      delay = 900;
    } finally {
      if (!this.closed)
        this.timer = setTimeout(
          () => this.loop(),
          Math.max(20, delay - (performance.now() - start))
        );
    }
  }
  close() {
    this.closed = true;
    clearTimeout(this.timer);
    this.source?.disconnect();
    this.tap?.disconnect();
    if (this.tap?.port) this.tap.port.close();
    this.buffer.length = 0;
  }
};

// web/calls.js
var client = crypto.randomUUID();
var call = $("#call");
var bar = $("#callBar");
var sound = (hz, ms, delay = 0) => {
  try {
    if (!tone || tone.state !== "running" || !prefs("sound", true)) return;
    const start = tone.currentTime + delay;
    const o = tone.createOscillator(), v = tone.createGain();
    o.type = "sine";
    o.frequency.value = hz;
    o.connect(v);
    v.connect(tone.destination);
    v.gain.setValueAtTime(1e-4, start);
    v.gain.exponentialRampToValueAtTime(0.045, start + 0.02);
    v.gain.exponentialRampToValueAtTime(1e-4, start + ms / 1e3);
    o.start(start);
    o.stop(start + ms / 1e3);
  } catch {
  }
};
var tone;
function unlock() {
  try {
    tone ||= new AudioContext();
    if (tone.state === "suspended") tone.resume().catch(() => {
    });
  } catch {
  }
}
document.addEventListener("pointerdown", unlock, { once: true });
document.addEventListener("keydown", unlock, { once: true });
function chime() {
  sound(780, 160);
  sound(1030, 210, 0.08);
}
function ring() {
  sound(586, 360);
  sound(784, 480, 0.2);
}
var stop = (t) => {
  if (t) t.stop();
};
var stopAll = (s) => s?.getTracks().forEach(stop);
var feature = () => {
  if (!window.RTCPeerConnection || !navigator.mediaDevices?.getUserMedia)
    throw problem("\u0414\u043B\u044F \u0437\u0432\u043E\u043D\u043A\u043E\u0432 \u043D\u0443\u0436\u0435\u043D \u0431\u0440\u0430\u0443\u0437\u0435\u0440 \u0441 WebRTC \u0438 \u0434\u043E\u0441\u0442\u0443\u043F\u043E\u043C \u043A \u043C\u0438\u043A\u0440\u043E\u0444\u043E\u043D\u0443");
};
var cameraMode = (side) => ({
  facingMode: { ideal: side },
  width: { ideal: 960 },
  height: { ideal: 540 },
  frameRate: { ideal: 24 }
});
function button(id, active, label, icon) {
  const el = $("#" + id);
  if (!el) return;
  el.innerHTML = I(icon);
  el.title = label;
  el.setAttribute("aria-label", label);
  el.setAttribute("aria-pressed", String(active));
  el.classList.toggle("on", active);
}
var Phone = class {
  constructor() {
    __publicField(this, "current", null);
    __publicField(this, "incoming", null);
    __publicField(this, "ignored", /* @__PURE__ */ new Set());
    call.oncancel = (e) => {
      e.preventDefault();
      if (this.current) this.minimize();
      else this.decline();
    };
    bar.onclick = () => this.restore();
    window.addEventListener("pagehide", () => {
      if (this.current) this.end();
    });
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && this.current) this.resume();
    });
  }
  get busy() {
    return !!this.current;
  }
  async dial(r, video = false) {
    if (this.busy) {
      this.restore();
      return;
    }
    const existing = state.calls.find((a) => a.room === r.id);
    if (existing) return this.join(existing, video);
    return this.start(r, video);
  }
  async join(a, video = false) {
    if (this.busy) return this.restore();
    return this.start(
      {
        id: a.room,
        name: a.name,
        avatar: a.avatar,
        kind: a.nick ? "direct" : "group"
      },
      video,
      a
    );
  }
  signalIncoming(list2) {
    if (this.current) return;
    if (this.incoming && !list2.some((a2) => a2.id === this.incoming.id)) {
      this.dismiss();
      state.refreshCalls?.();
    }
    const a = list2.find(
      (v) => v.nick && v.host !== state.me.id && !v.answered && !this.ignored.has(v.id)
    );
    if (!a || this.incoming) return;
    this.incoming = a;
    call.className = "ring";
    call.innerHTML = `<section class="incoming">${avatar({ name: a.caller, avatar: a.callerAvatar }, "huge")}<h2>${h(a.caller)}</h2><p>${a.video ? "\u0412\u0445\u043E\u0434\u044F\u0449\u0438\u0439 \u0432\u0438\u0434\u0435\u043E\u0437\u0432\u043E\u043D\u043E\u043A" : "\u0412\u0445\u043E\u0434\u044F\u0449\u0438\u0439 \u0430\u0443\u0434\u0438\u043E\u0437\u0432\u043E\u043D\u043E\u043A"}</p><small>@${h(a.callerNick)}</small>
 <div class="callRow">${circle("reject", "\u041E\u0442\u043A\u043B\u043E\u043D\u0438\u0442\u044C", "phone-off", "red")}${a.video ? circle("answerAudio", "\u041E\u0442\u0432\u0435\u0442\u0438\u0442\u044C \u0431\u0435\u0437 \u0432\u0438\u0434\u0435\u043E", "phone", "green") : ""}${circle("answer", "\u041E\u0442\u0432\u0435\u0442\u0438\u0442\u044C", a.video ? "video" : "phone", "green")}</div>
 <small>\u041F\u0440\u0438 \u043F\u0440\u044F\u043C\u043E\u043C \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0438 \u0441\u043E\u0431\u0435\u0441\u0435\u0434\u043D\u0438\u043A \u043C\u043E\u0436\u0435\u0442 \u0443\u0437\u043D\u0430\u0442\u044C \u0432\u0430\u0448 IP-\u0430\u0434\u0440\u0435\u0441.</small></section>`;
    call.showModal();
    bind("reject", () => this.decline());
    bind("answer", () => this.join(a, !!a.video));
    bind("answerAudio", () => this.join(a, false));
    ring();
    this.ringer = setInterval(ring, 3e3);
    this.timeout = setTimeout(() => {
      if (this.incoming === a) {
        this.ignored.add(a.id);
        this.dismiss();
      }
    }, 46e3);
  }
  dismiss() {
    clearTimeout(this.timeout);
    clearInterval(this.ringer);
    this.incoming = null;
    call.close();
    call.replaceChildren();
  }
  decline() {
    const a = this.incoming;
    if (!a) return;
    this.ignored.add(a.id);
    this.dismiss();
    api("decline", { client, call: a.id, room: a.room }).then(() => state.sync()).catch(() => {
    });
  }
  async start(r, video, a) {
    feature();
    unlock();
    if (this.busy) return;
    if (this.incoming) {
      this.ignored.add(this.incoming.id);
      this.dismiss();
    }
    close();
    const s = this.current = {
      room: r.id,
      name: r.name,
      peers: /* @__PURE__ */ new Map(),
      since: 0,
      muted: false,
      side: "user",
      last: Date.now(),
      started: Date.now(),
      connected: 0,
      video,
      share: null,
      id: null
    };
    call.className = "calling";
    call.innerHTML = `<div class="callLayout"><div class="callHead">${circle("shrink", "\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C", "minimize-2")}<div><b>${h(r.name)}</b><small id="callTime">\u0417\u0430\u043F\u0440\u0430\u0448\u0438\u0432\u0430\u044E \u0434\u043E\u0441\u0442\u0443\u043F\u2026</small></div>${circle("expand", "\u041D\u0430 \u0432\u0435\u0441\u044C \u044D\u043A\u0440\u0430\u043D", "maximize")}</div>
 <div id="tiles"><div class="waiting">${avatar(r, "huge")}<b>${h(r.name)}</b><small>${a ? "\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435" : "\u0412\u044B\u0437\u043E\u0432"}</small></div></div>
 <div class="self" hidden><video muted playsinline autoplay id="selfView"></video></div>
 <button id="enableSound" hidden>${I("volume-2")}\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A</button>
 <div class="callFoot"><p id="callError" role="status"></p><div class="callRow">${circle("micToggle", "\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043C\u0438\u043A\u0440\u043E\u0444\u043E\u043D", "mic")}${circle("camToggle", "\u041A\u0430\u043C\u0435\u0440\u0430", "video")}${circle("flip", "\u0421\u043C\u0435\u043D\u0438\u0442\u044C \u043A\u0430\u043C\u0435\u0440\u0443", "switch-camera")}${navigator.mediaDevices.getDisplayMedia ? circle("screen", "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u044D\u043A\u0440\u0430\u043D", "screen-share") : ""}${circle("endCall", "\u0417\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u044C \u0437\u0432\u043E\u043D\u043E\u043A", "phone-off", "red")}</div></div></div>`;
    call.showModal();
    const action = (id, fn) => bind(id, async () => {
      try {
        await fn();
        if (this.current === s) $("#callError").textContent = "";
      } catch (e) {
        if (this.current === s) $("#callError").textContent = errorText(e);
      }
    });
    bind("endCall", () => this.end());
    bind("shrink", () => this.minimize());
    bind("enableSound", () => this.resume());
    action(
      "expand",
      () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()
    );
    if (!document.fullscreenEnabled) $("#expand").hidden = true;
    for (const el of $$(".callRow button:not(#endCall)", call))
      el.disabled = true;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true },
        video: video ? cameraMode(s.side) : false
      });
      if (this.current !== s) {
        stopAll(stream);
        return;
      }
      s.audio = stream.getAudioTracks()[0];
      s.camera = stream.getVideoTracks()[0];
      if (!s.audio) throw problem("\u041C\u0438\u043A\u0440\u043E\u0444\u043E\u043D \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D");
      s.audio.onended = () => {
        if (s === this.current) this.end("\u041E\u0442\u043A\u043B\u044E\u0447\u0451\u043D \u043C\u0438\u043A\u0440\u043E\u0444\u043E\u043D");
      };
      $("#callTime").textContent = "\u0421\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435\u2026";
      this.preview(s);
      const out = await api(a ? "callJoin" : "callStart", {
        room: r.id,
        video,
        call: a?.id,
        client
      });
      if (this.current !== s) {
        api("hangup", { call: out.id, room: r.id, client }).catch(() => {
        });
        return;
      }
      s.id = out.id;
      s.ice = out.iceServers;
      s.last = Date.now();
      for (const el of $$(".callRow button", call)) el.disabled = false;
      action("micToggle", () => {
        s.muted = !s.muted;
        s.audio.enabled = !s.muted;
        this.preview(s);
      });
      action("camToggle", () => this.toggleVideo(s));
      action(
        "flip",
        () => this.camera(s, s.side === "user" ? "environment" : "user")
      );
      action("screen", () => this.screen(s));
      s.relay = new Relay(s, client, tone, () => {
        if (this.current === s) {
          s.connected ||= Date.now();
          $("#callError").textContent = "\u0420\u0435\u0437\u0435\u0440\u0432\u043D\u0430\u044F \u0441\u0432\u044F\u0437\u044C \xB7 HTTPS";
          $("#enableSound").hidden = tone?.state === "running";
        }
      });
      this.preview(s);
      this.tick(s);
      s.clock = setInterval(() => this.time(s), 500);
      this.poll(s);
    } catch (e) {
      if (this.current === s) {
        this.finish(s, errorText(e));
        if (a)
          api("decline", { call: a.id, room: r.id, client }).catch(() => {
          });
      }
    }
  }
  preview(s) {
    const track = s.share || s.camera;
    const player = $("#selfView");
    player.parentElement.hidden = !track;
    if (track && player.srcObject?.getVideoTracks()[0] !== track) {
      player.srcObject = new MediaStream([track]);
      player.play().catch(() => {
      });
    }
    if (!track) player.srcObject = null;
    player.style.transform = !s.share && s.side === "user" ? "scaleX(-1)" : "none";
    button(
      "micToggle",
      s.muted,
      s.muted ? "\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043C\u0438\u043A\u0440\u043E\u0444\u043E\u043D" : "\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043C\u0438\u043A\u0440\u043E\u0444\u043E\u043D",
      s.muted ? "mic-off" : "mic"
    );
    button(
      "camToggle",
      !!s.camera,
      s.camera ? "\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043A\u0430\u043C\u0435\u0440\u0443" : "\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043A\u0430\u043C\u0435\u0440\u0443",
      s.camera ? "video" : "video-off"
    );
    button(
      "screen",
      !!s.share,
      s.share ? "\u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u043F\u043E\u043A\u0430\u0437" : "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u044D\u043A\u0440\u0430\u043D",
      s.share ? "screen-share-off" : "screen-share"
    );
    $("#flip").hidden = !s.camera || !!s.share;
    $("#camToggle").disabled = !!s.share;
  }
  async replace(s) {
    if (this.current !== s) return;
    this.preview(s);
    await Promise.all(
      [...s.peers.values()].map(
        (peer) => peer.relay ? null : peer.video?.replaceTrack(s.share || s.camera || null)
      )
    );
  }
  async camera(s, side) {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: cameraMode(side),
      audio: false
    });
    if (this.current !== s || s.share) {
      stopAll(stream);
      return;
    }
    stop(s.camera);
    s.camera = stream.getVideoTracks()[0];
    s.side = side;
    s.camera.onended = () => {
      if (this.current === s) {
        s.camera = null;
        this.replace(s).catch(() => {
        });
      }
    };
    await this.replace(s);
  }
  async toggleVideo(s) {
    if (s.share) return;
    if (s.camera) {
      stop(s.camera);
      s.camera = null;
      return this.replace(s);
    }
    return this.camera(s, s.side);
  }
  async screen(s) {
    if (s.share) {
      stop(s.share);
      s.share = null;
      return this.replace(s);
    }
    const stream = await navigator.mediaDevices.getDisplayMedia({
      video: true,
      audio: false
    });
    if (this.current !== s) {
      stopAll(stream);
      return;
    }
    s.share = stream.getVideoTracks()[0];
    stop(s.camera);
    s.camera = null;
    s.share.onended = () => {
      if (this.current === s) {
        s.share = null;
        this.replace(s).catch(() => {
        });
      }
    };
    await this.replace(s);
  }
  resume() {
    const btn2 = $("#enableSound");
    if (!btn2) return;
    btn2.hidden = true;
    unlock();
    for (const video of $$("#tiles video"))
      if (video.srcObject)
        video.play().catch(() => {
          if (video.srcObject) btn2.hidden = false;
        });
  }
  minimize() {
    if (document.fullscreenElement === document.documentElement)
      document.exitFullscreen().catch(() => {
      });
    call.close();
    bar.hidden = false;
    bar.innerHTML = I("phone", 18) + h(this.current?.name) + "<span></span>" + I("maximize-2", 17);
    this.resume();
  }
  restore() {
    if (!this.current) return;
    unlock();
    if (!call.open) call.showModal();
    bar.hidden = true;
    this.resume();
  }
  tick(s) {
    if (!s.connected && !s.answered && Date.now() - s.started > 52e3)
      this.end("\u041D\u0435\u0442 \u043E\u0442\u0432\u0435\u0442\u0430");
    else if (s.answered && !s.connected && Date.now() - s.answerAt > 38e3)
      this.end("\u041D\u0435\u0442 \u043F\u0440\u044F\u043C\u043E\u0433\u043E \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u044F. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0434\u0440\u0443\u0433\u0443\u044E \u0441\u0435\u0442\u044C.");
    else if (Date.now() - s.last > 35e3) this.end("\u0421\u0432\u044F\u0437\u044C \u043F\u0440\u0435\u0440\u0432\u0430\u043B\u0430\u0441\u044C");
  }
  time(s) {
    if (this.current !== s) return;
    const established = (p) => p.pc.connectionState === "connected" || ["completed", "connected"].includes(p.pc.iceConnectionState);
    const active = [...s.peers.values()].some(
      (p) => established(p) || Date.now() - p.live < 4500
    );
    for (const p of s.peers.values()) {
      if (established(p)) {
        p.lastGood = Date.now();
        continue;
      }
      if (!p.relay && !p.keySent && Date.now() - p.lastGood > 6200) {
        $("#callError").textContent = "\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0430\u044E \u0440\u0435\u0437\u0435\u0440\u0432\u043D\u0443\u044E \u0441\u0432\u044F\u0437\u044C\u2026";
        s.relay.request(p).catch(() => {
        });
      }
    }
    if (active) s.lastMedia = Date.now();
    if (s.connected && !active && s.peers.size && Date.now() - (s.lastMedia || s.connected) > 28e3) {
      this.end("\u041F\u0435\u0440\u0435\u0434\u0430\u0447\u0430 \u043F\u0440\u0435\u0440\u0432\u0430\u043B\u0430\u0441\u044C");
      return;
    }
    const status = active ? duration((Date.now() - (s.connected || Date.now())) / 1e3) : s.answered ? s.peers.size ? "\u0421\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435\u2026" : "\u041E\u0436\u0438\u0434\u0430\u043D\u0438\u0435 \u0443\u0447\u0430\u0441\u0442\u043D\u0438\u043A\u043E\u0432" : "\u0412\u044B\u0437\u043E\u0432\u2026";
    $("#callTime").textContent = status;
    if (!bar.hidden && $("span", bar)) $("span", bar).textContent = status;
    this.tick(s);
  }
  async poll(s) {
    if (this.current !== s || !s.id) return;
    let wait = 850;
    try {
      const out = await api("callSync", {
        client,
        room: s.room,
        call: s.id,
        since: s.since,
        muted: s.muted,
        video: !!(s.camera || s.share),
        sharing: !!s.share
      });
      if (this.current !== s) return;
      if (out.ended) {
        this.finish(
          s,
          {
            timeout: "\u041D\u0435\u0442 \u043E\u0442\u0432\u0435\u0442\u0430",
            declined: "\u0417\u0432\u043E\u043D\u043E\u043A \u043E\u0442\u043A\u043B\u043E\u043D\u0451\u043D",
            disconnected: "\u0421\u0432\u044F\u0437\u044C \u043F\u0440\u0435\u0440\u0432\u0430\u043B\u0430\u0441\u044C"
          }[out.reason] || "\u0417\u0432\u043E\u043D\u043E\u043A \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D"
        );
        return;
      }
      if (!s.answered && out.answered) {
        s.answered = true;
        s.answerAt = Date.now();
      }
      s.last = Date.now();
      const ids = new Set(out.people.map((p) => p.person));
      for (const [id, p] of s.peers)
        if (!ids.has(id)) {
          this.remove(p);
          s.peers.delete(id);
        }
      for (const p of out.people)
        if (p.person !== state.me.id) {
          let peer = s.peers.get(p.person);
          if (peer && p.client !== peer.client) {
            this.remove(peer);
            s.peers.delete(p.person);
            peer = null;
          }
          if (!peer) peer = await this.add(s, p);
          if (s !== this.current) return;
          peer.el.classList.toggle("video", !!p.video);
          peer.el.classList.toggle("sharing", !!p.sharing);
          $(".micState", peer.el).hidden = !p.muted;
        }
      $("#tiles").dataset.count = s.peers.size;
      $(".waiting", call).hidden = !!s.peers.size;
      for (const item of out.signals) {
        const peer = s.peers.get(item.sender);
        if (peer?.client === item.device) {
          try {
            await this.receive(peer, JSON.parse(item.payload));
          } catch (e) {
            if (this.current === s)
              $("#callError").textContent = "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u0442\u044C \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435";
          }
        }
        s.since = item.id;
      }
      wait = s.connected ? 1750 : s.answered ? 480 : 950;
    } catch (e) {
      if (this.current !== s) return;
      if ([401, 403, 410].includes(e.status))
        return this.finish(s, "\u0417\u0432\u043E\u043D\u043E\u043A \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D");
      wait = 1400;
    }
    if (this.current === s) s.timer = setTimeout(() => this.poll(s), wait);
  }
  remove(peer) {
    peer.removed = true;
    peer.output?.disconnect();
    peer.pc.close();
    peer.el.remove();
    peer.player.srcObject = null;
  }
  async add(s, p) {
    const pc = new RTCPeerConnection({
      iceServers: s.ice,
      bundlePolicy: "max-bundle"
    });
    const el = document.createElement("div");
    el.className = "tile";
    el.innerHTML = `<video playsinline autoplay></video>${avatar(p, "huge")}<div class="who"><span class="micState">${I("mic-off", 15)}</span>${h(p.name)}</div>`;
    const player = $("video", el);
    const stream = new MediaStream();
    player.srcObject = stream;
    $("#tiles").append(el);
    const signal = (payload) => api("signal", {
      room: s.room,
      call: s.id,
      client,
      target: p.person,
      to: p.client,
      payload
    });
    pc.ontrack = ({ track }) => {
      stream.addTrack(track);
      player.play().catch(() => {
        if (player.srcObject && this.current === s)
          $("#enableSound").hidden = false;
      });
    };
    pc.onicecandidate = ({ candidate }) => {
      if (candidate && s === this.current)
        signal({ type: "ice", candidate: candidate.toJSON() }).catch(() => {
        });
    };
    const local = new MediaStream([s.audio]);
    pc.addTrack(s.audio, local);
    const offerer = state.me.id < p.person;
    const video = offerer ? pc.addTransceiver("video", { direction: "sendrecv", streams: [local] }).sender : null;
    const peer = {
      pc,
      video,
      el,
      player,
      signal,
      person: p.person,
      client: p.client,
      queue: [],
      lastGood: Date.now()
    };
    s.peers.set(p.person, peer);
    const onState = () => {
      if (s !== this.current || pc.connectionState === "closed") return;
      if (pc.connectionState === "connected" || ["completed", "connected"].includes(pc.iceConnectionState)) {
        s.connected ||= Date.now();
        $("#callError").textContent = "";
        this.resume();
      } else if (pc.connectionState === "failed" || pc.iceConnectionState === "failed") {
        if (offerer && !peer.restarted) {
          peer.restarted = true;
          this.offer(peer, true).catch(() => {
          });
        }
        $("#callError").textContent = "\u041D\u0435 \u0443\u0434\u0430\u0451\u0442\u0441\u044F \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u043F\u0440\u044F\u043C\u043E\u0435 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435";
      }
    };
    pc.onconnectionstatechange = pc.oniceconnectionstatechange = onState;
    if (video && (s.share || s.camera))
      await video.replaceTrack(s.share || s.camera);
    if (offerer) await this.offer(peer, false);
    return peer;
  }
  async offer(peer, restart) {
    const { pc, signal } = peer;
    await pc.setLocalDescription(await pc.createOffer({ iceRestart: restart }));
    await signal({ type: "offer", sdp: pc.localDescription.sdp });
  }
  async receive(peer, data) {
    const { pc, signal, queue: queue2 } = peer;
    if (data.type === "relay")
      return this.current?.relay.request(peer, data.key);
    if (peer.relay) return;
    if (data.type === "ice") {
      if (!pc.remoteDescription) queue2.push(data.candidate);
      else await pc.addIceCandidate(data.candidate);
      return;
    }
    if (data.type === "offer" || data.type === "answer") {
      await pc.setRemoteDescription({ type: data.type, sdp: data.sdp });
      if (data.type === "offer") {
        const transceiver = pc.getTransceivers().find((t) => t.receiver.track.kind === "video");
        if (transceiver) {
          transceiver.direction = "sendrecv";
          peer.video = transceiver.sender;
          await peer.video.replaceTrack(
            this.current?.share || this.current?.camera || null
          );
        }
        await pc.setLocalDescription(await pc.createAnswer());
        await signal({ type: "answer", sdp: pc.localDescription.sdp });
      }
      for (const ice of queue2.splice(0))
        await pc.addIceCandidate(ice).catch(() => {
        });
    }
  }
  end(message = "\u0417\u0432\u043E\u043D\u043E\u043A \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D") {
    const s = this.current;
    if (!s) return;
    if (s.id)
      api("hangup", { client, call: s.id, room: s.room }).then(() => state.sync()).catch(() => {
      });
    this.finish(s, message);
  }
  finish(s, message) {
    if (s !== this.current) return;
    this.current = null;
    if (s.id) this.ignored.add(s.id);
    clearTimeout(s.timer);
    clearInterval(s.clock);
    s.relay?.close();
    for (const p of s.peers.values()) this.remove(p);
    stop(s.audio);
    stop(s.camera);
    stop(s.share);
    if (document.fullscreenElement === document.documentElement)
      document.exitFullscreen().catch(() => {
      });
    this.dismiss();
    bar.hidden = true;
    state.calls = state.calls.filter((a) => a.id !== s.id);
    toast(message);
    sound(325, 150);
    state.refreshCalls?.();
  }
};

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
    var row2 = 0;
    var col = 0;
    for (row2 = 0; row2 < moduleCount; row2++) {
      for (col = 0; col < moduleCount; col++) {
        var sameCount = 0;
        var dark = qrCode.isDark(row2, col);
        for (var r = -1; r <= 1; r++) {
          if (row2 + r < 0 || moduleCount <= row2 + r) {
            continue;
          }
          for (var c = -1; c <= 1; c++) {
            if (col + c < 0 || moduleCount <= col + c) {
              continue;
            }
            if (r === 0 && c === 0) {
              continue;
            }
            if (dark === qrCode.isDark(row2 + r, col + c)) {
              sameCount++;
            }
          }
        }
        if (sameCount > 5) {
          lostPoint += 3 + sameCount - 5;
        }
      }
    }
    for (row2 = 0; row2 < moduleCount - 1; row2++) {
      for (col = 0; col < moduleCount - 1; col++) {
        var count = 0;
        if (qrCode.isDark(row2, col)) count++;
        if (qrCode.isDark(row2 + 1, col)) count++;
        if (qrCode.isDark(row2, col + 1)) count++;
        if (qrCode.isDark(row2 + 1, col + 1)) count++;
        if (count === 0 || count === 4) {
          lostPoint += 3;
        }
      }
    }
    for (row2 = 0; row2 < moduleCount; row2++) {
      for (col = 0; col < moduleCount - 6; col++) {
        if (qrCode.isDark(row2, col) && !qrCode.isDark(row2, col + 1) && qrCode.isDark(row2, col + 2) && qrCode.isDark(row2, col + 3) && qrCode.isDark(row2, col + 4) && !qrCode.isDark(row2, col + 5) && qrCode.isDark(row2, col + 6)) {
          lostPoint += 40;
        }
      }
    }
    for (col = 0; col < moduleCount; col++) {
      for (row2 = 0; row2 < moduleCount - 6; row2++) {
        if (qrCode.isDark(row2, col) && !qrCode.isDark(row2 + 1, col) && qrCode.isDark(row2 + 2, col) && qrCode.isDark(row2 + 3, col) && qrCode.isDark(row2 + 4, col) && !qrCode.isDark(row2 + 5, col) && qrCode.isDark(row2 + 6, col)) {
          lostPoint += 40;
        }
      }
    }
    var darkCount = 0;
    for (col = 0; col < moduleCount; col++) {
      for (row2 = 0; row2 < moduleCount; row2++) {
        if (qrCode.isDark(row2, col)) {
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
  var list2 = [];
  for (var i = 0; i < length; i++) {
    var count = rsBlock[i * 3 + 0];
    var totalCount = rsBlock[i * 3 + 1];
    var dataCount = rsBlock[i * 3 + 2];
    for (var j = 0; j < count; j++) {
      list2.push(new QRRSBlock(totalCount, dataCount));
    }
  }
  return list2;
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
  isDark: function(row2, col) {
    if (row2 < 0 || this.moduleCount <= row2 || col < 0 || this.moduleCount <= col) {
      throw new Error(row2 + "," + col);
    }
    return this.modules[row2][col];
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
    for (var row2 = 0; row2 < this.moduleCount; row2++) {
      this.modules[row2] = new Array(this.moduleCount);
      for (var col = 0; col < this.moduleCount; col++) {
        this.modules[row2][col] = null;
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
  setupPositionProbePattern: function(row2, col) {
    for (var r = -1; r <= 7; r++) {
      if (row2 + r <= -1 || this.moduleCount <= row2 + r) continue;
      for (var c = -1; c <= 7; c++) {
        if (col + c <= -1 || this.moduleCount <= col + c) continue;
        if (0 <= r && r <= 6 && (c === 0 || c === 6) || 0 <= c && c <= 6 && (r === 0 || r === 6) || 2 <= r && r <= 4 && 2 <= c && c <= 4) {
          this.modules[row2 + r][col + c] = true;
        } else {
          this.modules[row2 + r][col + c] = false;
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
    for (var row2 = 0; row2 < this.modules.length; row2++) {
      var y = row2 * cs;
      for (var col = 0; col < this.modules[row2].length; col++) {
        var x = col * cs;
        var dark = this.modules[row2][col];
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
        var row2 = pos[i];
        var col = pos[j];
        if (this.modules[row2][col] !== null) {
          continue;
        }
        for (var r = -2; r <= 2; r++) {
          for (var c = -2; c <= 2; c++) {
            if (Math.abs(r) === 2 || Math.abs(c) === 2 || r === 0 && c === 0) {
              this.modules[row2 + r][col + c] = true;
            } else {
              this.modules[row2 + r][col + c] = false;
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
    var row2 = this.moduleCount - 1;
    var bitIndex = 7;
    var byteIndex = 0;
    for (var col = this.moduleCount - 1; col > 0; col -= 2) {
      if (col === 6) col--;
      while (true) {
        for (var c = 0; c < 2; c++) {
          if (this.modules[row2][col - c] === null) {
            var dark = false;
            if (byteIndex < data.length) {
              dark = (data[byteIndex] >>> bitIndex & 1) === 1;
            }
            var mask = QRUtil.getMask(maskPattern, row2, col - c);
            if (mask) {
              dark = !dark;
            }
            this.modules[row2][col - c] = dark;
            bitIndex--;
            if (bitIndex === -1) {
              byteIndex++;
              bitIndex = 7;
            }
          }
        }
        row2 += inc;
        if (row2 < 0 || this.moduleCount <= row2) {
          row2 -= inc;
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
function roomPicture(r) {
  sheet("\u0410\u0432\u0430\u0442\u0430\u0440 \u0447\u0430\u0442\u0430", `<div class="profileHeader">${avatar(r, "huge")}</div>
    ${btn("uploadRoom", "\u0417\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0444\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u044E", "camera", "btn primary")}
    <small>\u0418\u043B\u0438 \u0432\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u044D\u043C\u043E\u0434\u0437\u0438</small>
    <div class="badgeGrid">${"\u{1F4AC} \u{1F30A} \u{1F525} \u{1FA90} \u{1F319} \u{1F338} \u{1F98A} \u{1F408} \u{1F43C} \u{1F438} \u{1F43E} \u{1F352} \u26A1 \u{1F3C6} \u{1F3AE} \u{1F3A7} \u{1F4DA} \u{1F680} \u{1F9E1} \u{1F48E} \u{1F3A8} \u{1F6F9} \u{1F3C0} \u{1F3AC}".split(" ").map((x) => `<button data-badge="${x}">${x}</button>`).join("")}</div>
    ${btn("resetRoom", "\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u0430\u0432\u0430\u0442\u0430\u0440")}`);
  bind("uploadRoom", async () => {
    const file = await choose("image/*");
    if (!file || !$("#uploadRoom")) return;
    await api("roomAvatar", { room: r.id }, await photoFile(file, true));
    close();
    await state.sync();
  });
  const apply = async (badge) => {
    await setRoom("roomBadge", { badge }, r);
  };
  bind("resetRoom", () => apply(""));
  for (const el of $$("[data-badge]")) el.onclick = safe(() => apply(el.dataset.badge));
}
async function administrators(r) {
  sheet("\u0410\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440\u044B", `${btn("backToInfo", "\u041A \u0441\u0432\u0435\u0434\u0435\u043D\u0438\u044F\u043C \u043E \u0447\u0430\u0442\u0435", "arrow-left")}
    <div id="roomAdmins" class="stack" aria-busy="true"><p class="muted">\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0443\u0447\u0430\u0441\u0442\u043D\u0438\u043A\u043E\u0432\u2026</p></div>`);
  bind("backToInfo", info);
  const list2 = $("#roomAdmins");
  let people;
  try {
    ({ people } = await api("members", { room: r.id }));
  } catch (error) {
    if (!list2.isConnected) return;
    list2.removeAttribute("aria-busy");
    list2.innerHTML = btn("retryAdmins", "\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0443", "refresh-cw");
    bind("retryAdmins", () => administrators(r));
    throw error;
  }
  if (!list2.isConnected) return;
  list2.removeAttribute("aria-busy");
  const members = people.filter((p) => !p.admin && !p.owns);
  const item = (p) => `${avatar(p, "compact")}${column(p.name, "@" + p.nick)}`;
  const edit2 = (p) => `<button type="button" class="person" id="adminPerson${p.id}">${item(p)}${I("chevron-right")}</button>`;
  list2.innerHTML = `<div class="menu"><h3>\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435</h3>${people.filter((p) => p.owns || p.admin).map((p) => p.owns ? `<div class="person">${item(p)}<small>\u0412\u043B\u0430\u0434\u0435\u043B\u0435\u0446</small></div>` : edit2(p)).join("")}</div>
    <h3>\u041D\u0430\u0437\u043D\u0430\u0447\u0438\u0442\u044C \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440\u0430</h3>
    ${members.length ? '<label>\u041D\u0430\u0439\u0442\u0438 \u0443\u0447\u0430\u0441\u0442\u043D\u0438\u043A\u0430<input id="findAdmin" type="search" placeholder="\u0418\u043C\u044F \u0438\u043B\u0438 @\u043D\u0438\u043A" autocomplete="off"></label>' : ""}
    <div id="adminCandidates" class="menu"></div>`;
  const openRights = (p) => permissions(r, p, () => administrators(r));
  for (const p of people.filter((p2) => p2.admin && !p2.owns)) bind("adminPerson" + p.id, () => openRights(p));
  const search2 = $("#findAdmin");
  const candidates = $("#adminCandidates");
  candidates.innerHTML = members.length ? members.map(edit2).join("") + '<p id="noAdminMatches" class="muted" role="status" hidden>\u0423\u0447\u0430\u0441\u0442\u043D\u0438\u043A\u0438 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u044B</p>' : '<p class="muted">\u0412\u0441\u0435 \u0443\u0447\u0430\u0441\u0442\u043D\u0438\u043A\u0438 \u0443\u0436\u0435 \u0443\u043F\u0440\u0430\u0432\u043B\u044F\u044E\u0442 \u0447\u0430\u0442\u043E\u043C. \u0427\u0442\u043E\u0431\u044B \u043D\u0430\u0437\u043D\u0430\u0447\u0438\u0442\u044C \u043D\u043E\u0432\u043E\u0433\u043E \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440\u0430, \u0441\u043D\u0430\u0447\u0430\u043B\u0430 \u043F\u0440\u0438\u0433\u043B\u0430\u0441\u0438\u0442\u0435 \u0435\u0433\u043E \u0432 \u0447\u0430\u0442.</p>';
  if (!search2) return;
  const rows = members.map((p) => {
    const id = "adminPerson" + p.id;
    bind(id, () => openRights(p));
    return { element: document.getElementById(id), name: p.name.toLowerCase(), nick: p.nick.toLowerCase() };
  });
  search2.oninput = () => {
    const query = search2.value.trim().toLowerCase().replace(/^@/, "");
    for (const row2 of rows) row2.element.hidden = !row2.name.includes(query) && !row2.nick.includes(query);
    $("#noAdminMatches").hidden = rows.some((row2) => !row2.element.hidden);
  };
}
function permissions(r, p, back2) {
  const items = [[1, "\u041C\u0435\u043D\u044F\u0442\u044C \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435, \u043E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u0438 \u0430\u0432\u0430\u0442\u0430\u0440"], [2, "\u0423\u0434\u0430\u043B\u044F\u0442\u044C \u0438 \u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0443\u0447\u0430\u0441\u0442\u043D\u0438\u043A\u043E\u0432"], [4, "\u0423\u0434\u0430\u043B\u044F\u0442\u044C \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F \u0438 \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u0442\u044C \u043E\u043F\u0440\u043E\u0441\u044B"], [8, "\u0417\u0430\u043A\u0440\u0435\u043F\u043B\u044F\u0442\u044C \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F"]];
  if (r.kind === "channel") items.push([16, "\u041F\u0443\u0431\u043B\u0438\u043A\u043E\u0432\u0430\u0442\u044C \u0432 \u043A\u0430\u043D\u0430\u043B\u0435"]);
  sheet("\u041F\u0440\u0430\u0432\u0430 \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440\u0430", `${back2 ? btn("backToAdmins", "\u041A \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440\u0430\u043C", "arrow-left") : ""}
    <form><div class="row">${avatar(p, "compact")}${column(p.name, "@" + p.nick)}</div>
    ${items.map(([flag, label]) => `<label class="grant"><input type="checkbox" name="flag${flag}" ${!p.admin || p.rights & flag ? "checked" : ""}>${label}</label>`).join("")}
    ${submit(p.admin ? "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043F\u0440\u0430\u0432\u0430" : "\u041D\u0430\u0437\u043D\u0430\u0447\u0438\u0442\u044C \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440\u043E\u043C")}</form>
    ${p.admin ? btn("revoke", "\u0421\u043D\u044F\u0442\u044C \u043F\u0440\u0430\u0432\u0430 \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440\u0430", "", "btn danger") : ""}`);
  const editor = $("form", modal);
  let saving = false;
  const update = async (value, rights) => {
    if (saving) return;
    saving = true;
    try {
      const fields = { mode: "admin", person: p.id, value, rights };
      if (!back2) return await setRoom("moderate", fields, r);
      await api("moderate", { room: r.id, ...fields });
      if (editor.isConnected) await back2();
    } finally {
      saving = false;
    }
  };
  if (back2) bind("backToAdmins", () => {
    if (!saving) return back2();
  });
  form((data) => update(true, items.reduce((mask, [flag]) => data["flag" + flag] ? mask | flag : mask, 0)));
  bind("revoke", () => update(false, 0));
}
function group(channel, r) {
  const kind = channel ? "channel" : "group";
  const title = r ? "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438" : channel ? "\u041D\u043E\u0432\u044B\u0439 \u043A\u0430\u043D\u0430\u043B" : "\u041D\u043E\u0432\u0430\u044F \u0433\u0440\u0443\u043F\u043F\u0430";
  sheet(
    title,
    `<form><label>\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435<input required name="title" maxlength="48" value="${h(r?.name)}" placeholder="${channel ? "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043A\u0430\u043D\u0430\u043B\u0430" : "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0433\u0440\u0443\u043F\u043F\u044B"}"></label><label>\u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435<textarea name="about" rows="3" maxlength="240" placeholder="\u041D\u0435\u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u043E">${h(r?.about)}</textarea></label><small>${channel ? "\u041F\u0438\u0441\u0430\u0442\u044C \u043C\u043E\u0433\u0443\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440\u044B. " : ""}\u0423\u0447\u0430\u0441\u0442\u043D\u0438\u043A\u0438 \u0432\u0438\u0434\u044F\u0442 \u0432\u0441\u044E \u0438\u0441\u0442\u043E\u0440\u0438\u044E. \u0414\u043B\u044F \u0432\u0445\u043E\u0434\u0430 \u043D\u0443\u0436\u043D\u0430 \u0441\u0441\u044B\u043B\u043A\u0430 \u0438\u043B\u0438 \u043A\u043E\u0434.</small>${submit(r ? "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C" : "\u0421\u043E\u0437\u0434\u0430\u0442\u044C")}</form>`
  );
  form(async (fields) => {
    if (r) {
      await api("roomProfile", { ...fields, room: r.id });
      close();
      await state.sync();
      return;
    }
    const result = await api("create", { ...fields, kind });
    close();
    await state.open(result.id);
    if (room()?.invite) share("\u041F\u0440\u0438\u0433\u043B\u0430\u0441\u0438\u0442\u044C", "join", room().invite);
  });
}
async function join(invite = "") {
  if (!invite) {
    sheet("\u041F\u0440\u0438\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u0435", `<form><label>\u041A\u043E\u0434 \u0438\u043B\u0438 \u0441\u0441\u044B\u043B\u043A\u0430<input name="invite" autocapitalize="off" required maxlength="200" placeholder="\u0412\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043F\u0440\u0438\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u0435"></label>${submit("\u041F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C")}</form>`);
    form((data) => join(data.invite.trim().split("#join=").pop()));
    return;
  }
  sheet("\u041F\u0440\u0438\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u0435", '<p id="checking">\u041F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u043C \u0441\u0441\u044B\u043B\u043A\u0443\u2026</p>');
  const marker = $("#checking");
  let r;
  try {
    r = await api("previewInvite", { invite });
  } catch (e) {
    if (!marker.isConnected) return;
    marker.textContent = "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u043F\u0440\u0438\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u0435.";
    throw e;
  }
  if (!marker.isConnected) return;
  const group2 = r.kind === "group";
  sheet(
    r.joined ? "\u0412\u044B \u0443\u0436\u0435 \u0443\u0447\u0430\u0441\u0442\u0432\u0443\u0435\u0442\u0435" : group2 ? "\u0412\u0441\u0442\u0443\u043F\u0438\u0442\u044C \u0432 \u0433\u0440\u0443\u043F\u043F\u0443?" : "\u041F\u043E\u0434\u043F\u0438\u0441\u0430\u0442\u044C\u0441\u044F \u043D\u0430 \u043A\u0430\u043D\u0430\u043B?",
    showEmpty(group2 ? "users-round" : "megaphone", r.title, "\u0423\u0447\u0430\u0441\u0442\u043D\u0438\u043A\u043E\u0432 \xB7 " + r.total) + `<form>${submit(r.joined ? "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0447\u0430\u0442" : r.approval ? "\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0437\u0430\u044F\u0432\u043A\u0443" : group2 ? "\u0412\u0441\u0442\u0443\u043F\u0438\u0442\u044C" : "\u041F\u043E\u0434\u043F\u0438\u0441\u0430\u0442\u044C\u0441\u044F")}</form>` + btn("decline", "\u041E\u0442\u043C\u0435\u043D\u0430")
  );
  bind("decline", close);
  form(async () => {
    const result = r.joined ? r : await api("join", { invite });
    close();
    if (result.requested) return toast("\u0417\u0430\u044F\u0432\u043A\u0430 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0430 \u0432\u043B\u0430\u0434\u0435\u043B\u044C\u0446\u0443");
    await state.open(result.id);
  });
}
async function saved2() {
  const { id } = await api("saved");
  close();
  await state.open(id);
}
function create() {
  sheet(
    "\u0421\u043E\u0437\u0434\u0430\u0442\u044C",
    `<div class="menu">${entry("dm", "\u041B\u0438\u0447\u043D\u044B\u0439 \u0447\u0430\u0442", "message-circle", "\u041F\u043E \u043D\u0438\u043A\u0443 \u0441\u043E\u0431\u0435\u0441\u0435\u0434\u043D\u0438\u043A\u0430")}${entry("group", "\u0413\u0440\u0443\u043F\u043F\u0430", "users-round", "\u041E\u0431\u0449\u0430\u044F \u043F\u0435\u0440\u0435\u043F\u0438\u0441\u043A\u0430 \u0438 \u0437\u0432\u043E\u043D\u043A\u0438")}${entry("channel", "\u041A\u0430\u043D\u0430\u043B", "megaphone", "\u041F\u0443\u0431\u043B\u0438\u043A\u0430\u0446\u0438\u0438 \u0434\u043B\u044F \u043F\u043E\u0434\u043F\u0438\u0441\u0447\u0438\u043A\u043E\u0432")}${entry("createStory", "\u0418\u0441\u0442\u043E\u0440\u0438\u044F", "circle-plus", "\u041D\u0430 24 \u0447\u0430\u0441\u0430 \u0434\u043B\u044F \u0432\u0437\u0430\u0438\u043C\u043D\u044B\u0445 \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u043E\u0432")}${entry("join", "\u0412\u043E\u0439\u0442\u0438 \u043F\u043E \u043F\u0440\u0438\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u044E", "link", "\u0421\u0441\u044B\u043B\u043A\u0430 \u0438\u043B\u0438 \u043A\u043E\u0434")}${entry("saved", "\u0418\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435", "bookmark", "\u0421\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F \u0434\u043B\u044F \u0441\u0435\u0431\u044F")}</div>`
  );
  bind("dm", () => person());
  bind("group", () => group(false));
  bind("channel", () => group(true));
  bind("createStory", createStory);
  bind("join", () => join());
  bind("saved", saved2);
}
function addContact(nick = "") {
  sheet(
    "\u041D\u043E\u0432\u044B\u0439 \u043A\u043E\u043D\u0442\u0430\u043A\u0442",
    `<form>${personInput}${submit("\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C", "user-plus")}</form>`
  );
  $("[name=nick]", modal).value = nick;
  form(async (fields) => {
    await api("contact", { ...fields, value: true });
    close();
    toast("\u041A\u043E\u043D\u0442\u0430\u043A\u0442 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D");
    await state.contacts();
    await state.sync();
  });
}
function contact(p) {
  sheet(
    p.name,
    `${profileCard(p)}
 ${btn("contactChat", "\u041D\u0430\u043F\u0438\u0441\u0430\u0442\u044C", "message-circle", "btn primary")}${btn("contactCall", "\u041F\u043E\u0437\u0432\u043E\u043D\u0438\u0442\u044C", "phone")}${btn("removeContact", "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0438\u0437 \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u043E\u0432", "user-minus")}`
  );
  const open = async () => {
    const { id } = await api("direct", { nick: p.nick });
    close();
    await state.open(id);
  };
  bind("contactChat", open);
  bind("contactCall", async () => {
    await open();
    await state.call(false);
  });
  bind("removeContact", async () => {
    await api("contact", { nick: p.nick, value: false });
    close();
    await state.contacts();
    await state.sync();
  });
}
async function setRoom(action, fields, r = room()) {
  await api(action, { room: r.id, ...fields });
  close();
  if (action === "leave" || action === "clear") {
    if (state.active === r.id) state.back();
    state.filter = "all";
  }
  await state.sync();
  state.list();
}
function options2(r) {
  const toggle = (key2, on, off, icon) => btn("toggle" + key2, r[key2] ? off : on, icon, "menuBtn");
  sheet(
    r.name,
    `<div class="menu">${toggle("favorite", "\u0417\u0430\u043A\u0440\u0435\u043F\u0438\u0442\u044C \u0447\u0430\u0442", "\u041E\u0442\u043A\u0440\u0435\u043F\u0438\u0442\u044C \u0447\u0430\u0442", "pin")}${btn("roomNotification", "\u0423\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F", "bell", "menuBtn")}${toggle("archived", "\u0412 \u0430\u0440\u0445\u0438\u0432", "\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u0438\u0437 \u0430\u0440\u0445\u0438\u0432\u0430", "archive")}
 ${btn("folder", r.folder ? "\u041F\u0430\u043F\u043A\u0430 \xB7 " + r.folder : "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0432 \u043F\u0430\u043F\u043A\u0443", "folder", "menuBtn")}
 ${btn("clear", "\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u044C \u0443 \u043C\u0435\u043D\u044F", "eraser", "menuBtn negative")}</div>`
  );
  for (const key2 of ["favorite", "muted", "archived"])
    bind(
      "toggle" + key2,
      () => setRoom("preferences", { key: key2, value: !r[key2] }, r)
    );
  bind("roomNotification", () => {
    const mode = r.muted ? "none" : r.notifyMode || "all";
    sheet("\u0423\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F \u0447\u0430\u0442\u0430", `<form>
      <label>\u0420\u0435\u0436\u0438\u043C<select name="mode">
        <option value="all" ${mode === "all" ? "selected" : ""}>\u0412\u0441\u0435 \u0443\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F</option>
        <option value="mentions" ${mode === "mentions" ? "selected" : ""}>\u0422\u043E\u043B\u044C\u043A\u043E \u0443\u043F\u043E\u043C\u0438\u043D\u0430\u043D\u0438\u044F \u0438 \u043E\u0442\u0432\u0435\u0442\u044B</option>
        <option value="none" ${mode === "none" ? "selected" : ""}>\u0411\u0435\u0437 \u0443\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u0439</option>
      </select></label>
      <label>\u041F\u0430\u0443\u0437\u0430<select name="pause"><option value="">\u041D\u0435\u0442</option><option value="3600000">\u041D\u0430 \u0447\u0430\u0441</option>
        <option value="morning">\u0414\u043E 08:00</option></select></label>
      ${r.notifyUntil > Date.now() ? " <small>\u041F\u0430\u0443\u0437\u0430 \u0434\u043E " + h(clock(r.notifyUntil)) + "</small>" : ""}
      ${submit("\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C")}</form>`);
    form((fields) => {
      let pause = fields.pause ? Number(fields.pause) : null;
      if (fields.pause === "morning") {
        const morning = /* @__PURE__ */ new Date();
        morning.setHours(8, 0, 0, 0);
        if (morning.getTime() <= Date.now()) morning.setDate(morning.getDate() + 1);
        pause = Math.min(864e5, Math.max(1, morning.getTime() - Date.now()));
      }
      return setRoom("notificationMode", { mode: fields.mode, pause }, r);
    });
  });
  bind("folder", () => {
    const folders = [...new Set(state.rooms.map((x) => x.folder).filter(Boolean))];
    sheet(
      "\u041F\u0430\u043F\u043A\u0430 \u0447\u0430\u0442\u0430",
      `<form><label>\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435<input name="folder" value="${h(r.folder)}" maxlength="24" placeholder="\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \u0423\u0447\u0451\u0431\u0430"></label><div class="filters">${folders.map((f) => `<button type="button" class="chip">${h(f)}</button>`).join("")}</div>${submit("\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C")}</form>${r.folder ? btn("removeFolder", "\u0423\u0431\u0440\u0430\u0442\u044C \u0438\u0437 \u043F\u0430\u043F\u043A\u0438") : ""}`
    );
    for (const b of $$(".chip", modal))
      b.onclick = () => $("[name=folder]").value = b.textContent;
    form(
      (fields) => setRoom("preferences", { key: "folder", value: fields.folder }, r)
    );
    bind(
      "removeFolder",
      () => setRoom("preferences", { key: "folder", value: "" }, r)
    );
  });
  bind(
    "clear",
    () => confirmBox(
      "\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u044C \u0443 \u0441\u0435\u0431\u044F?",
      "\u0418\u0441\u0442\u043E\u0440\u0438\u044F \u0431\u0443\u0434\u0435\u0442 \u0441\u043A\u0440\u044B\u0442\u0430 \u0442\u043E\u043B\u044C\u043A\u043E \u0434\u043B\u044F \u0432\u0430\u0441. \u0412\u0430\u0448\u0438 \u043E\u0442\u043B\u043E\u0436\u0435\u043D\u043D\u044B\u0435 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F \u0432 \u0447\u0430\u0442\u0435 \u0431\u0443\u0434\u0443\u0442 \u043E\u0442\u043C\u0435\u043D\u0435\u043D\u044B.",
      "\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u044C",
      () => setRoom("clear", {}, r)
    )
  );
}
function member(r, p) {
  if (p.id === state.me.id) return editProfile();
  const canBan = manage(r, 2) && !p.owns && (!p.admin || r.owns);
  sheet(
    p.name,
    `<p>@${h(p.nick)}</p>${btn("dm", "\u041D\u0430\u043F\u0438\u0441\u0430\u0442\u044C", "message-circle")}${btn("saveUser", "\u0412 \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u044B", "user-plus")}
 ${r.owns ? btn("setAdmin", p.admin ? "\u041F\u0440\u0430\u0432\u0430 \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440\u0430" : "\u041D\u0430\u0437\u043D\u0430\u0447\u0438\u0442\u044C \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440\u043E\u043C", "shield") : ""}
 ${r.owns && p.admin ? btn("transfer", "\u041F\u0435\u0440\u0435\u0434\u0430\u0442\u044C \u0432\u043B\u0430\u0434\u0435\u043D\u0438\u0435", "key-round") : ""}
 ${canBan ? btn("kick", "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0438\u0437 \u0447\u0430\u0442\u0430", "user-minus") + btn("ban", "\u0417\u0430\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u0442\u044C", "user-minus", "btn danger") : ""}`
  );
  bind("dm", () => person(p.nick));
  bind("saveUser", () => addContact(p.nick));
  bind("setAdmin", () => permissions(r, p));
  bind("kick", () => confirmBox("\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0438\u0437 \u0447\u0430\u0442\u0430?", p.name + " \u0441\u043C\u043E\u0436\u0435\u0442 \u0432\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u043F\u043E \u043F\u0440\u0438\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u044E.", "\u0423\u0434\u0430\u043B\u0438\u0442\u044C", () => setRoom("moderate", { mode: "kick", person: p.id }, r)));
  bind(
    "transfer",
    () => confirmBox(
      "\u041F\u0435\u0440\u0435\u0434\u0430\u0442\u044C \u0432\u043B\u0430\u0434\u0435\u043D\u0438\u0435?",
      p.name + " \u0441\u0442\u0430\u043D\u0435\u0442 \u0432\u043B\u0430\u0434\u0435\u043B\u044C\u0446\u0435\u043C. \u0412\u044B \u0441\u0442\u0430\u043D\u0435\u0442\u0435 \u043E\u0431\u044B\u0447\u043D\u044B\u043C \u0443\u0447\u0430\u0441\u0442\u043D\u0438\u043A\u043E\u043C. \u0421\u0441\u044B\u043B\u043A\u0430-\u043F\u0440\u0438\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u0435 \u0438\u0437\u043C\u0435\u043D\u0438\u0442\u0441\u044F.",
      "\u041F\u0435\u0440\u0435\u0434\u0430\u0442\u044C",
      () => setRoom("transfer", { person: p.id }, r)
    )
  );
  bind(
    "ban",
    () => confirmBox(
      "\u0418\u0441\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0443\u0447\u0430\u0441\u0442\u043D\u0438\u043A\u0430?",
      "\u041F\u043E\u0432\u0442\u043E\u0440\u043D\u044B\u0439 \u0432\u0445\u043E\u0434 \u043F\u043E \u0441\u0441\u044B\u043B\u043A\u0435 \u0441\u0442\u0430\u043D\u0435\u0442 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D.",
      "\u0418\u0441\u043A\u043B\u044E\u0447\u0438\u0442\u044C",
      () => setRoom("moderate", { mode: "ban", person: p.id }, r)
    )
  );
}
async function info() {
  const r = room();
  if (!r) return;
  const groupChat = isGroup(r);
  const sub = r.nick ? "@" + r.nick : r.kind === "closed" ? "\u0427\u0430\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D \u0442\u043E\u043B\u044C\u043A\u043E \u0434\u043B\u044F \u0447\u0442\u0435\u043D\u0438\u044F" : r.kind === "saved" ? "\u041B\u0438\u0447\u043D\u044B\u0435 \u0437\u0430\u043C\u0435\u0442\u043A\u0438" : r.kind === "channel" ? "\u041A\u0430\u043D\u0430\u043B" : "\u0413\u0440\u0443\u043F\u043F\u0430";
  sheet(
    "\u0421\u0432\u0435\u0434\u0435\u043D\u0438\u044F",
    `${r.nick ? profileCard(r) : `<div class="profileHeader">${avatar(r, "huge")}<h3>${h(r.name)}</h3><span>${h(sub)}</span><small>${h(r.about || r.bio)}</small></div>`}
 <div class="menu">
 ${r.nick && !r.blocked ? entry("contact", r.contact ? "\u0423\u0431\u0440\u0430\u0442\u044C \u0438\u0437 \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u043E\u0432" : "\u0412 \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u044B", r.contact ? "user-minus" : "user-plus") : ""}
 ${r.invite ? entry("invite", "\u041F\u0440\u0438\u0433\u043B\u0430\u0441\u0438\u0442\u044C", "link", "\u0421\u0441\u044B\u043B\u043A\u0430, \u043A\u043E\u0434 \u0438 QR") : ""}
 ${groupChat && manage(r, 1) ? entry("picture", "\u0410\u0432\u0430\u0442\u0430\u0440 \u0447\u0430\u0442\u0430", "camera", "\u0424\u043E\u0442\u043E \u0438\u043B\u0438 \u044D\u043C\u043E\u0434\u0437\u0438") : ""}
 ${groupChat && r.owns ? entry("roomAdminSettings", "\u0410\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440\u044B", "shield", "\u041D\u0430\u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u0438 \u043F\u0440\u0430\u0432\u0430") : ""}
 ${groupChat && r.owns ? entry("spam", "\u0410\u043D\u0442\u0438\u0441\u043F\u0430\u043C \xB7 " + (r.antispam ? "\u0432\u043A\u043B\u044E\u0447\u0451\u043D" : "\u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D"), "shield", "10 \u0441\u0442\u0438\u043A\u0435\u0440\u043E\u0432 \u0437\u0430 5 \u0441\u0435\u043A\u0443\u043D\u0434 \xB7 \u043C\u0443\u0442 \u043D\u0430 2 \u043C\u0438\u043D\u0443\u0442\u044B") : ""}
 ${groupChat && manage(r, 1) ? entry("editGroup", "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u0434\u0430\u043D\u043D\u044B\u0435", "pencil") : ""}
 ${entry("files", "\u041C\u0435\u0434\u0438\u0430 \u0438 \u0444\u0430\u0439\u043B\u044B", "images")}${entry("searchHere", "\u041D\u0430\u0439\u0442\u0438 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435", "search")}${entry("options", "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0447\u0430\u0442\u0430", "sliders-horizontal", "\u041F\u0430\u043F\u043A\u0430, \u0437\u0432\u0443\u043A, \u0437\u0430\u043A\u0440\u0435\u043F\u043B\u0435\u043D\u0438\u0435, \u0430\u0440\u0445\u0438\u0432")}
 ${r.invite ? entry("joinRequests", "\u0417\u0430\u044F\u0432\u043A\u0438 \u043D\u0430 \u0432\u0441\u0442\u0443\u043F\u043B\u0435\u043D\u0438\u0435", "user-plus") : ""}
 ${r.invite ? entry("renew", "\u0421\u043C\u0435\u043D\u0438\u0442\u044C \u043F\u0440\u0438\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u0435", "refresh-cw") : ""}
 ${r.nick ? entry("block", r.blocked ? "\u0420\u0430\u0437\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u0442\u044C" : "\u0417\u0430\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u0442\u044C", "ban", "", r.blocked ? "" : "negative") : ""}
 ${groupChat && !r.owns ? entry("leave", r.kind === "channel" ? "\u041E\u0442\u043F\u0438\u0441\u0430\u0442\u044C\u0441\u044F" : "\u0412\u044B\u0439\u0442\u0438 \u0438\u0437 \u0433\u0440\u0443\u043F\u043F\u044B", "log-out", "", "negative") : ""}
 </div>${groupChat ? '<div id="people" class="stack">\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0443\u0447\u0430\u0441\u0442\u043D\u0438\u043A\u043E\u0432\u2026</div>' : ""}`
  );
  bind("contact", async () => {
    await api("contact", { nick: r.nick, value: !r.contact });
    close();
    await state.sync();
    toast(r.contact ? "\u041A\u043E\u043D\u0442\u0430\u043A\u0442 \u0443\u0434\u0430\u043B\u0451\u043D" : "\u041A\u043E\u043D\u0442\u0430\u043A\u0442 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D");
  });
  bind("invite", () => share("\u041F\u0440\u0438\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u0435", "join", r.invite));
  bind("picture", () => roomPicture(r));
  bind("roomAdminSettings", () => administrators(r));
  bind("spam", () => confirmBox("\u0410\u043D\u0442\u0438\u0441\u043F\u0430\u043C", "\u041F\u043E\u0441\u043B\u0435 10 \u0441\u0442\u0438\u043A\u0435\u0440\u043E\u0432 \u0437\u0430 5 \u0441\u0435\u043A\u0443\u043D\u0434 \u0443\u0447\u0430\u0441\u0442\u043D\u0438\u043A \u043D\u0435 \u0441\u043C\u043E\u0436\u0435\u0442 \u043F\u0438\u0441\u0430\u0442\u044C 2 \u043C\u0438\u043D\u0443\u0442\u044B. \u0423\u0447\u0438\u0442\u044B\u0432\u0430\u044E\u0442\u0441\u044F \u0438 \u0444\u043E\u0442\u043E\u0441\u0442\u0438\u043A\u0435\u0440\u044B. \u041E\u0442\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435 \u0441\u043D\u0438\u043C\u0430\u0435\u0442 \u0442\u0435\u043A\u0443\u0449\u0438\u0435 \u043E\u0433\u0440\u0430\u043D\u0438\u0447\u0435\u043D\u0438\u044F.", r.antispam ? "\u041E\u0442\u043A\u043B\u044E\u0447\u0438\u0442\u044C" : "\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C", () => setRoom("antispam", { value: !r.antispam }, r), false));
  bind("editGroup", () => group(r.kind === "channel", r));
  bind("files", library);
  bind("options", () => options2(r));
  bind("searchHere", () => search(true));
  bind("joinRequests", () => joinRequests(r));
  bind("renew", () => {
    sheet("\u041D\u043E\u0432\u0430\u044F \u0441\u0441\u044B\u043B\u043A\u0430", `<form>
      <label class="check"><input name="day" type="checkbox" checked>\u0414\u0435\u0439\u0441\u0442\u0432\u0443\u0435\u0442 \u0441\u0443\u0442\u043A\u0438</label>
      <label class="check"><input name="approval" type="checkbox" checked>\u0412\u0445\u043E\u0434 \u043F\u043E\u0441\u043B\u0435 \u043E\u0434\u043E\u0431\u0440\u0435\u043D\u0438\u044F</label>
      <small>\u0421\u0442\u0430\u0440\u0430\u044F \u0441\u0441\u044B\u043B\u043A\u0430 \u043F\u0435\u0440\u0435\u0441\u0442\u0430\u043D\u0435\u0442 \u0434\u0435\u0439\u0441\u0442\u0432\u043E\u0432\u0430\u0442\u044C.</small>${submit("\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u0441\u0441\u044B\u043B\u043A\u0443")}</form>`);
    form(async (fields) => {
      await setRoom("renew", { day: Boolean(fields.day), approval: Boolean(fields.approval) }, r);
      const updated = state.rooms.find((item) => item.id === r.id);
      if (updated?.invite) share("\u041D\u043E\u0432\u043E\u0435 \u043F\u0440\u0438\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u0435", "join", updated.invite);
    });
  });
  bind(
    "block",
    () => r.blocked ? setRoom("block", { value: false }, r) : confirmBox(
      "\u0417\u0430\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u0442\u044C?",
      "\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C \u043D\u0435 \u0441\u043C\u043E\u0436\u0435\u0442 \u043F\u0438\u0441\u0430\u0442\u044C \u0438 \u0437\u0432\u043E\u043D\u0438\u0442\u044C \u0432\u0430\u043C \u0432 \u043B\u0438\u0447\u043D\u043E\u043C \u0447\u0430\u0442\u0435.",
      "\u0417\u0430\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u0442\u044C",
      () => setRoom("block", { value: true }, r)
    )
  );
  bind(
    "leave",
    () => confirmBox(
      "\u041F\u043E\u043A\u0438\u043D\u0443\u0442\u044C \u0447\u0430\u0442?",
      "\u0427\u0442\u043E\u0431\u044B \u0432\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F, \u043F\u043E\u043D\u0430\u0434\u043E\u0431\u0438\u0442\u0441\u044F \u043D\u043E\u0432\u043E\u0435 \u0438\u043B\u0438 \u0434\u0435\u0439\u0441\u0442\u0432\u0443\u044E\u0449\u0435\u0435 \u043F\u0440\u0438\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u0435.",
      "\u0412\u044B\u0439\u0442\u0438",
      () => setRoom("leave", {}, r)
    )
  );
  if (groupChat) {
    const el = $("#people");
    const { people, bans } = await api("members", { room: r.id });
    if (!el.isConnected) return;
    el.innerHTML = `<h3>${r.kind === "channel" && !manage(r, 2) ? "\u0410\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440\u044B \u0438 \u0432\u044B" : "\u0423\u0447\u0430\u0441\u0442\u043D\u0438\u043A\u0438 \xB7 " + r.count}</h3>${people.map((p) => `<button class="person" id="user${p.id}">${avatar(p, "compact")}${column(p.name, "@" + p.nick)}<small>${role(p)}</small></button>`).join("")}${bans.length ? "<h3>\u0418\u0441\u043A\u043B\u044E\u0447\u0435\u043D\u044B</h3>" : ""}${bans.map((p) => `<div class="row">${column(p.name, "@" + p.nick)}${btn("allow" + p.id, "\u0420\u0430\u0437\u0440\u0435\u0448\u0438\u0442\u044C \u0432\u0445\u043E\u0434")}</div>`).join("")}`;
    for (const p of people) bind("user" + p.id, () => member(r, p));
    for (const p of bans)
      bind(
        "allow" + p.id,
        () => setRoom("moderate", { mode: "unban", person: p.id }, r)
      );
  }
}
function search(here = false, q = "") {
  const rid = here ? state.active : null;
  sheet(
    here ? "\u041F\u043E\u0438\u0441\u043A \u0432 \u0447\u0430\u0442\u0435" : "\u041F\u043E\u0438\u0441\u043A \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0439",
    `<form class="row"><input type="search" name="q" required maxlength="90" value="${h(q)}" placeholder="\u0422\u0435\u043A\u0441\u0442 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F">${submit("\u041D\u0430\u0439\u0442\u0438")}</form><div id="results"></div>${btn("nextResults", "\u0415\u0449\u0451")}`
  );
  const results = $("#results");
  $("#nextResults").hidden = true;
  let last, text;
  const find = async (needle, more2 = false) => {
    if (!needle.trim()) return;
    if (!more2) {
      text = needle;
      last = void 0;
      results.innerHTML = "";
    }
    const { items } = await api("search", { room: rid, q: text, before: last });
    if (!results.isConnected || text !== needle) return;
    last = items.at(-1)?.id;
    $("#nextResults").hidden = items.length < 40;
    results.insertAdjacentHTML(
      "beforeend",
      items.map(
        (m) => `<button class="entry" id="go${m.id}">${column(m.name + " \xB7 " + day(m.created) + " " + clock(m.created), m.body)}${I("arrow-up-right", 17)}</button>`
      ).join("")
    );
    if (!results.children.length)
      results.innerHTML = showEmpty("search", "\u041D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E");
    for (const m of items)
      bind("go" + m.id, async () => {
        close();
        if (rid !== m.room) await state.open(m.room);
        await state.jump(m.id);
      });
  };
  form((fields) => find(fields.q));
  bind("nextResults", () => find(text, true));
  $("[name=q]").focus();
  if (q) return find(q);
}
function profileCard(p) {
  const tint = /^#[0-9a-f]{6}$/i.test(p.tint) ? p.tint : "#f96235";
  const theme = p.rewardGalaxy ? "galaxyReward" : h(p.motif || "wave");
  return `<div class="identity richProfile" style="--paint:${tint}">
    <div class="cover ${theme}"></div>${avatar(p, "huge")}
    <h3>${h(p.name)}</h3>
    <small class="profileNick ${p.rewardGreen ? "greenNick" : p.referrals >= 10 ? "goldNick" : ""}">@${h(p.nick)}${p.referrals >= 10 ? " \u2726" : ""}${nameMarks(p)}</small>
    ${p.presence ? `<small>${h(statusLine(p))}</small>` : ""}
    <div class="profileMarks">
      ${p.referrals ? inviteBadge(p.referrals) : ""}
      ${p.avatar && p.bio?.trim() ? '<span class="inviteBadge">\u2713 \u041F\u0440\u043E\u0444\u0438\u043B\u044C \u0437\u0430\u043F\u043E\u043B\u043D\u0435\u043D</span>' : ""}
    </div>
    ${p.mood ? `<span class="mood">${h(p.mood)}</span>` : ""}
    ${p.bio ? `<p>${h(p.bio)}</p>` : ""}
  </div>`;
}
function customization(u) {
  return `<label>\u0421\u0442\u0430\u0442\u0443\u0441<input name="mood" maxlength="48" placeholder="\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \u{1F3A7} \u0421\u043B\u0443\u0448\u0430\u044E \u043C\u0443\u0437\u044B\u043A\u0443" value="${h(u.mood)}"></label>
 <div class="moods">${["\u{1F3A7}", "\u{1F319}", "\u{1F4BB}", "\u2615", "\u{1F3AE}", "\u26A1", "\u2728", "\u{1F30A}"].map((e) => `<button type="button" data-mood="${e}">${e}</button>`).join("")}</div>
 <label>\u0426\u0432\u0435\u0442 \u043F\u0440\u043E\u0444\u0438\u043B\u044F</label><div class="paints">${["#f96235", "#f4ac20", "#1faa80", "#149add", "#6454da", "#ce4887", "#353543", "#087f8c", "#ce334d", "#a17021", "#3667c2"].map((t) => `<button type="button" aria-label="\u0426\u0432\u0435\u0442 ${t}" data-color="${t}" style="background:${t}"></button>`).join("")}<input type="color" name="tint" aria-label="\u0421\u0432\u043E\u0439 \u0446\u0432\u0435\u0442" value="${h(u.tint || "#f96235")}"></div>
 <div class="row"><label>\u041E\u0431\u043B\u043E\u0436\u043A\u0430<select name="motif">${Object.entries({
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
  const u = state.me;
  sheet(
    "\u041C\u043E\u0439 \u043F\u0440\u043E\u0444\u0438\u043B\u044C",
    `<div id="previewProfile">${profileCard(u)}</div><div class="profileHeader"><div class="row">${btn("uploadAvatar", "\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0444\u043E\u0442\u043E", "image")}${circle("clearAvatar", "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0444\u043E\u0442\u043E", "trash-2")}</div></div>
 ${entry("profileWheel", "\u041A\u043E\u043B\u0435\u0441\u043E \u0444\u043E\u0440\u0442\u0443\u043D\u044B", "sparkles", "\u041A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044F \u0437\u043D\u0430\u0447\u043A\u043E\u0432 \u0438 \u044D\u0444\u0444\u0435\u043A\u0442\u043E\u0432")}
 <form id="personal">${customization(u)}<label>\u0418\u043C\u044F<input name="name" required maxlength="36" value="${h(u.name)}"></label><label>\u041D\u0438\u043A<input name="nick" required maxlength="24" autocapitalize="off" value="${h(u.nick)}"></label>
 <label>\u041E \u0441\u0435\u0431\u0435<textarea name="bio" rows="3" maxlength="160">${h(u.bio)}</textarea></label>
 <small>\u041D\u0438\u043A \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0435\u0442\u0441\u044F \u0434\u043B\u044F \u0432\u0445\u043E\u0434\u0430. \u0415\u0441\u043B\u0438 \u0438\u0437\u043C\u0435\u043D\u0438\u0442\u0435 \u0435\u0433\u043E, \u0441\u0442\u0430\u0440\u0430\u044F \u0441\u0441\u044B\u043B\u043A\u0430 \u043D\u0430 \u043F\u0440\u043E\u0444\u0438\u043B\u044C \u043F\u0435\u0440\u0435\u0441\u0442\u0430\u043D\u0435\u0442 \u0440\u0430\u0431\u043E\u0442\u0430\u0442\u044C.</small>
 ${submit("\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C")}</form>${btn("shareProfile", "\u0421\u0441\u044B\u043B\u043A\u0430 \u0438 QR-\u043A\u043E\u0434", "qr-code")}`
  );
  bind("shareProfile", () => share("\u041C\u043E\u0439 \u043F\u0440\u043E\u0444\u0438\u043B\u044C", "u", u.nick));
  bind("profileWheel", () => rewardWheel(editProfile));
  const personal = $("#personal");
  $("#clearAvatar").hidden = !u.avatar;
  const refresh = () => {
    const fields = Object.fromEntries(new FormData(personal));
    $("#previewProfile").innerHTML = profileCard({ ...state.me, ...fields });
    for (const b of $$("[data-color]", personal))
      b.classList.toggle("picked", fields.tint === b.dataset.color);
  };
  personal.oninput = refresh;
  for (const b of $$("[data-color]", personal))
    b.onclick = () => {
      personal.elements.tint.value = b.dataset.color;
      refresh();
    };
  for (const b of $$("[data-mood]", personal))
    b.onclick = () => {
      const el = personal.elements.mood;
      el.value = b.dataset.mood + " " + el.value.replace(/^\S+ /u, (x) => x.codePointAt(0) > 8e3 ? "" : x).slice(0, 44);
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
function appearance() {
  const select = (name, options3) => `<div class="segment">${options3.map(([value, title]) => btn(name + value, title, "", "tab " + (prefs(name, options3[0][0]) === value ? "selected" : ""))).join("")}</div>`;
  const choices = {
    theme: [
      ["auto", "\u0421\u0438\u0441\u0442\u0435\u043C\u043D\u0430\u044F"],
      ["light", "\u0421\u0432\u0435\u0442\u043B\u0430\u044F"],
      ["dark", "\u0422\u0451\u043C\u043D\u0430\u044F"]
    ],
    accent: [
      ["orange", "\u041A\u043E\u0440\u0430\u043B\u043B"],
      ["blue", "\u0418\u043D\u0434\u0438\u0433\u043E"],
      ["mint", "\u041C\u044F\u0442\u0430"],
      ["sky", "\u041D\u0435\u0431\u043E"],
      ["rose", "\u0420\u043E\u0437\u0430"],
      ["violet", "\u0421\u0438\u0440\u0435\u043D\u044C"],
      ["gold", "\u042F\u043D\u0442\u0430\u0440\u044C"],
      ["slate", "\u0413\u0440\u0430\u0444\u0438\u0442"]
    ],
    wall: [
      ["pattern", "\u0420\u0438\u0441\u0443\u043D\u043A\u0438"],
      ["plain", "\u0427\u0438\u0441\u0442\u044B\u0439"],
      ["dots", "\u0422\u043E\u0447\u043A\u0438"]
    ],
    outline: [["off", "\u041D\u0435\u0442"], ["soft", "\u0422\u043E\u043D\u043A\u0430\u044F"], ["accent", "\u0426\u0432\u0435\u0442\u043D\u0430\u044F"]],
    bubbles: [["round", "\u041A\u0440\u0443\u0433\u043B\u044B\u0435"], ["classic", "\u041A\u043B\u0430\u0441\u0441\u0438\u043A\u0430"], ["square", "\u0421 \u0443\u0433\u043B\u0430\u043C\u0438"]],
    density: [["normal", "\u041E\u0431\u044B\u0447\u043D\u043E"], ["compact", "\u041A\u043E\u043C\u043F\u0430\u043A\u0442\u043D\u043E"]],
    mobileEnter: [["line", "\u041D\u043E\u0432\u0430\u044F \u0441\u0442\u0440\u043E\u043A\u0430"], ["send", "\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C"]],
    font: [
      [18, "\u041A\u0440\u0443\u043F\u043D\u044B\u0439"],
      [16, "\u041E\u0431\u044B\u0447\u043D\u044B\u0439"],
      [20, "\u0411\u043E\u043B\u044C\u0448\u043E\u0439"]
    ]
  };
  const headings = ["\u0422\u0435\u043C\u0430", "\u0426\u0432\u0435\u0442", "\u0424\u043E\u043D \u0447\u0430\u0442\u0430", "\u041E\u0431\u0432\u043E\u0434\u043A\u0430 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0439", "\u0424\u043E\u0440\u043C\u0430 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0439", "\u041F\u043B\u043E\u0442\u043D\u043E\u0441\u0442\u044C \u0447\u0430\u0442\u0430", "Enter \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0435", "\u0420\u0430\u0437\u043C\u0435\u0440 \u0442\u0435\u043A\u0441\u0442\u0430"];
  sheet(
    "\u041E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u0435",
    '<div class="appearancePreview" aria-label="\u041F\u0440\u0435\u0434\u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 \u043F\u0435\u0440\u0435\u043F\u0438\u0441\u043A\u0438"><span>\u041F\u0440\u0438\u0432\u0435\u0442!</span><span>\u041A\u0430\u043A \u0442\u0435\u0431\u0435 \u043D\u043E\u0432\u044B\u0439 \u0432\u0438\u0434?</span></div>' + Object.entries(choices).map(([name, opts], i) => `<section class="appearanceGroup appearance-${name}"><b>${headings[i]}</b>${select(name, opts)}${name === "wall" ? `<div class="wallTools">${btn("uploadWall", "\u0421\u0432\u043E\u0451 \u0444\u043E\u0442\u043E", "images")}${prefs("background." + state.me.id) ? btn("removeWall", "\u0423\u0434\u0430\u043B\u0438\u0442\u044C", "trash-2") : ""}</div>${document.documentElement.dataset.wall === "photo" ? `<div class="wallPreview"></div><label>\u042F\u0440\u043A\u043E\u0441\u0442\u044C \u0441\u0432\u043E\u0438\u0445 \u043E\u0431\u043E\u0435\u0432<input id="wallOpacity" type="range" min="15" max="100" step="5" value="${h(prefs("wallOpacity", 85))}"></label>` : ""}
      ` : ""}</section>`).join("") + `<div class="wallTools"><label>\u0421\u0432\u043E\u0439 \u0446\u0432\u0435\u0442 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0439
      <input id="mineColor" type="color" value="${h(prefs("mineColor", "#b05029"))}"></label>
      ${btn("resetMine", "\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u0446\u0432\u0435\u0442")}</div>`
  );
  const opacity = $("#wallOpacity");
  if (opacity) opacity.oninput = (e) => {
    setPref("wallOpacity", +e.target.value);
    applyTheme();
  };
  $("#mineColor").oninput = (e) => {
    setPref("mineColor", e.target.value);
    applyTheme();
  };
  bind("resetMine", () => {
    setPref("mineColor", null);
    applyTheme();
    appearance();
  });
  bind("uploadWall", async () => {
    const file = await choose("image/*");
    if (!file) return;
    const blob = await photoFile(file);
    const data = await new Promise((ok, fail) => {
      const reader = new FileReader();
      reader.onload = () => ok(reader.result);
      reader.onerror = fail;
      reader.readAsDataURL(blob);
    });
    const key2 = "background." + state.me.id;
    setPref(key2, data);
    if (prefs(key2) !== data) throw problem("\u041D\u0435\u0434\u043E\u0441\u0442\u0430\u0442\u043E\u0447\u043D\u043E \u043C\u0435\u0441\u0442\u0430. \u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0444\u043E\u0442\u043E \u043F\u043E\u043C\u0435\u043D\u044C\u0448\u0435");
    setPref("wall", "photo");
    applyTheme();
    appearance();
    toast("\u041E\u0431\u043E\u0438 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u044B \u043D\u0430 \u044D\u0442\u043E\u043C \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435");
  });
  bind("removeWall", () => {
    setPref("background." + state.me.id, null);
    setPref("wall", "pattern");
    applyTheme();
    appearance();
  });
  for (const [name, opts] of Object.entries(choices))
    for (const [v] of opts)
      bind(name + v, () => {
        setPref(name, v);
        if (name === "wall") {
          applyTheme();
          appearance();
          return;
        }
        applyTheme();
        for (const [k] of opts)
          $("#" + name + k).classList.toggle("selected", k === v);
      });
}
async function privacy() {
  const u = state.me;
  const { blocked } = await api("contacts");
  sheet(
    "\u041F\u0440\u0438\u0432\u0430\u0442\u043D\u043E\u0441\u0442\u044C",
    `<form>
 <label>\u041A\u0442\u043E \u043C\u043E\u0436\u0435\u0442 \u0437\u0432\u043E\u043D\u0438\u0442\u044C<select name="calls">${["\u041D\u0438\u043A\u0442\u043E", "\u041A\u043E\u043D\u0442\u0430\u043A\u0442\u044B \u0438 \u0442\u0435, \u043A\u043E\u043C\u0443 \u044F \u043F\u0438\u0441\u0430\u043B", "\u0412\u0441\u0435"].map((x, i) => `<option value="${i}" ${u.calls === i ? "selected" : ""}>${x}</option>`).join("")}</select></label>
 <label class="check"><input name="visible" type="checkbox" ${u.visible ? "checked" : ""}>\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u0441\u0442\u0430\u0442\u0443\u0441 \u0438 \u0432\u0440\u0435\u043C\u044F \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0433\u043E \u0432\u0445\u043E\u0434\u0430</label>
 <label class="check"><input name="requests" type="checkbox" ${u.requests ? "checked" : ""}>\u0420\u0430\u0437\u0440\u0435\u0448\u0438\u0442\u044C \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F \u043E\u0442 \u043D\u0435\u0437\u043D\u0430\u043A\u043E\u043C\u044B\u0445</label>
 <small>HTTPS \u0437\u0430\u0449\u0438\u0449\u0430\u0435\u0442 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435 \u0441 \u0441\u0435\u0440\u0432\u0435\u0440\u043E\u043C. \u0421\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F \u0445\u0440\u0430\u043D\u044F\u0442\u0441\u044F \u043D\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0435. \u041F\u0440\u0438 \u043F\u0440\u044F\u043C\u043E\u043C \u0437\u0432\u043E\u043D\u043A\u0435 \u0443\u0447\u0430\u0441\u0442\u043D\u0438\u043A\u0438 \u043C\u043E\u0433\u0443\u0442 \u0443\u0437\u043D\u0430\u0442\u044C IP-\u0430\u0434\u0440\u0435\u0441 \u0434\u0440\u0443\u0433 \u0434\u0440\u0443\u0433\u0430.</small>
 ${submit("\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C")}</form>
 <h3>\u0427\u0451\u0440\u043D\u044B\u0439 \u0441\u043F\u0438\u0441\u043E\u043A</h3>${blocked.length ? blocked.map((p) => `<div class="row">${column(p.name, "@" + p.nick)}${btn("unblock" + p.id, "\u0420\u0430\u0437\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u0442\u044C")}</div>`).join("") : "<small>\u041D\u0435\u0442 \u0437\u0430\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u0445 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0435\u0439</small>"}`
  );
  for (const p of blocked)
    bind("unblock" + p.id, async () => {
      await api("unblock", { person: p.id });
      await state.sync();
      await privacy();
    });
  form(async (fields) => {
    await api("privacy", {
      visible: !!fields.visible,
      requests: !!fields.requests,
      calls: +fields.calls
    });
    close();
    await state.sync();
  });
}
function securityAction(action, totp) {
  const label = {
    backup: "\u0420\u0435\u0437\u0435\u0440\u0432\u043D\u044B\u0439 \u043A\u043B\u044E\u0447",
    setup2fa: "\u0414\u0432\u0443\u0445\u044D\u0442\u0430\u043F\u043D\u0430\u044F \u0437\u0430\u0449\u0438\u0442\u0430",
    disable2fa: "\u041E\u0442\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0430\u0449\u0438\u0442\u0443",
    password: "\u0421\u043C\u0435\u043D\u0438\u0442\u044C \u043F\u0430\u0440\u043E\u043B\u044C"
  }[action];
  const help = {
    backup: "\u041D\u043E\u0432\u044B\u0439 \u043A\u043B\u044E\u0447 \u0437\u0430\u043C\u0435\u043D\u0438\u0442 \u043F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0439. \u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u0435 \u0435\u0433\u043E \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E, \u0447\u0442\u043E\u0431\u044B \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u0434\u043E\u0441\u0442\u0443\u043F, \u0435\u0441\u043B\u0438 \u0437\u0430\u0431\u0443\u0434\u0435\u0442\u0435 \u043F\u0430\u0440\u043E\u043B\u044C.",
    setup2fa: "\u041F\u0440\u0438 \u0432\u0445\u043E\u0434\u0435 \u043F\u043E\u043D\u0430\u0434\u043E\u0431\u0438\u0442\u0441\u044F \u043A\u043E\u0434 \u0438\u0437 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u044F \u0434\u043B\u044F \u0430\u0443\u0442\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0446\u0438\u0438. \u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u0435 \u0440\u0435\u0437\u0435\u0440\u0432\u043D\u044B\u0439 \u043A\u043B\u044E\u0447.",
    disable2fa: "\u0414\u043B\u044F \u0432\u0445\u043E\u0434\u0430 \u043E\u0441\u0442\u0430\u043D\u0435\u0442\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u0430\u0440\u043E\u043B\u044C.",
    password: "\u041D\u0430 \u043E\u0441\u0442\u0430\u043B\u044C\u043D\u044B\u0445 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430\u0445 \u0432\u044B \u0432\u044B\u0439\u0434\u0435\u0442\u0435 \u0438\u0437 \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u0430."
  }[action];
  sheet(
    label,
    `<p>${help}</p><form>${passField("\u0422\u0435\u043A\u0443\u0449\u0438\u0439 \u043F\u0430\u0440\u043E\u043B\u044C")}${action === "password" ? passField("\u041D\u043E\u0432\u044B\u0439 \u043F\u0430\u0440\u043E\u043B\u044C", "newPassword", false) : ""}${totp ? otpField : ""}${submit("\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C")}</form>`
  );
  form(async (fields) => {
    const out = await api(action, fields);
    if (out.key) {
      sheet(
        "\u041A\u043B\u044E\u0447 \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F",
        `<p>\u041E\u043D \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043E\u0434\u0438\u043D \u0440\u0430\u0437. \u041D\u0435 \u043F\u0435\u0440\u0435\u0434\u0430\u0432\u0430\u0439\u0442\u0435 \u043A\u043B\u044E\u0447 \u0434\u0440\u0443\u0433\u0438\u043C \u043B\u044E\u0434\u044F\u043C.</p><code class="key">${h(out.key)}</code>${btn("copyRecovery", "\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C", "copy")}`
      );
      bind("copyRecovery", () => copy(out.key));
      return;
    }
    if (out.secret) {
      const url = "otpauth://totp/ssait:" + encodeURIComponent(state.me.nick) + "?secret=" + out.secret + "&issuer=ssait&digits=6&period=30";
      sheet(
        "\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435 \u0437\u0430\u0449\u0438\u0442\u044B",
        `<small>\u041E\u0442\u0441\u043A\u0430\u043D\u0438\u0440\u0443\u0439\u0442\u0435 \u043A\u043E\u0434 \u0432 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0438-\u0430\u0443\u0442\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440\u0435 \u0438\u043B\u0438 \u0432\u0432\u0435\u0434\u0438\u0442\u0435 \u043A\u043B\u044E\u0447 \u0432\u0440\u0443\u0447\u043D\u0443\u044E. \u041D\u0435 \u043F\u0435\u0440\u0435\u0441\u044B\u043B\u0430\u0439\u0442\u0435 QR-\u043A\u043E\u0434.</small>${qr(url)}<code class="key">${h(out.secret)}</code><form>${otpField}${submit("\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u044C")}</form>`
      );
      form(async (data) => {
        await api("enable2fa", data);
        close();
        toast("\u0414\u0432\u0443\u0445\u044D\u0442\u0430\u043F\u043D\u0430\u044F \u0437\u0430\u0449\u0438\u0442\u0430 \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u0430");
      });
      return;
    }
    close();
    toast("\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u044B");
  });
}
async function security() {
  const { devices, password, totp, recovery } = await api("devices");
  sheet(
    "\u0411\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u044C",
    `${password ? `<div class="menu">${entry("change", "\u0421\u043C\u0435\u043D\u0438\u0442\u044C \u043F\u0430\u0440\u043E\u043B\u044C", "lock-keyhole")}${entry("backup", "\u0420\u0435\u0437\u0435\u0440\u0432\u043D\u044B\u0439 \u043A\u043B\u044E\u0447", "key-round", recovery ? "\u0421\u043E\u0437\u0434\u0430\u043D \xB7 \u041C\u043E\u0436\u043D\u043E \u0437\u0430\u043C\u0435\u043D\u0438\u0442\u044C" : "\u0414\u043B\u044F \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F \u0434\u043E\u0441\u0442\u0443\u043F\u0430")}${entry("otp", "\u0414\u0432\u0443\u0445\u044D\u0442\u0430\u043F\u043D\u0430\u044F \u0437\u0430\u0449\u0438\u0442\u0430", "shield-check", totp ? "\u0412\u043A\u043B\u044E\u0447\u0435\u043D\u0430" : "\u0412\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u0430")}</div>` : ""}
 <h3>\u0423\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430</h3>${devices.map((p) => `<div class="row">${I("monitor-smartphone")}${column(p.device || "\u0411\u0440\u0430\u0443\u0437\u0435\u0440", (p.current ? "\u0422\u0435\u043A\u0443\u0449\u0438\u0439 \u0441\u0435\u0430\u043D\u0441 \xB7 " : "") + day(p.created || p.expires - 2592e6))}${p.current ? "" : circle("out" + p.id, "\u0417\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u044C \u0441\u0435\u0430\u043D\u0441", "x")}</div>`).join("")}
 ${devices.length > 1 ? btn("revokeAll", "\u0412\u044B\u0439\u0442\u0438 \u043D\u0430 \u0434\u0440\u0443\u0433\u0438\u0445 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430\u0445", "log-out") : ""}`
  );
  if (password) {
    $(".sheetBody", modal).insertAdjacentHTML(
      "beforeend",
      btn(
        "removeAccount",
        "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u043C\u043E\u0439 \u0430\u043A\u043A\u0430\u0443\u043D\u0442",
        "trash-2",
        "menuBtn negative"
      )
    );
    bind("removeAccount", () => {
      sheet(
        "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0430\u043A\u043A\u0430\u0443\u043D\u0442?",
        `<p>\u041F\u0440\u043E\u0444\u0438\u043B\u044C, \u0432\u0430\u0448\u0438 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F, \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u044B, \u0438\u0441\u0442\u043E\u0440\u0438\u0438 \u0438 \u043B\u0438\u0447\u043D\u044B\u0435 \u0437\u0430\u043C\u0435\u0442\u043A\u0438 \u0431\u0443\u0434\u0443\u0442 \u0443\u0434\u0430\u043B\u0435\u043D\u044B \u0431\u0435\u0437 \u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E\u0441\u0442\u0438 \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F. \u041F\u0435\u0440\u0435\u0441\u043B\u0430\u043D\u043D\u044B\u0435 \u043A\u043E\u043F\u0438\u0438 \u043C\u043E\u0433\u0443\u0442 \u043E\u0441\u0442\u0430\u0442\u044C\u0441\u044F \u0443 \u043F\u043E\u043B\u0443\u0447\u0430\u0442\u0435\u043B\u0435\u0439.</p>
    <p class="muted">\u041F\u0435\u0440\u0435\u0434 \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u0435\u043C \u043F\u0435\u0440\u0435\u0434\u0430\u0439\u0442\u0435 \u0432\u043B\u0430\u0434\u0435\u043D\u0438\u0435 \u0433\u0440\u0443\u043F\u043F\u0430\u043C\u0438 \u0438 \u043A\u0430\u043D\u0430\u043B\u0430\u043C\u0438 \u0441 \u0443\u0447\u0430\u0441\u0442\u043D\u0438\u043A\u0430\u043C\u0438 \u0434\u0440\u0443\u0433\u043E\u043C\u0443 \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440\u0443.</p>
    <form><label>\u0412\u0432\u0435\u0434\u0438\u0442\u0435 @${h(state.me.nick)} \u0434\u043B\u044F \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u044F<input name="confirm" required autocomplete="off" autocapitalize="off"></label>
    ${passField("\u041F\u0430\u0440\u043E\u043B\u044C")}${totp ? otpField : ""}<button type="submit" class="btn danger">\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u043D\u0430\u0432\u0441\u0435\u0433\u0434\u0430</button></form>`
      );
      form(async (fields) => {
        await api("removeAccount", fields);
        state.phone.end();
        setPref("push", null);
        signout();
      });
    });
  }
  bind("change", () => securityAction("password", totp));
  bind("backup", () => securityAction("backup", totp));
  bind("otp", () => securityAction(totp ? "disable2fa" : "setup2fa", totp));
  bind(
    "revokeAll",
    () => confirmBox(
      "\u0412\u044B\u0439\u0442\u0438 \u043D\u0430 \u0434\u0440\u0443\u0433\u0438\u0445 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430\u0445?",
      "\u042D\u0442\u043E\u0442 \u0441\u0435\u0430\u043D\u0441 \u043E\u0441\u0442\u0430\u043D\u0435\u0442\u0441\u044F \u0430\u043A\u0442\u0438\u0432\u043D\u044B\u043C.",
      "\u0417\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u044C",
      async () => {
        await api("revoke", { all: true });
        toast("\u0414\u0440\u0443\u0433\u0438\u0435 \u0441\u0435\u0430\u043D\u0441\u044B \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u044B");
      }
    )
  );
  for (const p of devices)
    bind("out" + p.id, async () => {
      await api("revoke", { device: p.id });
      await security();
    });
}
async function notificationSettings() {
  const supported = pushSupported();
  sheet("\u0423\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F", `
    <label class="check"><input type="checkbox" id="sound" ${prefs("sound", true) ? "checked" : ""}>\u0417\u0432\u0443\u043A\u0438 \u0432 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0438</label>
    <small>\u0412 push \u0443\u043A\u0430\u0437\u0430\u043D\u043E \u0441\u043E\u0431\u044B\u0442\u0438\u0435. \u0418\u043C\u0435\u043D\u0430 \u0438 \u0442\u0435\u043A\u0441\u0442 \u043F\u0435\u0440\u0435\u043F\u0438\u0441\u043A\u0438 \u0441\u043A\u0440\u044B\u0442\u044B.</small>
    <p id="pushStatusText" role="status">\u041F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u043C \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438\u2026</p>
    <div id="pushActions" class="stack"></div>`);
  $("#sound").onchange = (e) => setPref("sound", e.target.checked);
  const status = $("#pushStatusText");
  const actions = $("#pushActions");
  if (needsInstallation()) {
    status.textContent = "\u041D\u0430 iPhone \u0438 iPad \u0441\u043D\u0430\u0447\u0430\u043B\u0430 \u0434\u043E\u0431\u0430\u0432\u044C\u0442\u0435 ssait \u043D\u0430 \u044D\u043A\u0440\u0430\u043D \xAB\u0414\u043E\u043C\u043E\u0439\xBB \u0438 \u043E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0441 \u0438\u043A\u043E\u043D\u043A\u0438.";
    actions.innerHTML = btn("pushInstall", "\u041A\u0430\u043A \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C", "download");
    bind("pushInstall", install);
    return;
  }
  if (!supported || !state.vapid || Notification.permission === "denied") {
    status.textContent = !supported ? "\u042D\u0442\u043E\u0442 \u0431\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442 push-\u0443\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F." : !state.vapid ? "\u0421\u0435\u0440\u0432\u0435\u0440 \u0443\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u0439 \u0441\u0435\u0439\u0447\u0430\u0441 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D." : "\u0423\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F \u0437\u0430\u043F\u0440\u0435\u0449\u0435\u043D\u044B. \u0420\u0430\u0437\u0440\u0435\u0448\u0438\u0442\u0435 \u0438\u0445 \u0432 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430\u0445 \u0443\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u0439 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430 \u0438\u043B\u0438 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u044F.";
    return;
  }
  let existing;
  let enabled = false;
  let statusError;
  if (Notification.permission === "granted") {
    try {
      const setup = await inspectPush();
      existing = setup.existing;
      if (setup.keyMatches)
        enabled = (await api("pushStatus", { endpoint: existing.endpoint })).enabled;
    } catch (e) {
      statusError = e.show || e.status ? e.message : "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u043F\u043E\u0434\u043F\u0438\u0441\u043A\u0443. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0443\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F \u0441\u043D\u043E\u0432\u0430.";
    }
  }
  if (!status.isConnected) return;
  const fallback = fallbackEnabled();
  status.textContent = statusError || (enabled ? "Push \u0432\u043A\u043B\u044E\u0447\u0451\u043D \u043D\u0430 \u044D\u0442\u043E\u043C \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435." : fallback ? "\u0423\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F \u0440\u0430\u0431\u043E\u0442\u0430\u044E\u0442, \u043F\u043E\u043A\u0430 \u043C\u0435\u0441\u0441\u0435\u043D\u0434\u0436\u0435\u0440 \u043E\u0442\u043A\u0440\u044B\u0442." : "Push \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D \u043D\u0430 \u044D\u0442\u043E\u043C \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435.");
  actions.innerHTML = btn("push", enabled || fallback ? "\u041E\u0442\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0443\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F" : "\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0443\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F", enabled || fallback ? "bell-off" : "bell", "btn primary") + (enabled ? btn("pushTest", "\u0422\u0435\u0441\u0442\u043E\u0432\u043E\u0435 \u0443\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u0435", "send") : "") + (existing || statusError || fallback ? btn("repairPush", "\u041F\u0435\u0440\u0435\u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0443\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F", "refresh-cw") : "") + (Notification.permission === "granted" ? btn("localPushTest", "\u041F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u043F\u043E\u043A\u0430\u0437 \u043D\u0430 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435", "bell") : "");
  const reconnect = async (renew) => {
    try {
      await enablePush({ renew });
      if (status.isConnected) await notificationSettings();
    } catch (e) {
      if (!status.isConnected) return;
      if (fallbackEnabled() && !fallback) {
        await notificationSettings();
        const updatedStatus = $("#pushStatusText");
        if (updatedStatus) updatedStatus.textContent = e.message;
      } else {
        status.textContent = e.message;
      }
    }
  };
  bind("push", async () => {
    if (enabled || fallback) {
      await disablePush(existing);
      if (status.isConnected) await notificationSettings();
    } else await reconnect(false);
  });
  bind("repairPush", () => reconnect(true));
  bind("localPushTest", async () => {
    try {
      await showLocalNotification();
      if (status.isConnected) status.textContent = "\u0423\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u0435 \u043F\u0435\u0440\u0435\u0434\u0430\u043D\u043E \u0441\u0438\u0441\u0442\u0435\u043C\u0435. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0446\u0435\u043D\u0442\u0440 \u0443\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u0439.";
    } catch (e) {
      if (status.isConnected) status.textContent = e.message;
    }
  });
  bind("pushTest", async () => {
    const button2 = $("#pushTest");
    if (button2.disabled) return;
    button2.disabled = true;
    status.textContent = "\u041E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u043C \u0442\u0435\u0441\u0442\u2026";
    try {
      await api("pushTest", { endpoint: existing.endpoint });
      status.textContent = "Push-\u0441\u043B\u0443\u0436\u0431\u0430 \u043F\u0440\u0438\u043D\u044F\u043B\u0430 \u0442\u0435\u0441\u0442. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0446\u0435\u043D\u0442\u0440 \u0443\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u0439 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430.";
    } catch (e) {
      status.textContent = e.message;
      if (e.status === 409) button2.hidden = true;
    } finally {
      button2.disabled = false;
    }
  });
}
var inviteLevels = [1, 5, 10, 50, 100];
function inviteBadge(count) {
  const best = inviteLevels.filter((level) => level <= count).at(-1);
  return best ? `<span class="inviteBadge" title="${best} \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u0439 \u043F\u043E \u0441\u0441\u044B\u043B\u043A\u0435">\u2726 ${best}</span>` : "";
}
async function referralPanel() {
  sheet("\u0420\u0435\u0444\u0435\u0440\u0430\u043B\u044B \u0438 \u043D\u0430\u0433\u0440\u0430\u0434\u044B", '<p id="referralLoading" role="status">\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043C\u2026</p>');
  const loading2 = $("#referralLoading");
  const { code, count, profileReady } = await api("referrals");
  if (!loading2.isConnected) return;
  const next = inviteLevels.find((level) => level > count);
  sheet("\u0420\u0435\u0444\u0435\u0440\u0430\u043B\u044B \u0438 \u043D\u0430\u0433\u0440\u0430\u0434\u044B", `
    <div class="referralProgress"><strong>${count}</strong><span>\u0420\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u0439 \u043F\u043E \u0442\u0432\u043E\u0435\u0439 \u0441\u0441\u044B\u043B\u043A\u0435</span></div>
    ${next ? `<progress value="${count}" max="${next}" aria-label="\u041F\u0440\u043E\u0433\u0440\u0435\u0441\u0441 \u0434\u043E \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0433\u043E \u0437\u043D\u0430\u0447\u043A\u0430"></progress><small>\u0414\u043E \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0433\u043E \u0437\u043D\u0430\u0447\u043A\u0430 \xB7 ${next - count}</small>` : ""}
    <div class="inviteLevels">${inviteLevels.map(
    (level) => `<span class="inviteBadge ${count >= level ? "" : "lockedBadge"}" aria-label="${level} \xB7 ${count >= level ? "\u043F\u043E\u043B\u0443\u0447\u0435\u043D" : "\u0437\u0430\u043A\u0440\u044B\u0442"}">\u2726 ${level}</span>`
  ).join("")}</div>
    <div class="adminAccount"><b>\u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u043D\u0438\u043A</b><small>${count >= 10 ? "\u041F\u043E\u043B\u0443\u0447\u0435\u043D" : "\u041E\u0442\u043A\u0440\u043E\u0435\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0435 10 \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u0439 \u043F\u043E \u0441\u0441\u044B\u043B\u043A\u0435"}</small></div>
    <div class="adminAccount"><b>\u0417\u043D\u0430\u0447\u043E\u043A \u043F\u0440\u043E\u0444\u0438\u043B\u044F</b><small>${profileReady ? "\u041F\u043E\u043B\u0443\u0447\u0435\u043D" : "\u0414\u043E\u0431\u0430\u0432\u044C \u0444\u043E\u0442\u043E \u0438 \u043E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u043F\u0440\u043E\u0444\u0438\u043B\u044F"}</small>
    ${profileReady ? "" : btn("completeProfile", "\u041D\u0430\u0441\u0442\u0440\u043E\u0438\u0442\u044C \u043F\u0440\u043E\u0444\u0438\u043B\u044C", "user-round")}</div>
    ${btn("shareReferral", "\u041F\u043E\u0434\u0435\u043B\u0438\u0442\u044C\u0441\u044F \u0441\u0441\u044B\u043B\u043A\u043E\u0439", "send", "btn primary")}`);
  bind("shareReferral", () => share("\u041F\u043E\u0434\u0435\u043B\u0438\u0442\u044C\u0441\u044F ssait", "ref", code));
  bind("completeProfile", editProfile);
}
function ghostSettings() {
  const enabled = Boolean(state.me.ghost);
  sheet("\u0420\u0435\u0436\u0438\u043C \u043F\u0440\u0438\u0437\u0440\u0430\u043A\u0430", `
    <p>\u041F\u043E\u043A\u0430 \u0440\u0435\u0436\u0438\u043C \u0432\u043A\u043B\u044E\u0447\u0451\u043D, \u0441\u043E\u0431\u0435\u0441\u0435\u0434\u043D\u0438\u043A\u0438 \u043D\u0435 \u0443\u0432\u0438\u0434\u044F\u0442 \u0441\u0442\u0430\u0442\u0443\u0441 \xAB\u0412 \u0441\u0435\u0442\u0438\xBB, \u0438\u043D\u0434\u0438\u043A\u0430\u0442\u043E\u0440 \u043D\u0430\u0431\u043E\u0440\u0430 \u0438 \u043D\u043E\u0432\u044B\u0435 \u043E\u0442\u043C\u0435\u0442\u043A\u0438 \u043E \u043F\u0440\u043E\u0447\u0442\u0435\u043D\u0438\u0438.</p>
    <p class="muted">\u0421\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435 \u043D\u0430 \u0432\u0441\u0435\u0445 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430\u0445 \xB7 ${enabled ? "\u0432\u043A\u043B\u044E\u0447\u0451\u043D" : "\u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D"}</p>
    ${btn("ghostToggle", enabled ? "\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0440\u0435\u0436\u0438\u043C" : "\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0440\u0435\u0436\u0438\u043C", "eye", "btn primary")}`);
  bind("ghostToggle", async () => {
    await api("ghost", { value: !enabled });
    state.me.ghost = !enabled;
    close();
    await state.sync();
    toast(enabled ? "\u0420\u0435\u0436\u0438\u043C \u043F\u0440\u0438\u0437\u0440\u0430\u043A\u0430 \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D" : "\u0420\u0435\u0436\u0438\u043C \u043F\u0440\u0438\u0437\u0440\u0430\u043A\u0430 \u0432\u043A\u043B\u044E\u0447\u0451\u043D");
  });
}
async function suggestionBox() {
  sheet("\u041F\u0440\u0435\u0434\u043B\u043E\u0436\u043A\u0430", `
    <form><label>\u0418\u0434\u0435\u044F \u0438\u043B\u0438 \u043F\u0440\u043E\u0431\u043B\u0435\u043C\u0430
      <textarea name="body" rows="4" maxlength="1200" required placeholder="\u0427\u0442\u043E \u0441\u0442\u043E\u0438\u0442 \u0443\u043B\u0443\u0447\u0448\u0438\u0442\u044C?"></textarea>
    </label><small>\u041F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u0438 \u0442\u0432\u043E\u0439 \u043D\u0438\u043A \u0443\u0432\u0438\u0434\u044F\u0442 \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440\u044B.</small>${submit("\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C", "send")}</form>
    <div id="mineSuggestions" class="stack"></div>`);
  const list2 = $("#mineSuggestions");
  form(async ({ body }) => {
    await api("suggest", { body: body.trim() });
    if (list2.isConnected) await suggestionBox();
    toast("\u041F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043E");
  });
  const { suggestions } = await api("mySuggestions");
  if (!list2.isConnected || !suggestions.length) return;
  list2.innerHTML = "<h3>\u041C\u043E\u0438 \u043F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u0438\u044F</h3>" + suggestions.map(
    (item) => `<article class="suggestion"><small>${item.reviewed ? "\u0420\u0430\u0441\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u043E" : "\u041E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043E"} \xB7 ${brief(item.created)}</small><p>${h(item.body)}</p></article>`
  ).join("");
}
async function adminInbox() {
  sheet("\u041F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u0438\u044F", '<div id="adminSuggestions" class="stack"></div>');
  const list2 = $("#adminSuggestions");
  let before;
  async function load() {
    const { suggestions } = await api("adminSuggestions", { before });
    if (!list2.isConnected) return;
    if (!before && !suggestions.length) list2.textContent = "\u041F\u043E\u043A\u0430 \u043D\u0435\u0442 \u043F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u0438\u0439.";
    list2.insertAdjacentHTML("beforeend", suggestions.map((item) => `
      <article class="suggestion">
        <small>${item.nick ? "@" + h(item.nick) : "\u0423\u0434\u0430\u043B\u0451\u043D\u043D\u044B\u0439 \u0430\u043A\u043A\u0430\u0443\u043D\u0442"} \xB7 ${brief(item.created)}</small>
        <p>${h(item.body)}</p>
        ${btn("reviewSuggestion" + item.id, item.reviewed ? "\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u0432 \u043D\u043E\u0432\u044B\u0435" : "\u041E\u0442\u043C\u0435\u0442\u0438\u0442\u044C \u0440\u0430\u0441\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u043D\u044B\u043C", "check")}
      </article>`).join(""));
    for (const item of suggestions) {
      bind("reviewSuggestion" + item.id, async () => {
        await api("adminReview", { id: item.id, value: !item.reviewed });
        if (!list2.isConnected) return;
        item.reviewed = !item.reviewed;
        const button2 = $("#reviewSuggestion" + item.id);
        const label = item.reviewed ? "\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u0432 \u043D\u043E\u0432\u044B\u0435" : "\u041E\u0442\u043C\u0435\u0442\u0438\u0442\u044C \u0440\u0430\u0441\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u043D\u044B\u043C";
        button2.innerHTML = I("check") + h(label);
        button2.title = label;
        button2.setAttribute("aria-label", label);
      });
    }
    if (suggestions.length === 30) {
      before = suggestions.at(-1).id;
      list2.insertAdjacentHTML("beforeend", btn("moreSuggestions", "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0435\u0449\u0451"));
      bind("moreSuggestions", async () => {
        $("#moreSuggestions").remove();
        await load();
      });
    }
  }
  await load();
}
function editStaffBadge(profile, back2) {
  const options3 = [["", ["\u25CB", "\u0411\u0435\u0437 \u0437\u043D\u0430\u0447\u043A\u0430"]], ...Object.entries(staffBadges)];
  sheet("\u0417\u043D\u0430\u0447\u043E\u043A \u0434\u043B\u044F @" + profile.nick, `
    <form><fieldset class="staffPicker"><legend>\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0437\u043D\u0430\u0447\u043E\u043A</legend>
      ${options3.map(
    ([key2, [icon, label]]) => `<label><input type="radio" name="badge" value="${key2}" ${key2 === profile.staffBadge ? "checked" : ""} required>
          <span aria-hidden="true">${icon}</span><b>${h(label)}</b>
        </label>`
  ).join("")}
    </fieldset>${submit("\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0437\u043D\u0430\u0447\u043E\u043A")}</form>${btn("backAdmin", "\u041D\u0430\u0437\u0430\u0434")}`);
  bind("backAdmin", back2);
  form(async ({ badge }) => {
    await api("adminBadge", { person: profile.id, nick: profile.nick, badge });
    await state.sync();
    toast(badge ? "\u0417\u043D\u0430\u0447\u043E\u043A \u0432\u044B\u0434\u0430\u043D" : "\u0417\u043D\u0430\u0447\u043E\u043A \u0441\u043D\u044F\u0442");
    await back2();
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
  const back2 = () => adminPanel(profile.nick);
  const current = profile.siteAdmin ? profile.siteRights : adminRights.overview;
  sheet("\u0414\u043E\u0441\u0442\u0443\u043F \u0434\u043B\u044F @" + profile.nick, `
    <form>${flags.map(
    ([key2, title, detail]) => `<label class="grant"><input type="checkbox" name="${key2}" ${current & adminRights[key2] ? "checked" : ""}>${column(title, detail)}</label>`
  ).join("")}
    ${submit(profile.siteAdmin ? "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043F\u0440\u0430\u0432\u0430" : "\u0412\u044B\u0434\u0430\u0442\u044C \u0434\u043E\u0441\u0442\u0443\u043F")}</form>
    ${profile.siteAdmin ? btn("removeStaff", "\u041E\u0442\u043E\u0437\u0432\u0430\u0442\u044C \u0434\u043E\u0441\u0442\u0443\u043F", "shield-off", "btn danger") : ""}
    ${btn("backAdmin", "\u041D\u0430\u0437\u0430\u0434")}`);
  bind("backAdmin", back2);
  const target = { person: profile.id, nick: profile.nick };
  form(async (fields) => {
    const rights = flags.reduce((mask, [key2]) => fields[key2] ? mask | adminRights[key2] : mask, 0);
    if (!rights) throw problem("\u041E\u0442\u043C\u0435\u0442\u044C\u0442\u0435 \u0445\u043E\u0442\u044F \u0431\u044B \u043E\u0434\u043D\u043E \u043F\u0440\u0430\u0432\u043E.");
    await api("adminRole", { ...target, value: true, rights });
    toast("\u041F\u0440\u0430\u0432\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u044B");
    await back2();
  });
  bind("removeStaff", () => confirmBox(
    "\u041E\u0442\u043E\u0437\u0432\u0430\u0442\u044C \u0434\u043E\u0441\u0442\u0443\u043F?",
    "@" + profile.nick + " \u043F\u043E\u0442\u0435\u0440\u044F\u0435\u0442 \u0434\u043E\u0441\u0442\u0443\u043F \u043A \u0430\u0434\u043C\u0438\u043D-\u043F\u0430\u043D\u0435\u043B\u0438.",
    "\u041E\u0442\u043E\u0437\u0432\u0430\u0442\u044C",
    async () => {
      await api("adminRole", { ...target, value: false });
      toast("\u0414\u043E\u0441\u0442\u0443\u043F \u043E\u0442\u043E\u0437\u0432\u0430\u043D");
      await back2();
    }
  ));
}
async function deletionLog() {
  sheet("\u0416\u0443\u0440\u043D\u0430\u043B \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u0439", '<p class="muted">\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0435 30 \u0434\u043D\u0435\u0439. \u0422\u0435\u043A\u0441\u0442 \u0432\u0438\u0434\u0435\u043D \u0434\u043B\u044F \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0439, \u0443\u0434\u0430\u043B\u0451\u043D\u043D\u044B\u0445 \u043C\u043E\u0434\u0435\u0440\u0430\u0442\u043E\u0440\u043E\u043C \u0432 \u0433\u0440\u0443\u043F\u043F\u0435 \u0438\u043B\u0438 \u043A\u0430\u043D\u0430\u043B\u0435.</p><div id="deletionLog" class="stack"></div>');
  const list2 = $("#deletionLog");
  let before;
  async function load() {
    const { events } = await api("adminDeletions", { before });
    if (!list2.isConnected) return;
    if (!before && !events.length) list2.textContent = "\u041F\u043E\u043A\u0430 \u043D\u0435\u0442 \u0437\u0430\u043F\u0438\u0441\u0435\u0439.";
    const types = { direct: "\u041B\u0438\u0447\u043D\u044B\u0439 \u0447\u0430\u0442", group: "\u0413\u0440\u0443\u043F\u043F\u0430", channel: "\u041A\u0430\u043D\u0430\u043B", saved: "\u0418\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435" };
    list2.insertAdjacentHTML("beforeend", events.map((item) => `<article class="suggestion"><small>${types[item.kind] || "\u0427\u0430\u0442"} \xB7 ${brief(item.deleted)} ${clock(item.deleted)}</small>
        ${item.title ? `<b>${h(item.title)}</b>` : ""}
        ${item.excerpt ? `<p>${h(item.excerpt)}</p>` : ""}</article>`).join(""));
    if (events.length === 30) {
      before = events.at(-1).id;
      list2.insertAdjacentHTML("beforeend", btn("moreDeletions", "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0435\u0449\u0451"));
      bind("moreDeletions", async () => {
        const button2 = $("#moreDeletions");
        button2.id = "loadingDeletions";
        button2.disabled = true;
        try {
          await load();
          button2.remove();
        } catch (e) {
          button2.id = "moreDeletions";
          throw e;
        } finally {
          button2.disabled = false;
        }
      });
    }
  }
  await load();
}
async function adminPanel(selected2 = "") {
  sheet("\u0410\u0434\u043C\u0438\u043D-\u043F\u0430\u043D\u0435\u043B\u044C", '<p id="adminLoading" role="status">\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043C \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0443\u2026</p>');
  const loading2 = $("#adminLoading");
  const stats = await api("adminOverview");
  if (!loading2.isConnected) return;
  const rights = stats.rights ?? state.me.siteRights ?? 7;
  const overview = rights & adminRights.overview;
  const badges = rights & adminRights.badges;
  const counts = [
    ["\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0438", stats.users],
    ["\u041D\u043E\u0432\u044B\u0435 \u0437\u0430 24 \u0447\u0430\u0441\u0430", stats.today ?? 0],
    ["\u041D\u043E\u0432\u044B\u0435 \u0437\u0430 7 \u0434\u043D\u0435\u0439", stats.week ?? 0],
    ["\u0413\u0440\u0443\u043F\u043F\u044B", stats.groups],
    ["\u041A\u0430\u043D\u0430\u043B\u044B", stats.channels],
    ["\u0410\u043A\u0442\u0438\u0432\u043D\u044B\u0435 \u0437\u0432\u043E\u043D\u043A\u0438", stats.calls]
  ];
  const conversations = state.rooms.filter((r) => r.kind === "direct" && !r.blocked);
  sheet("\u0410\u0434\u043C\u0438\u043D-\u043F\u0430\u043D\u0435\u043B\u044C", `
    ${overview ? `<dl class="adminStats">${counts.map(
    ([label, count]) => `<div><dt>${label}</dt><dd>${Number(count).toLocaleString("ru-RU")}</dd></div>`
  ).join("")}</dl>` : ""}
    ${rights & adminRights.suggestions ? entry("adminInbox", "\u041F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u0438\u044F", "message-circle", "\u0418\u0434\u0435\u0438 \u0438 \u0437\u0430\u043C\u0435\u0447\u0430\u043D\u0438\u044F \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0435\u0439") : ""}
    ${rights & adminRights.announcements ? entry("adminAnnouncement", "\u041E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435", "megaphone", "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435, \u0444\u043E\u0442\u043E \u0438 \u043E\u043F\u0438\u0441\u0430\u043D\u0438\u0435") : ""}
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
  const result = $("#adminResult");
  bind("adminInbox", adminInbox);
  bind("adminAnnouncement", () => editAnnouncement(adminPanel));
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
      ${state.me.siteOwner ? btn("staffVerification", "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u0433\u0430\u043B\u043E\u0447\u043A\u0443", "check") : ""}
      ${badges ? btn("staffBadge", "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u0437\u043D\u0430\u0447\u043E\u043A", "star") : ""}
      ${state.me.siteOwner && !profile.siteOwner ? btn("staffRole", profile.siteAdmin ? "\u041D\u0430\u0441\u0442\u0440\u043E\u0438\u0442\u044C \u043F\u0440\u0430\u0432\u0430" : "\u0414\u0430\u0442\u044C \u0434\u043E\u0441\u0442\u0443\u043F \u043A \u0430\u0434\u043C\u0438\u043D-\u043F\u0430\u043D\u0435\u043B\u0438", "shield-check") : ""}
      ${profile.nick === state.me.nick ? "" : btn("adminWrite", "\u041D\u0430\u043F\u0438\u0441\u0430\u0442\u044C", "message-circle")}</div>`;
    bind("adminWrite", () => person(profile.nick));
    bind("staffBadge", () => editStaffBadge(profile, () => adminPanel(profile.nick)));
    bind("staffRole", () => editStaffRights(profile));
    bind("staffVerification", () => editVerification(profile));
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
  for (const [i, p] of (stats.recent || []).entries()) bind("adminRecent" + i, () => person(p.nick));
  for (const r of conversations.slice(0, 20))
    bind("adminChat" + r.id, () => state.open(r.id));
}
function settings() {
  const u = state.me;
  $("#list").innerHTML = `<div class="settings"><button id="profile" class="person">${avatar(u, "big")}${column(u.name, "@" + u.nick, nameMarks(u))}${I("pencil", 18)}</button>
 ${entry("shareProfile", "\u0421\u0441\u044B\u043B\u043A\u0430 \u043D\u0430 \u043F\u0440\u043E\u0444\u0438\u043B\u044C", "qr-code")}${entry("shareApp", "\u041F\u043E\u0434\u0435\u043B\u0438\u0442\u044C\u0441\u044F \u043C\u0435\u0441\u0441\u0435\u043D\u0434\u0436\u0435\u0440\u043E\u043C", "send", "\u041F\u0435\u0440\u0441\u043E\u043D\u0430\u043B\u044C\u043D\u0430\u044F \u0441\u0441\u044B\u043B\u043A\u0430")}${entry("referrals", "\u0420\u0435\u0444\u0435\u0440\u0430\u043B\u044B \u0438 \u043D\u0430\u0433\u0440\u0430\u0434\u044B", "star")}${entry("openWheel", "\u041A\u043E\u043B\u0435\u0441\u043E \u0444\u043E\u0440\u0442\u0443\u043D\u044B", "sparkles")}${entry("saved", "\u0418\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435", "bookmark")}${entry("bookmarks", "\u041D\u0430 \u043F\u043E\u0442\u043E\u043C", "bookmark")}${entry("stickerPacks", "\u041C\u043E\u0438 \u043D\u0430\u0431\u043E\u0440\u044B \u0441\u0442\u0438\u043A\u0435\u0440\u043E\u0432", "star")}
 <hr>${entry("style", "\u041E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u0435", "palette")}${entry("notifications", "\u0423\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F", "bell")}${entry("privacy", "\u041F\u0440\u0438\u0432\u0430\u0442\u043D\u043E\u0441\u0442\u044C", "eye")}${entry("phoneContacts", "\u0422\u0435\u043B\u0435\u0444\u043E\u043D \u0438 \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u044B", "users-round")}${entry("ghostMode", "\u0420\u0435\u0436\u0438\u043C \u043F\u0440\u0438\u0437\u0440\u0430\u043A\u0430", "eye", u.ghost ? "\u0412\u043A\u043B\u044E\u0447\u0451\u043D" : "\u0412\u044B\u043A\u043B\u044E\u0447\u0435\u043D")}${entry("assistantSettings", "\u041F\u043E\u043C\u043E\u0449\u043D\u0438\u043A", "sparkles", "\u0427\u0435\u0440\u043D\u043E\u0432\u0438\u043A\u0438 \u0438 \u043A\u0440\u0430\u0442\u043A\u0438\u0439 \u043F\u0435\u0440\u0435\u0441\u043A\u0430\u0437")}${entry("suggestionBox", "\u041F\u0440\u0435\u0434\u043B\u043E\u0436\u043A\u0430", "message-circle", "\u041F\u0440\u0435\u0434\u043B\u043E\u0436\u0438\u0442\u044C \u0438\u0434\u0435\u044E \u0438\u043B\u0438 \u0441\u043E\u043E\u0431\u0449\u0438\u0442\u044C \u043E \u043F\u0440\u043E\u0431\u043B\u0435\u043C\u0435")}${entry("security", "\u0411\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u044C", "shield-check")}
 <hr>${u.siteAdmin ? entry("siteAdmin", "\u0410\u0434\u043C\u0438\u043D-\u043F\u0430\u043D\u0435\u043B\u044C", "shield-check", "\u0421\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430 \u0438 \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u044B") : ""}${entry("latestAnnouncement", "\u041E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435", "megaphone")}${entry("support", "\u0422\u0435\u0445\u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0430", "headphones", "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0431\u043E\u0442\u0430 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0438")}${entry("install", "\u0423\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0435", "download")}${entry("logout", "\u0412\u044B\u0439\u0442\u0438", "log-out", "", "negative")}</div>`;
  bind("profile", editProfile);
  bind("saved", saved2);
  bind("bookmarks", bookmarksPanel);
  bind("stickerPacks", stickerPacks);
  bind("siteAdmin", adminPanel);
  bind("shareApp", () => share("\u041F\u043E\u0434\u0435\u043B\u0438\u0442\u044C\u0441\u044F ssait", "ref", u.referral));
  bind("referrals", referralPanel);
  bind("openWheel", () => rewardWheel(editProfile));
  bind("support", support);
  bind("latestAnnouncement", viewAnnouncement);
  bind("style", appearance);
  bind("notifications", notificationSettings);
  bind("privacy", privacy);
  bind("phoneContacts", phoneContacts);
  bind("ghostMode", ghostSettings);
  bind("suggestionBox", suggestionBox);
  bind("assistantSettings", () => assistant());
  bind("security", security);
  bind("install", install);
  bind("shareProfile", () => share("\u041C\u043E\u0439 \u043F\u0440\u043E\u0444\u0438\u043B\u044C", "u", u.nick));
  bind(
    "logout",
    () => confirmBox(
      "\u0412\u044B\u0439\u0442\u0438 \u0438\u0437 \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u0430?",
      "\u0418\u0441\u0442\u043E\u0440\u0438\u044F \u043F\u0435\u0440\u0435\u043F\u0438\u0441\u043A\u0438 \u043E\u0441\u0442\u0430\u043D\u0435\u0442\u0441\u044F \u0432 \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u0435.",
      "\u0412\u044B\u0439\u0442\u0438",
      async () => {
        state.phone.end();
        try {
          await api("logout");
        } finally {
          setPref("push", null);
          signout();
        }
      }
    )
  );
}

// web/main.js
var views = {
  chats: ["\u0427\u0430\u0442\u044B", "messages-square"],
  people: ["\u041A\u043E\u043D\u0442\u0430\u043A\u0442\u044B", "users-round"],
  calls: ["\u0417\u0432\u043E\u043D\u043A\u0438", "phone"],
  settings: ["\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438", "settings-2"]
};
var filters = {
  all: "\u0412\u0441\u0435",
  unread: "\u041D\u043E\u0432\u044B\u0435",
  direct: "\u041B\u0438\u0447\u043D\u044B\u0435",
  group: "\u0413\u0440\u0443\u043F\u043F\u044B",
  channel: "\u041A\u0430\u043D\u0430\u043B\u044B",
  archived: "\u0410\u0440\u0445\u0438\u0432"
};
var version = 0;
var timer;
var busy = false;
var retries = 0;
var handled = false;
var oldSettings = "";
var phone = new Phone();
Object.assign(state, {
  phone,
  sync,
  info,
  search,
  jump,
  send,
  person,
  open: openRoom,
  back,
  list,
  contacts,
  refreshCalls: journal,
  call: startCall
});
function nav() {
  root.innerHTML = `<div class="app"><nav aria-label="\u041D\u0430\u0432\u0438\u0433\u0430\u0446\u0438\u044F"><a class="home" href="/" title="\u041D\u0430 \u0433\u043B\u0430\u0432\u043D\u0443\u044E ssait"><img width="35" height="35" src="./favicon.svg" alt="ssait"></a>
 ${Object.entries(views).map(
    ([key2, [text, ic]]) => `<button type="button" class="navBtn" id="nav-${key2}" aria-label="${text}">${I(ic, 23)}<span>${text}</span>${key2 === "chats" ? '<i id="total" hidden></i>' : ""}</button>`
  ).join("")}
 <button id="quickProfile" aria-label="\u041C\u043E\u0439 \u043F\u0440\u043E\u0444\u0438\u043B\u044C"></button></nav>
 <aside><div class="sideHead"><h1 id="pageTitle">\u0427\u0430\u0442\u044B</h1><div class="tools">${circle("globalSearch", "\u041F\u043E\u0438\u0441\u043A \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0439", "search")}${circle("new", "\u0421\u043E\u0437\u0434\u0430\u0442\u044C", "square-pen", "accent")}</div></div>
 <div id="status" role="status" hidden></div>
 <section id="pushOffer" aria-label="\u0423\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F" hidden></section>
 <section id="phoneContactsOffer" aria-label="\u0422\u0435\u043B\u0435\u0444\u043E\u043D \u0438 \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u044B" hidden></section>
 <section id="announcementBanner" aria-label="\u041E\u0431\u044A\u044F\u0432\u043B\u0435\u043D\u0438\u0435" hidden></section>
 <div id="storyStrip" hidden></div>
 <div class="searchBox">${I("search", 18)}<input type="search" id="find" placeholder="\u041F\u043E\u0438\u0441\u043A" aria-label="\u041F\u043E\u0438\u0441\u043A" autocomplete="off"></div>
 <div id="filters" class="filters"></div><div id="list"></div></aside>
 <section class="thread" aria-label="\u041F\u0435\u0440\u0435\u043F\u0438\u0441\u043A\u0430"></section></div>`;
  for (const key2 of Object.keys(views)) bind("nav-" + key2, () => view(key2));
  bind(
    "new",
    () => state.view === "people" ? addContact() : state.view === "calls" ? view("people") : create()
  );
  bind("globalSearch", () => search(false, $("#find").value.trim()));
  bind("quickProfile", editProfile);
  $("#find").oninput = list;
  $("#find").onkeydown = safe((e) => {
    if (e.key === "Enter" && state.view === "chats" && e.target.value.trim())
      return search(false, e.target.value.trim());
  });
  $("#filters").onclick = (e) => {
    const b = e.target.closest("button");
    if (b) {
      state.filter = b.dataset.filter;
      list();
    }
  };
  $("#list").onclick = safe(async (e) => {
    const el = e.target.closest("button");
    if (!el) return;
    const d = el.dataset;
    if (d.open) return openRoom(+d.open);
    if (d.contact) return contact(state.contacts.find((p) => p.id === +d.contact));
    if (d.callRoom) {
      await openRoom(+d.callRoom);
      return startCall(d.video === "1");
    }
  });
  $("#list").oncontextmenu = (e) => {
    const b = e.target.closest("[data-open]");
    if (!b) return;
    e.preventDefault();
    options2(state.rooms.find((r) => r.id === +b.dataset.open));
  };
  blank();
  view("chats");
}
function blank() {
  $(".app").classList.remove("open");
  $(".thread").innerHTML = `<div class="start"><div class="startArt"><img src="./chat.webp" width="160" alt=""></div>
 <h2>${state.rooms.length ? "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0447\u0430\u0442" : "\u041D\u0435\u0442 \u043F\u0435\u0440\u0435\u043F\u0438\u0441\u043E\u043A"}</h2><p>${state.rooms.length ? "\u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u043F\u0435\u0440\u0435\u043F\u0438\u0441\u043A\u0443 \u0438\u0437 \u0441\u043F\u0438\u0441\u043A\u0430 \u0441\u043B\u0435\u0432\u0430." : "\u041D\u0430\u0447\u043D\u0438\u0442\u0435 \u043B\u0438\u0447\u043D\u044B\u0439 \u0447\u0430\u0442 \u0438\u043B\u0438 \u0441\u043E\u0437\u0434\u0430\u0439\u0442\u0435 \u0433\u0440\u0443\u043F\u043F\u0443."}</p>
 ${btn("start", "\u041D\u043E\u0432\u044B\u0439 \u0447\u0430\u0442", "plus", "btn primary")}${btn("openSaved", "\u0418\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435", "bookmark", "plain")}</div>`;
  bind("start", create);
  bind("openSaved", saved2);
}
function view(name) {
  const previous = state.view;
  state.view = name;
  if (innerWidth <= 780 && state.active) back();
  $("#pageTitle").textContent = views[name][0];
  $("#find").value = "";
  $(".searchBox").hidden = name === "settings";
  $("#filters").hidden = name !== "chats";
  $("#globalSearch").hidden = name !== "chats";
  $("#new").hidden = name === "settings";
  $("#new").innerHTML = I(
    { people: "user-plus", chats: "square-pen", calls: "phone-call" }[name] || "plus"
  );
  const heading = { people: "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u043A\u043E\u043D\u0442\u0430\u043A\u0442", chats: "\u0421\u043E\u0437\u0434\u0430\u0442\u044C", calls: "\u041D\u043E\u0432\u044B\u0439 \u0437\u0432\u043E\u043D\u043E\u043A" }[name] || "";
  $("#new").title = heading;
  $("#new").setAttribute("aria-label", heading);
  for (const key2 in views) {
    const b = $("#nav-" + key2);
    b.classList.toggle("selected", key2 === name);
    b.setAttribute("aria-pressed", String(key2 === name));
  }
  if (previous !== name) {
    $("#list")._html = null;
    $("#list").scrollTop = 0;
    oldSettings = "";
  }
  list();
  if (name === "people") return contacts();
  if (name === "calls") return journal();
}
async function contacts() {
  const { contacts: contacts2, blocked } = await api("contacts");
  state.contacts = contacts2;
  state.blocked = blocked;
  if (state.view === "people") list();
}
async function journal() {
  if (state.view !== "calls") return;
  state.book = (await api("journal")).list;
  if (state.view === "calls") list();
}
function filtersUI() {
  const extra = [...new Set(state.rooms.map((x) => x.folder).filter(Boolean))].map(
    (x) => ["folder:" + x, x]
  );
  const base = Object.entries(filters);
  const choices = [...base.slice(0, 2), ...extra, ...base.slice(2)];
  if (!choices.some(([key2]) => key2 === state.filter)) state.filter = "all";
  const html = choices.map(
    ([key2, label]) => `<button data-filter="${h(key2)}" class="chip ${state.filter === key2 ? "picked" : ""}">${h(label)}</button>`
  ).join("");
  if ($("#filters")._html !== html) {
    const offset = $("#filters").scrollLeft;
    $("#filters")._html = html;
    $("#filters").innerHTML = html;
    $("#filters").scrollLeft = offset;
  }
}
function forFilter(r) {
  if (state.filter === "archived") return r.archived;
  if (r.archived) return false;
  if (state.filter === "all") return true;
  if (state.filter === "unread") return !!r.unread;
  if (state.filter.startsWith("folder:")) return r.folder === state.filter.slice(7);
  return state.filter === r.kind;
}
function row(r) {
  const ringing = state.calls.some((x) => x.room === r.id);
  const draft = r.id !== state.active && draftFor(r.id);
  const sub = ringing ? "\u0418\u0434\u0451\u0442 \u0437\u0432\u043E\u043D\u043E\u043A" : draft ? "\u0427\u0435\u0440\u043D\u043E\u0432\u0438\u043A \xB7 " + draft : r.typing ? r.nick ? "\u041F\u0435\u0447\u0430\u0442\u0430\u0435\u0442" : r.typing + " \u043F\u0435\u0447\u0430\u0442\u0430\u0435\u0442" : (r.sender === state.me.id && r.preview ? "\u0412\u044B: " : "") + (r.preview || (r.nick ? "@" + r.nick : r.kind === "saved" ? "\u041B\u0438\u0447\u043D\u044B\u0435 \u0437\u0430\u043C\u0435\u0442\u043A\u0438" : r.kind === "channel" ? "\u041A\u0430\u043D\u0430\u043B" : "\u0413\u0440\u0443\u043F\u043F\u0430"));
  return `<button data-open="${r.id}" class="chat ${r.id === state.active ? "active" : ""}">${avatar(r)}
 <span class="column"><span class="titleLine"><b class="${r.rewardGreen ? "greenNick" : ""}">${h(r.name)}</b>${nameMarks(r)}${r.muted ? I("bell-off", 14) : ""}<time>${moment(r.created)}</time></span>
 <span class="previewLine"><small class="${r.typing && !ringing && !draft ? "typing typingDots" : ringing || draft ? "typing" : ""}">${h(sub)}</small>${r.unread ? `<i class="badge ${r.muted ? "silent" : ""}">${r.unread > 99 ? "99+" : r.unread}</i>` : r.favorite ? I("pin", 14) : ""}</span></span></button>`;
}
function list() {
  const panel = $("#list");
  storyStrip();
  if (!panel || !state.me) return;
  announcementBanner();
  const q = $("#find").value.toLowerCase().trim();
  const matches = (p) => !q || (p.name + " @" + (p.nick || "") + " " + (p.preview || "")).toLowerCase().includes(q);
  let html = "";
  const meToken = JSON.stringify(state.me);
  if ($("#quickProfile")._html !== meToken) {
    $("#quickProfile")._html = meToken;
    $("#quickProfile").innerHTML = avatar(state.me, "compact");
  }
  if (state.view === "settings") {
    if (meToken !== oldSettings) {
      settings();
      oldSettings = meToken;
    }
    return;
  }
  if (state.view === "people") {
    html = state.contacts.filter(matches).map(
      (p) => `<button data-contact="${p.id}" class="chat">${avatar(p)}${column(p.name, statusLine(p), nameMarks(p))}${I("chevron-right", 17)}</button>`
    ).join("") || showEmpty(
      "contact-round",
      q ? "\u041D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E" : "\u041D\u0435\u0442 \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u043E\u0432",
      "\u0414\u043E\u0431\u0430\u0432\u044C\u0442\u0435 \u0447\u0435\u043B\u043E\u0432\u0435\u043A\u0430 \u043F\u043E \u0442\u043E\u0447\u043D\u043E\u043C\u0443 \u043D\u0438\u043A\u0443.",
      btn("addPerson", "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C", "user-plus")
    );
  } else if (state.view === "calls") {
    html = state.book.filter(matches).map((a) => {
      const missed = !a.answered && a.host !== state.me.id && a.ended;
      const title = missed ? "\u041F\u0440\u043E\u043F\u0443\u0449\u0435\u043D\u043D\u044B\u0439" : a.host === state.me.id ? "\u0418\u0441\u0445\u043E\u0434\u044F\u0449\u0438\u0439" : "\u0412\u0445\u043E\u0434\u044F\u0449\u0438\u0439";
      const d = a.answered && a.ended ? duration(Math.max(0, (a.ended - a.answered) / 1e3)) : a.reason === "declined" ? "\u041E\u0442\u043A\u043B\u043E\u043D\u0451\u043D" : a.ended ? "\u041D\u0435\u0442 \u043E\u0442\u0432\u0435\u0442\u0430" : "\u0418\u0434\u0451\u0442 \u0437\u0432\u043E\u043D\u043E\u043A";
      return `<button class="chat callItem" data-video="${a.video}" data-call-room="${a.room}">${avatar(a)}<span class="column"><b>${h(a.name)}</b><small class="${missed ? "negative" : ""}">${I(missed ? "phone-missed" : a.host === state.me.id ? "arrow-up-right" : "arrow-down-left", 15)}${title} \xB7 ${d}</small><small>${day(a.started)} \xB7 ${clock(a.started)}</small></span>${I(a.video ? "video" : "phone")}</button>`;
    }).join("") || showEmpty(
      "phone",
      q ? "\u041D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E" : "\u0417\u0432\u043E\u043D\u043A\u043E\u0432 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442",
      "\u041F\u043E\u0437\u0432\u043E\u043D\u0438\u0442\u0435 \u0438\u0437 \u0447\u0430\u0442\u0430 \u0438\u043B\u0438 \u0432\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043A\u043E\u043D\u0442\u0430\u043A\u0442.",
      btn("showPeople", "\u041A\u043E\u043D\u0442\u0430\u043A\u0442\u044B", "users-round")
    );
  } else {
    filtersUI();
    html = state.rooms.filter((r) => (q || forFilter(r)) && matches(r)).map(row).join("");
    if (q) {
      html += entrySearch(q);
    } else if (!html) {
      html = state.filter === "all" ? showEmpty(
        "message-circle-plus",
        "\u041F\u043E\u043A\u0430 \u043D\u0435\u0442 \u0447\u0430\u0442\u043E\u0432",
        "\u0421\u043E\u0437\u0434\u0430\u0439\u0442\u0435 \u0447\u0430\u0442 \u043F\u043E \u043D\u0438\u043A\u0443 \u0438\u043B\u0438 \u0432\u043E\u0439\u0434\u0438\u0442\u0435 \u043F\u043E \u043F\u0440\u0438\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u044E.",
        btn("first", "\u0421\u043E\u0437\u0434\u0430\u0442\u044C", "plus", "btn primary")
      ) : showEmpty(
        state.filter === "archived" ? "archive" : "inbox",
        state.filter === "unread" ? "\u0412\u0441\u0435 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u043D\u044B" : "\u0417\u0434\u0435\u0441\u044C \u043F\u043E\u043A\u0430 \u043F\u0443\u0441\u0442\u043E",
        "",
        btn("all", "\u0412\u0441\u0435 \u0447\u0430\u0442\u044B")
      );
    }
  }
  if (panel._html === html) return;
  panel.innerHTML = html;
  panel._html = html;
  bind("first", create);
  bind("all", () => {
    state.filter = "all";
    list();
  });
  bind("showPeople", () => view("people"));
  bind("qSearch", () => search(false, q));
  bind("qPerson", () => person(q.replace(/^@/, "")));
  bind("addPerson", () => addContact(q.replace(/^@/, "")));
}
function entrySearch(q) {
  return btn("qSearch", "\u0418\u0441\u043A\u0430\u0442\u044C \u0432 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F\u0445", "search", "menuBtn") + (/^@?[a-z][a-z0-9_]{2,23}$/.test(q) ? btn("qPerson", "\u041D\u0430\u043F\u0438\u0441\u0430\u0442\u044C \u043F\u043E \u043D\u0438\u043A\u0443", "at-sign", "menuBtn") : "");
}
function back() {
  if (!state.active) return;
  if (history.state?.room) return history.back();
  resetThread();
}
function resetThread() {
  rememberReadingPosition();
  close();
  state.active = null;
  state.topic = null;
  state.chat = [];
  state.pin = null;
  state.focus = false;
  version++;
  blank();
  list();
  sync();
}
async function openRoom(id, writeHistory = true) {
  if (!id) return;
  rememberReadingPosition();
  close();
  state.active = id;
  state.topic = null;
  state.chat = [];
  state.pin = null;
  state.focus = false;
  state.older = false;
  version++;
  if (writeHistory) {
    const op = history.state?.room ? "replaceState" : "pushState";
    history[op]({ room: id }, "", "#room=" + id);
  }
  $(".app").classList.add("open");
  attachThread(id);
  list();
  await sync(true);
}
async function startCall(video) {
  const r = room();
  if (!r) return;
  if (phone.busy) return phone.restore();
  const existing = state.calls.find((v) => v.room === r.id);
  if (!prefs("callPrivacy")) {
    confirmBox(
      video ? "\u0412\u0438\u0434\u0435\u043E\u0437\u0432\u043E\u043D\u043E\u043A" : "\u0410\u0443\u0434\u0438\u043E\u0437\u0432\u043E\u043D\u043E\u043A",
      "\u041F\u0440\u0438 \u043F\u0440\u044F\u043C\u043E\u043C \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0438 \u0443\u0447\u0430\u0441\u0442\u043D\u0438\u043A\u0438 \u043C\u043E\u0433\u0443\u0442 \u0443\u0437\u043D\u0430\u0442\u044C \u0432\u0430\u0448 IP-\u0430\u0434\u0440\u0435\u0441. \u0415\u0441\u043B\u0438 \u043E\u043D\u043E \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E, \u0437\u0430\u0448\u0438\u0444\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u043F\u043E\u0439\u0434\u0443\u0442 \u0447\u0435\u0440\u0435\u0437 \u0441\u0435\u0440\u0432\u0435\u0440. \u041D\u0443\u0436\u0435\u043D \u0434\u043E\u0441\u0442\u0443\u043F \u043A \u043C\u0438\u043A\u0440\u043E\u0444\u043E\u043D\u0443" + (video ? " \u0438 \u043A\u0430\u043C\u0435\u0440\u0435." : "."),
      existing ? "\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u044C\u0441\u044F" : "\u041F\u043E\u0437\u0432\u043E\u043D\u0438\u0442\u044C",
      () => {
        setPref("callPrivacy", true);
        return phone.dial(r, !!video);
      },
      false
    );
    return;
  }
  return phone.dial(r, !!video);
}
async function route() {
  const hash = new URLSearchParams(location.hash.slice(1));
  const rid = Number(hash.get("room"));
  if (rid && state.rooms.some((r) => r.id === rid)) return openRoom(rid, false);
  if (hash.has("pack")) {
    await openStickerPack(hash.get("pack"));
    return;
  }
  if (hash.has("join") || hash.has("u")) {
    history.replaceState(null, "", location.pathname);
    if (hash.has("join")) await join(hash.get("join"));
    else person(hash.get("u").slice(0, 25));
  } else if (hash.get("action") === "new") create();
  else if (hash.get("action") === "saved") await saved2();
  else if (hash.get("action") === "calls") await view("calls");
  else if (state.active) resetThread();
}
function notify(prev, out) {
  let unread = 0, play = false;
  for (const r of out.rooms) {
    if (!r.muted && r.notifyMode !== "none" && (r.notifyUntil || 0) <= out.now && r.unread && !r.archived) {
      unread += r.unread;
      const existed = prev.find((x) => x.id === r.id);
      if (state.me && r.lastId && r.lastId !== existed?.lastId && r.sender !== state.me.id && (r.notifyMode !== "mentions" || r.replyToMe || (r.preview || "").toLowerCase().includes("@" + state.me.nick))) {
        play = true;
        notifyWhileOpen("message", r.id);
      }
    }
  }
  if ($("#total")) {
    $("#total").hidden = !unread;
    $("#total").textContent = unread > 99 ? "99+" : unread;
  }
  document.title = (unread ? "(" + unread + ") " : "") + "\u0421\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F \u2014 ssait";
  if (navigator.setAppBadge)
    (unread ? navigator.setAppBadge(unread) : navigator.clearAppBadge()).catch(
      () => {
      }
    );
  if (play && !phone.busy && !document.hidden) chime();
}
function schedule() {
  clearTimeout(timer);
  if (state.me)
    timer = setTimeout(
      () => {
        if (!busy) sync();
        else schedule();
      },
      retries ? Math.min(3e4, 2e3 * 2 ** retries) : document.hidden ? 12e3 : phone.busy ? 6e3 : state.active ? 2600 : 3500
    );
}
async function sync(force = false) {
  clearTimeout(timer);
  const v = ++version, active = state.active;
  busy = true;
  try {
    const out = await api("sync", {
      room: active,
      topic: state.topic?.id,
      seen: !!active && !state.focus && !document.hidden && canMarkThreadRead(),
      online: !document.hidden
    });
    if (v !== version) return;
    if (out.login || out.register) {
      if (out.login && $(".auth") && !out.clientId) return;
      login(out.register ? "register" : "login", out.clientId || "");
      return;
    }
    const first = !state.me;
    if (!first && state.me.id !== out.user.id) return location.reload();
    const prev = state.rooms;
    const previousCalls = state.calls;
    state.rooms = out.rooms;
    state.me = out.user;
    state.calls = out.active || [];
    state.stories = out.stories || [];
    state.announcement = out.announcement || null;
    state.clockOffset = out.now - Date.now();
    state.pin = out.pin;
    state.vapid = out.vapid;
    if (first) {
      applyTheme();
      nav();
      if (!offerOnboarding()) offerPhoneContacts();
      void offerPush(notificationSettings).catch(warn);
    }
    notify(first ? state.rooms : prev, out);
    if (!first) for (const call2 of state.calls) {
      const peerRoom = state.rooms.find((r) => r.id === call2.room);
      if (call2.nick && call2.host !== state.me.id && !call2.answered && !previousCalls.some((previous) => previous.id === call2.id) && peerRoom && !peerRoom.muted && peerRoom.notifyMode !== "none" && (peerRoom.notifyUntil || 0) <= out.now)
        notifyWhileOpen("call", call2.room);
    }
    state.online = true;
    retries = 0;
    $("#status").hidden = true;
    if (active) {
      if (!room()) {
        history.replaceState(null, "", location.pathname);
        resetThread();
        return;
      }
      if (!state.focus) {
        const firstId = out.chat[0]?.id;
        const older = firstId && !force && state.chat.length >= 50 ? state.chat.filter(
          (m) => m.id < firstId && (!m.expires || m.expires > out.now)
        ) : [];
        state.chat = older.concat(out.chat);
        state.older = older.length ? state.older : out.chat.length === 50;
      }
      renderThread(force);
    }
    list();
    if (!handled) {
      handled = true;
      queueMicrotask(safe(route));
    }
    phone.signalIncoming(state.calls);
  } catch (e) {
    if (v !== version) return;
    if (!state.me) {
      if ($(".auth")) warn(e);
      else {
        root.innerHTML = showEmpty(
          "wifi-off",
          "\u041D\u0435\u0442 \u0441\u0432\u044F\u0437\u0438 \u0441 \u0441\u0435\u0440\u0432\u0435\u0440\u043E\u043C",
          "\u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435 \u0438 \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0435\u0449\u0451 \u0440\u0430\u0437.",
          btn("retry", "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C", "refresh-cw")
        );
        bind("retry", () => sync());
      }
    } else if (e.status === 403 && state.active) {
      history.replaceState(null, "", location.pathname);
      resetThread();
      toast("\u041D\u0435\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u0430 \u043A \u0447\u0430\u0442\u0443");
    } else {
      state.online = false;
      retries++;
      $("#status").hidden = false;
      $("#status").textContent = "\u041D\u0435\u0442 \u0441\u0432\u044F\u0437\u0438 \xB7 \u041F\u043E\u0432\u0442\u043E\u0440\u043D\u043E\u0435 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435\u2026";
      if (force || retries === 1) warn(e);
      if (e instanceof TypeError || e instanceof ReferenceError)
        console.warn(e);
    }
  } finally {
    if (v === version) {
      busy = false;
      schedule();
    }
  }
}
window.addEventListener(
  "popstate",
  safe(() => {
    if (state.me) return route();
  })
);
window.addEventListener("storage", (e) => {
  if (e.key === sessionKey) {
    sessionStorage.removeItem("ssait.chat.drafts");
    location.reload();
  }
});
window.addEventListener("online", () => {
  if (state.me) sync();
});
document.addEventListener("visibilitychange", () => {
  if (!document.hidden && state.me) sync();
  else schedule();
});
document.addEventListener(
  "keydown",
  safe((e) => {
    if (!state.me || modal.open || $("#call").open) return;
    if (e.key === "Escape") {
      if ($("#picker") && !$("#picker").hidden) {
        $("#picker").hidden = true;
        return;
      }
      if (e.target.id !== "write") back();
    }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      $("#find")?.focus();
    }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "f" && state.active) {
      e.preventDefault();
      return search(true);
    }
  })
);
if ("serviceWorker" in navigator) {
  preparePushWorker().catch(() => {
  });
  navigator.serviceWorker.addEventListener(
    "message",
    safe(async (e) => {
      if (e.data?.room && state.me) {
        await sync();
        if (state.rooms.some((r) => r.id === e.data.room))
          await openRoom(e.data.room);
      }
    })
  );
}
if (!localStorage.getItem(sessionKey)) login();
sync();
