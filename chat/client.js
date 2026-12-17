import { icon } from "./icons.mjs";
const $ = (s) => document.querySelector(s),
  root = $("#root"),
  modal = $("dialog");
const esc = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const btn = (id, label, ic, cls = "btn") =>
  `<button id="${id}" type="button" class="${cls}" title="${label}" aria-label="${label}">${ic ? icon(ic) : ""}${cls.includes("circle") ? "" : label}</button>`;
const logo =
  '<a class="logo" href="https://ssait.ru/"><img src="/favicon.svg" alt="">ssait</a>';
const art = '<img class="art" alt="" src="./chat.webp">';
const logout = btn("logout", "Выйти");
const avatar = (r) =>
  `<span class="avatar ${r.nick ? "" : "group"}">${r.nick ? esc(Array.from(r.name)[0].toUpperCase()) : "#"}</span>`;
const col = (title, text) =>
  `<span class="col"><b>${esc(title)}</b><small>${esc(text)}</small></span>`;
let me,
  rooms = [],
  active = null,
  chat = [],
  last = "",
  limit = 60,
  version = 0,
  noticeTimer,
  installPrompt,
  loaded = false;
const drafts = new Map();
function notice(s) {
  const n = $("#notice");
  clearTimeout(noticeTimer);
  n.hidden = false;
  n.textContent = s;
  noticeTimer = setTimeout(() => (n.hidden = true), 3200);
}
function pop(title, body) {
  modal.innerHTML = `<div class="row"><h2>${esc(title)}</h2>${btn("close", "Закрыть", "X", "circle")}</div><div class="stack">${body}<p class="error" role="alert"></p></div>`;
  $("#close").onclick = () => modal.close();
  if (!modal.open) modal.showModal();
}
async function request(action, fields = {}) {
  const c = new AbortController(),
    t = setTimeout(() => c.abort(), 15000);
  try {
    const res = await fetch(
      "https://ssait-chat.neighborlybush64.chatgpt.site/api",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action,
          ...fields,
          session: localStorage.getItem("ssait.chat.session"),
        }),
        cache: "no-store",
        signal: c.signal,
      },
    );
    const out = await res.json();
    if (!res.ok)
      throw Object.assign(Error(out.error || "Ошибка сервера"), {
        status: res.status,
      });
    if ((out.login || out.register) && me) {
      location.reload();
      throw Error("Войдите снова");
    }
    return out;
  } finally {
    clearTimeout(t);
  }
}
function err(e) {
  const msg = e.status
    ? e.message
    : "Нет связи с сервером. Попробуйте ещё раз.";
  if (modal.open) $("dialog .error").textContent = msg;
  else if ($(".auth .error")) $(".auth .error").textContent = msg;
  else notice(msg);
}
function bind(id, fn) {
  const el = $("#" + id);
  if (el)
    el.onclick = async () => {
      el.disabled = true;
      try {
        await fn();
      } catch (e) {
        err(e);
      } finally {
        el.disabled = false;
      }
    };
}
function form(fn) {
  const el = $(modal.open ? "dialog form" : ".auth form");
  el.onsubmit = async (e) => {
    e.preventDefault();
    const button = el.querySelector("button");
    if (button.disabled) return;
    button.disabled = true;
    try {
      await fn(Object.fromEntries(new FormData(el)));
    } catch (e) {
      err(e);
    } finally {
      button.disabled = false;
    }
  };
}
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  installPrompt = e;
});
async function install() {
  if (installPrompt) {
    const p = installPrompt;
    installPrompt = null;
    await p.prompt();
    return;
  }
  pop(
    "Установить приложение",
    "<p><b>iPhone и iPad</b><br>Откройте эту страницу в Safari. Нажмите «Поделиться», затем «На экран Домой».</p><p><b>Android</b><br>В меню Chrome выберите «Добавить на главный экран» → «Установить».</p><p><b>Компьютер</b><br>В Chrome или Edge нажмите значок установки в адресной строке.</p>",
  );
}
const nickField =
  '<label>Ник<input required name="nick" placeholder="@ник" autocapitalize="off" autocomplete="off" maxlength="25"></label>';
let googleId = "";
function auth(profile = false, signup = false) {
  modal.close();
  root.innerHTML = `<header>${logo}${btn("install", "Установить", "Download", "btn install")}</header>
 <section class="login"><div class="stack auth">${art}
 <h1>${profile ? "Профиль" : signup ? "Регистрация" : "Сообщения"}</h1>
 <form>${profile || signup ? '<label>Имя<input name="name" autocomplete="nickname" maxlength="36" placeholder="Как вас называть"></label>' : ""}
 <label>Ник<input required name="nick" autocomplete="username" autocapitalize="off" maxlength="24" pattern="[a-zA-Z][a-zA-Z0-9_]{2,23}" placeholder="Латиница, от 3 символов"></label>
 ${profile ? "" : `<label>Пароль<input required name="password" type="password" autocomplete="${signup ? "new" : "current"}-password" minlength="10" maxlength="128" placeholder="От 10 символов"></label>`}
 <button class="btn primary">${profile ? "Сохранить" : signup ? "Зарегистрироваться" : "Войти"}</button></form>
 <p class="error" role="alert"></p>
 ${profile ? logout : btn("switch", signup ? "Уже есть аккаунт? Войти" : "Создать аккаунт")}
 <div id="google"></div></div></section>`;
  bind("install", install);
  bind("switch", () => auth(false, !signup));
  form(async (data) => {
    const out = await request(
      profile ? "register" : signup ? "signup" : "login",
      data,
    );
    if (out.session) localStorage.setItem("ssait.chat.session", out.session);
    await sync();
  });
  if (!profile && googleId) {
    const init = () => {
      const g = window.google.accounts.id;
      g.initialize({
        client_id: googleId,
        callback: async ({ credential }) => {
          try {
            const out = await request("google", { credential });
            localStorage.setItem("ssait.chat.session", out.session);
            await sync();
          } catch (e) {
            err(e);
          }
        },
      });
      g.renderButton($("#google"), {
        theme: "outline",
        size: "large",
        locale: "ru",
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
document.addEventListener("click", async (e) => {
  if (!e.target.closest("#logout")) return;
  try {
    await request("logout");
  } finally {
    localStorage.removeItem("ssait.chat.session");
    location.reload();
  }
});
window.addEventListener("storage", (e) => {
  if (e.key === "ssait.chat.session") location.reload();
});
function shell() {
  root.innerHTML = `<div class="app"><aside>
 <div class="row">${logo}${btn("install", "Установить", "Download", "circle")}</div>
 <div class="row"><h1>Сообщения</h1>${btn("new", "Создать чат", "Plus", "circle accent")}</div>
 <input id="find" class="search" type="search" placeholder="Поиск по чатам" aria-label="Поиск по чатам">
 <div id="list"></div>
 <button class="profile" id="profile">${avatar(me)}${col(me.name, "@" + me.nick)}${icon("Settings2")}</button>
 <small id="status" hidden></small></aside><section class="thread"></section></div>`;
  $("#find").oninput = list;
  bind("new", newChat);
  bind("install", install);
  bind("profile", () => {
    pop(
      me.name,
      `<p>@${esc(me.nick)}</p>${btn("copy", "Скопировать ник", "Copy")}${btn("install2", "Установить", "Download")}<p class="muted">Сообщения хранятся на сервере. Сквозного шифрования нет.</p>${logout}`,
    );
    bind("copy", () => copy("@" + me.nick));
    bind("install2", install);
  });
  blank();
}
function blank() {
  $(".app").classList.remove("open");
  $(".thread").innerHTML =
    `<div class="blank">${art}<h2>${rooms.length ? "Выберите чат" : "Нет сообщений"}</h2>${btn("start", "Новый чат", "Plus", "btn primary")}</div>`;
  bind("start", newChat);
}
function newChat() {
  pop(
    "Новый чат",
    `<div class="stack menu">${btn("dm", "Написать по нику", "MessagesSquare")}${btn("create", "Создать сервер", "Plus")}${btn("join", "Войти по коду", "Link")}</div>`,
  );
  for (const [id, title, field, action, label] of [
    ["dm", "Личный чат", nickField, "direct", "Открыть чат"],
    [
      "create",
      "Новый сервер",
      '<label>Название<input name="title" maxlength="48" placeholder="Название группы" required></label><small>Доступ по коду. Участники видят всю историю сервера.</small>',
      "create",
      "Создать",
    ],
    [
      "join",
      "Войти на сервер",
      '<label>Код приглашения<input name="invite" autocapitalize="off" maxlength="20" required></label>',
      "join",
      "Войти",
    ],
  ]) {
    bind(id, () => {
      pop(
        title,
        `<form>${field}<button class="btn primary">${label}</button></form>`,
      );
      $("dialog input").focus();
      form(async (values) => {
        const r = await request(action, values);
        modal.close();
        $("#find").value = "";
        await openRoom(r.id);
        if (id === "create" && room()) info();
      });
    });
  }
}
function room() {
  return rooms.find((r) => r.id === active);
}
function list() {
  const q = $("#find").value.toLowerCase().trim();
  const shown = rooms.filter((r) =>
    (r.name + " @" + (r.nick || "")).toLowerCase().includes(q),
  );
  const body =
    shown
      .map(
        (r) =>
          `<button data-id="${r.id}" class="chat ${r.id === active ? "active" : ""}">${avatar(r)}${col(r.name, r.preview || (r.nick ? "@" + r.nick : "Сервер"))}${r.unread && r.id !== active ? '<i class="dot"></i>' : ""}</button>`,
      )
      .join("") ||
    `<div class="blank">${art}<h2>${q ? "Ничего не найдено" : "Чатов пока нет"}</h2>${btn("first", "Новый чат", "Plus", "btn primary")}</div>`;
  if ($("#list")._html === body) return;
  $("#list")._html = body;
  $("#list").innerHTML = body;
  bind("first", newChat);
  for (const b of document.querySelectorAll("[data-id]"))
    b.onclick = () => openRoom(+b.dataset.id);
}
async function copy(value) {
  try {
    await navigator.clipboard.writeText(value);
    modal.close();
    notice("Скопировано");
  } catch {
    pop("Скопируйте вручную", '<input readonly id="manual">');
    $("#manual").value = value;
    $("#manual").select();
  }
}
async function info() {
  const r = room();
  if (!r) return;
  if (r.nick) {
    pop(
      r.name,
      `<p>@${esc(r.nick)}</p>${btn("block", r.blocked ? "Разблокировать" : "Заблокировать", "Lock")}`,
    );
    bind("block", async () => {
      await request("block", { room: r.id, value: !r.blocked });
      modal.close();
      await sync();
    });
    return;
  }
  const { people } = await request("members", { room: r.id });
  if (active !== r.id) return;
  pop(
    r.name,
    `${r.invite ? `<small>Код приглашения</small><code>${esc(r.invite)}</code>${btn("copy", "Скопировать код", "Copy")}${btn("renew", "Сменить код", "RefreshCw")}` : btn("leave", "Покинуть сервер", "ArrowLeft")}
 <b>Участники · ${people.length}</b>${people.map((p) => `<p>${esc(p.name)} <small>@${esc(p.nick)}</small></p>`).join("")}`,
  );
  bind("copy", () => copy(r.invite));
  bind("renew", async () => {
    await request("renew", { room: r.id });
    await sync();
    await info();
  });
  bind("leave", async () => {
    await request("leave", { room: r.id });
    modal.close();
    back();
  });
}
function back() {
  active = null;
  version++;
  blank();
  list();
  sync();
}
async function openRoom(id) {
  active = id;
  limit = 60;
  last = "";
  version++;
  $(".app").classList.add("open");
  $(".thread").innerHTML =
    `<header>${btn("back", "Назад", "ArrowLeft", "circle back")}<button id="info" class="col">Подключение…</button>${btn("details", "Сведения", "Info", "circle")}</header>
 <div id="history"></div><form class="dock"><textarea id="write" rows="1" required maxlength="3000" aria-label="Сообщение" placeholder="Сообщение"></textarea><button disabled class="circle accent" aria-label="Отправить">${icon("ArrowUp")}</button></form>`;
  bind("back", back);
  bind("info", info);
  bind("details", info);
  const field = $("#write"),
    send = $(".dock button");
  field.value = drafts.get(id) || "";
  field.oninput = () => {
    drafts.set(id, field.value);
    field.style.height = "auto";
    field.style.height = field.scrollHeight + "px";
  };
  field.oninput();
  field.onkeydown = (e) => {
    if (
      e.key === "Enter" &&
      !e.shiftKey &&
      !e.isComposing &&
      !matchMedia("(pointer:coarse)").matches
    ) {
      e.preventDefault();
      $(".dock").requestSubmit();
    }
  };
  let busy = false,
    prev,
    nonce;
  $(".dock").onsubmit = async (e) => {
    e.preventDefault();
    if (!field.value.trim() || busy || send.disabled) return;
    const value = field.value;
    if (value !== prev) {
      nonce = crypto.randomUUID();
      prev = value;
    }
    busy = true;
    send.disabled = true;
    try {
      await request("send", { room: id, text: value, nonce });
      prev = null;
      if (field.value === value) {
        field.value = "";
        field.oninput();
      }
      if (active === id) {
        await sync(true);
        field.focus();
      }
    } catch (e) {
      err(e);
    } finally {
      busy = false;
      send.disabled = false;
    }
  };
  await sync(true);
}
function render(force) {
  const r = room();
  if (!r) return;
  $("#info").innerHTML = col(
    r.name,
    r.nick ? "@" + r.nick : "Участников: " + r.count,
  );
  $("#write").disabled = !!r.blocked;
  $("#write").placeholder = r.blocked
    ? "Пользователь заблокирован"
    : "Сообщение";
  $(".dock button").disabled = !!r.blocked;
  const h = $("#history"),
    token = chat.map((m) => m.id).join(",") + ":" + limit;
  if (last === token && !force) return;
  const end = force || h.scrollHeight - h.scrollTop - h.clientHeight < 110,
    old = h.scrollHeight;
  last = token;
  let day = "";
  h.innerHTML =
    (chat.length >= limit && limit < 500
      ? btn("older", "Ранее", "ArrowUp")
      : "") +
    chat
      .map((m) => {
        const d = new Date(m.created),
          str = d.toLocaleDateString("ru-RU", {
            year: "numeric",
            month: "long",
            day: "numeric",
          }),
          mine = m.sender === me.id;
        const mark = day === str ? "" : `<div class="day">${str}</div>`;
        day = str;
        return (
          mark +
          `<div class="bubble ${mine ? "mine" : ""}">${!r.nick && !mine ? "<b>@" + esc(m.nick) + "</b>" : ""}<p>${esc(m.body)}</p><small><time>${d.toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" })}</time>${mine ? `<button aria-label="Удалить сообщение" data-del="${m.id}">${icon("Ellipsis", 18)}</button>` : ""}</small></div>`
        );
      })
      .join("");
  if (!chat.length)
    h.innerHTML = '<div class="center muted">Сообщений пока нет</div>';
  if (end) h.scrollTop = h.scrollHeight;
  bind("older", async () => {
    limit = Math.min(500, limit + 60);
    await sync();
    h.scrollTop = h.scrollHeight - old;
  });
  for (const b of h.querySelectorAll("[data-del]"))
    b.onclick = () => {
      pop(
        "Удалить для всех?",
        btn("remove", "Удалить", "Trash2", "btn primary"),
      );
      bind("remove", async () => {
        await request("delete", { id: +b.dataset.del, room: r.id });
        modal.close();
        await sync();
      });
    };
}
async function sync(force = false) {
  const v = ++version;
  try {
    const out = await request("sync", {
      room: active,
      limit,
      seen: !document.hidden,
    });
    if (v !== version) return;
    if (out.login || out.register) {
      googleId = out.clientId || "";
      auth(out.register);
      return;
    }
    if (me && me.id !== out.user.id) {
      location.reload();
      return;
    }
    me = out.user;
    rooms = out.rooms;
    chat = out.chat;
    if (!loaded) {
      shell();
      loaded = true;
    }
    $("#status").hidden = true;
    list();
    if (active) render(force);
  } catch (e) {
    if (v !== version) return;
    if (!loaded) {
      root.innerHTML =
        '<div class="center stack"><h2>Нет подключения</h2>' +
        btn("retry", "Обновить", "RefreshCw") +
        "</div>";
      bind("retry", () => sync());
    } else if (e.status === 403 && active) {
      notice("Нет доступа");
      back();
    } else {
      $("#status").hidden = false;
      $("#status").textContent = "Нет связи. Переподключение…";
    }
  }
}
sync();
setInterval(() => {
  if (me && !document.hidden) sync();
}, 4000);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden && me) sync();
});
navigator.serviceWorker?.register("./sw.js").catch(() => {});
