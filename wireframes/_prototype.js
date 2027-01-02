/* Клікабельний прототип HobbyBoard. Правила — CLAUDE.md §11 і flows.md, тексти — з поекранних вайрфреймів.
   Стан: db (каталог, лежить у localStorage), nav (стос екранів), ui (повідомлення, дровер, тег).
   Після кожної дії екран малюється наново: render(). */
(() => {
  "use strict";

  const KEY = "hobbyboard-prototype";
  const device = document.getElementById("device");
  const $ = (id) => document.getElementById(id);

  // ---------- Дрібниці ----------
  const h = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const q = (s) => `«${h(s)}»`;
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const copy = (x) => JSON.parse(JSON.stringify(x));
  const shortLink = (s) => s.trim().replace(/^https?:\/\/(www\.)?/i, "").replace(/\/$/, "");
  const count = (n) => {
    const d = n % 10, t = n % 100;
    return `${n} ${d === 1 && t !== 11 ? "варіант" : d > 1 && d < 5 && (t < 12 || t > 14) ? "варіанти" : "варіантів"}`;
  };
  const shuffle = (list) => {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };

  // ---------- Дані: набір прикладів з _conventions.md, §5 ----------
  const emptyDb = () => ({ actions: [], variants: [], tags: [], list: "try", account: null, shown: {}, picked: null, fields: [] });

  function seedDb() {
    const db = emptyDb();
    db.list = "known";
    db.tags = [{ id: "home", name: "вдома" }, { id: "tired", name: "мало сил" }, { id: "kids", name: "з дітьми" }];
    const item = (id, name, extra) => ({ id, name, link: "", note: "", place: "", photos: 0, type: "multi", tags: [], status: "active", doneAt: 0, ...extra });
    const action = (id, name, group, extra) => db.actions.push(item(id, name, { group, sections: [], ...extra }));
    const variants = (actionId, type, rows) => rows.forEach(([name, tags = [], extra]) =>
      db.variants.push(item(`${actionId}-${db.variants.length}`, name, { actionId, type, tags, section: null, memo: "", memoPhotos: 0, ...extra })));

    action("cinema", "Кіно", "known", { tags: ["home", "tired"], sections: [{ id: "xmas", name: "Різдвяні" }, { id: "anime", name: "Аніме" }] });
    action("aquarelle", "Акварель", "known", { tags: ["home"], note: "Папір і фарби в нижній шухляді", link: "youtube.com/watch?v=…" });
    action("walk", "Прогулянка", "known", { tags: ["kids"] });
    action("reading", "Читання", "known", { tags: ["home", "tired"] });
    action("ceramics", "Кераміка", "try");
    action("games", "Настільні ігри", "try", { tags: ["home", "kids"] });
    action("arsenal", "Виставка в Мистецькому арсеналі", "try", { type: "once" });
    action("insta", "instagram.com/p/DH4mRt…", "try", { link: "instagram.com/p/DH4mRt…" });
    action("series", "Серіали", "known", { status: "archived" });
    action("box", "Бокс", "try", { status: "archived" });
    action("quest", "Квест-кімната", "try", { status: "archived" });
    action("concert", "Концерт у філармонії", "known", { type: "once", status: "done", doneAt: 5 });
    action("cheese", "Дегустація сирів", "try", { type: "once", status: "done", doneAt: 3 });

    variants("cinema", "once", [
      ["Амелі", ["home", "tired"], { link: "imdb.com/title/…", note: "Радила Оля, добре йде під плед і чай" }],
      ["Тіні забутих предків", ["home"]],
      ["Мої думки тихі", ["tired"]],
      ["Віднесені привидами", ["home"], { section: "anime" }],
      ['Готель "Ґранд Будапешт"', ["home"]],
      ["Паразити", [], { status: "done", doneAt: 4 }],
    ]);
    variants("walk", "multi", [["Ботанічний сад", ["kids"]], ["Труханів острів"]]);
    variants("reading", "once", [["Місто", ["home", "tired"]], ["Тигролови", ["home"]], ["Дюна", ["home"]], ["Сто років самотності", [], { status: "done", doneAt: 2 }]]);
    variants("games", "multi", [["Каркасон", ["home", "kids"]], ["Діксіт", ["home"]]]);
    variants("series", "once", [["Твін Пікс"], ["Чорнобиль"], ["Спіймати Кайдаша"], ["Шерлок", [], { status: "done", doneAt: 1 }]]);
    variants("quest", "once", [["Квест у підвалі"], ["Квест просто неба"]]);
    return db;
  }

  const isCatalog = (x) => x && ["actions", "variants", "tags"].every((k) => Array.isArray(x[k])) &&
    x.actions.every((a) => a && a.id && Array.isArray(a.tags) && Array.isArray(a.sections)) &&
    x.variants.every((v) => v && v.id && Array.isArray(v.tags) && x.actions.some((a) => a.id === v.actionId));

  function readDb() {
    try { const x = JSON.parse(localStorage.getItem(KEY)); if (isCatalog(x)) return { ...emptyDb(), ...x }; } catch { /* немає доступу або зіпсовано */ }
    return seedDb();
  }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch { /* приватний режим: дані лише до перезавантаження */ } };

  let db = readDb();
  let nav = [];
  let ui = {};
  let epoch = 0; // після скидання незавершені дії старого сеансу ігноруються

  // ---------- Запити до даних ----------
  const top = () => nav[nav.length - 1];
  const actionOf = (id) => db.actions.find((a) => a.id === id);
  const variantOf = (id) => db.variants.find((v) => v.id === id);
  const tagOf = (id) => db.tags.find((t) => t.id === id);
  const board = () => db.actions.filter((a) => a.status === "active");
  const underTag = (list) => (ui.tag ? list.filter((x) => x.tags.includes(ui.tag)) : list);
  const activeOf = (a) => db.variants.filter((v) => v.actionId === a.id && v.status === "active");
  // Якщо жоден варіант тегу не має, видно всі. Порожньо буває, лише коли тег увімкнули вже на Дії
  const visibleOf = (a, pickedHere) => {
    const all = activeOf(a), some = underTag(all);
    return some.length || pickedHere ? some : all;
  };
  const GROUPS = { known: "Перевірене", try: "Хочу спробувати" };
  const inGroup = (g) => (g === "known" ? "у «Перевіреному»" : "у «Хочу спробувати»");
  // Вибране: одна дія або варіант. Якщо воно вже не активне, рядка на Дошці немає
  const pickedItem = () => {
    const x = actionOf(db.picked) || variantOf(db.picked);
    const a = x && x.actionId ? actionOf(x.actionId) : x;
    return x && x.status === "active" && a && a.status === "active" ? x : null;
  };
  // Що логічно зробити з вибраним: разове — виконано, нове — сподобалось, решті нічого не треба
  const nextStep = (x) => (x.type === "once" ? ["done", "Виконано"] : !x.actionId && x.group === "try" ? ["known", "Сподобалось"] : null);
  const byNewestDone = (a, b) => b.doneAt - a.doneAt;
  const doneItems = () => [
    ...db.actions.filter((a) => a.status === "done"),
    ...db.variants.filter((v) => v.status === "done"),
  ].sort(byNewestDone);

  // Випадковість з пам'яттю: показане в останніх 3 виборах не повторюємо, бракуючі — з найдавніше показаних
  function pickThree(ids, memoryKey) {
    const m = (db.shown[memoryKey] ||= { n: 0, last: {} });
    const age = (id) => (id in m.last ? m.n - m.last[id] : Infinity);
    const mixed = shuffle(ids);
    const fresh = mixed.filter((id) => age(id) >= 3);
    const rest = mixed.filter((id) => age(id) < 3).sort((a, b) => age(b) - age(a));
    const picked = [...shuffle(fresh), ...rest].slice(0, 3);
    m.n++;
    picked.forEach((id) => { m.last[id] = m.n; });
    save();
    return picked;
  }

  // «Звідки»: "" — усі дії, "g:known" чи "g:try" — одна група, інакше — id дії
  const sourceGroup = (e) => (/^g:/.test(e.source || "") ? e.source.slice(2) : "");
  function ideaPool(e) {
    const a = actionOf(e.source), g = sourceGroup(e);
    return a ? visibleOf(a, e.pickedHere) : underTag(board().filter((x) => !g || x.group === g));
  }
  function collectIdeas(e) {
    const pool = ideaPool(e);
    if (actionOf(e.source)) return pickThree(pool.map((v) => v.id), e.source).map((id) => ({ variant: id }));
    return pickThree(pool.map((a) => a.id), "*").map((id) => {
      const inside = visibleOf(actionOf(id));
      return inside.length ? { variant: pickOne(inside, id) } : { action: id };
    });
  }
  const pickOne = (list) => list[Math.floor(Math.random() * list.length)].id;

  // ---------- Навігація й тривалі дії ----------
  const clearStep = () => { ui.message = null; ui.drawer = null; };
  function go(screen, params) { clearStep(); nav.push({ screen, ...params }); }
  function back() { clearStep(); if (nav.length > 1) nav.pop(); }
  function toBoard() { clearStep(); nav = [{ screen: "board" }]; }
  function showOnBoard(a) {
    toBoard();
    db.list = a.group;
    if (ui.tag && !a.tags.includes(ui.tag)) ui.tag = null; // інакше щойно перенесену дію не було б видно
  }

  const takeFail = () => { const on = $("fail").checked; $("fail").checked = false; return on; };
  const wait = (fn) => { const now = epoch; setTimeout(() => { if (now === epoch) { fn(); save(); render(); } }, $("slow").checked ? 4000 : 600); };

  /* Дія на екрані e. commit міняє дані й повертає повідомлення, leave — куди йти, якщо людина ще тут.
     «Назад» під час збереження нічого не скасовує: збій тоді видно там, де людина зараз (flows.md, правило 6). */
  function run(e, key, { commit, leave, quiet }) {
    clearStep();
    e.error = null;
    e.pending = key;
    e.retry = () => run(e, key, { commit, leave, quiet });
    wait(() => {
      const here = top() === e;
      e.pending = null;
      if (takeFail()) {
        e.error = key;
        if (!here && !quiet) ui.message = { title: "Не вдалося зберегти зміни", text: "Усе лишилось, як було.", retry: () => inBackground("Зберігаємо…", commit), close: true };
        return;
      }
      const message = commit && commit();
      if (here && leave) leave();
      if (message) ui.message = message;
    });
  }
  function inBackground(text, commit, failTitle = "Не вдалося зберегти зміни") {
    ui.message = { text, busy: true };
    wait(() => {
      if (takeFail()) ui.message = { title: failTitle, retry: () => inBackground(text, commit, failTitle), close: true };
      else ui.message = commit() || null;
    });
  }

  const load = (e) => run(e, "load", { quiet: true, commit: () => { e.ready = true; if (e.screen === "random") e.ideas = collectIdeas(e); } });
  function launch() { epoch++; ui = { tag: null, hintClosed: ui.hintClosed }; nav = [{ screen: "board" }]; load(top()); render(); }

  // «Повернути» одразу після дії: каталог стає точно таким, як був
  function undoable(text, change, restored) {
    const before = copy([db.actions, db.variants, db.tags, db.picked]);
    change();
    if (!pickedItem()) db.picked = null;
    return {
      text,
      undo: () => inBackground("Повертаємо…", () => {
        [db.actions, db.variants, db.tags, db.picked] = before;
        return { text: restored() };
      }, "Не вдалося повернути"),
    };
  }
  const toFront = (list, x) => { list.splice(list.indexOf(x), 1); list.unshift(x); };

  // ---------- Шматки розмітки ----------
  const attrs = (o) => Object.entries(o).map(([k, v]) => (v === false || v == null ? "" : ` ${k}="${v === true ? "" : h(v)}"`)).join("");
  const link = (act, label, o = {}) => (o.off
    ? `<a role="link" aria-disabled="true">${label}</a>`
    : `<a href="#" role="button" data-act="${act}"${attrs(o)}>${label}</a>`);
  const button = (act, label, o = {}) => `<button type="button" data-act="${act}"${attrs(o)}>${label}</button>`;
  const state = (role, ...rows) => `<div class="state" role="${role}">${rows.join("")}</div>`;
  const p = (s) => `<p>${s}</p>`;
  const strong = (s) => `<p><strong>${s}</strong></p>`;
  const photos = (n) => `<div class="photo">Фото</div>`.repeat(n || 0);
  const header = (left, title, aside = "") => `<header>${left}<h1>${title}</h1>${aside}</header>`;
  const backLink = (off) => link("back", "Назад", { off });

  const tagChip = (long) => {
    const t = tagOf(ui.tag);
    if (!t) return "";
    return `<a href="#" role="button" data-act="tag-off" aria-current="true" aria-label="${h(t.name)}, зняти тег">${long ? h(t.name) : `<span>${h(t.name)}</span>`} ×</a>`;
  };
  const tagFilter = () => (db.tags.length ? `<aside aria-label="Фільтр за тегом">${button("drawer", "Теги", { "data-name": "tags" })}${tagChip()}</aside>` : "");

  function message() {
    const m = ui.message;
    if (!m) return "";
    const rows = [m.title && strong(h(m.title)), m.text && p(h(m.text)),
      m.undo && link("message-undo", "Повернути"), m.retry && link("message-retry", "Спробувати ще раз"), m.close && link("message-close", "Закрити")];
    return `<div class="message" role="${m.title ? "alert" : "status"}">${rows.filter(Boolean).join("")}</div>`;
  }

  const MORE = [["done", "Виконано"], ["archive", "Архів"], ["tags", "Теги"], ["backup", "Резервна копія"], ["account", "Акаунт"], ["privacy", "Приватність"]];
  function tabbar(off) {
    const s = top().screen;
    const more = !["board", "random"].includes(s);
    return `<footer><nav aria-label="Головна навігація"><ul>
      <li>${link("tab-board", "Дошка", { off, "aria-current": s === "board" && "page" })}</li>
      <li>${link("tab-random", "Навмання", { off, "aria-current": s === "random" && "page" })}</li>
      <li>${button("drawer", "Ще", { "data-name": "more", disabled: !!off, "aria-current": more && "page" })}</li>
      <li>${link("capture", "Записати", { off })}</li>
    </ul></nav></footer>`;
  }

  // Головна кнопка картки: «Вибрати», а для вже вибраного — наступний крок
  function pickButton(x, off) {
    if (pickedItem() !== x) return link("pick", "Вибрати", { off });
    const next = nextStep(x);
    return next ? link("finish", next[1], { off }) : link("unpick", "Прибрати вибір", { off });
  }
  const pickError = (x) => state("alert", strong("Не вдалося зберегти вибір"), p(`${q(x.name)} лишається на місці.`), link("pick", "Спробувати ще раз"));
  function pickedRow() {
    const x = pickedItem(), next = x && nextStep(x);
    if (!x) return "";
    return `<section class="message picked" aria-label="Вибране">${link(x.actionId ? "open-variant" : "open-action", `Вибрано: ${q(x.name)}`, { "data-id": x.id })}
      <div class="actions">${next ? link("finish", next[1]) : ""}${next && next[0] === "known" ? link("finish", "В архів", { "data-to": "archive" }) : ""}${link("unpick", "Прибрати")}</div></section>`;
  }

  const actionCard = (a) => {
    const n = activeOf(a).length;
    return `<li><article>${link("open-action", `<h2>${h(a.name)}</h2>${n ? p(count(n)) : ""}`, { "data-id": a.id })}</article></li>`;
  };

  function details(e, x) {
    const section = (title, body) => `<section><h2>${title}</h2>${body}</section>`;
    let out = "";
    if (x.note) out += section("Нотатка", p(h(x.note)));
    if (x.link) {
      out += section("Посилання", link("open-link", h(shortLink(x.link)), { off: !!e.pending }) +
        (e.linkError ? '<p role="alert"><strong>Немає інтернету, посилання не відкрилось</strong></p>' : ""));
    }
    if (x.place) out += section("Локація", p(h(x.place)));
    if (x.photos) out += section("Фото", photos(x.photos));
    const tags = x.tags.map(tagOf).filter(Boolean);
    if (tags.length) out += section("Теги", `<ul class="tags">${tags.map((t) => `<li>${h(t.name)}</li>`).join("")}</ul>`);
    if (x.memo || x.memoPhotos) out += section("Рефлексія", (x.memo ? p(h(x.memo)) : "") + photos(x.memoPhotos));
    return out;
  }

  // ---------- Екрани ----------
  const screens = {
    board(e) {
      const all = board(), busy = e.pending || (ui.message && ui.message.busy);
      const stubs = `<ul aria-hidden="true">${'<li><span class="stub"></span></li>'.repeat(4)}</ul>`;
      const list = (group) => {
        if (busy) return stubs;
        if (e.error || !all.length || !underTag(all).length) return "";
        const own = all.filter((a) => a.group === group), shown = underTag(own);
        if (shown.length) return `<ul>${shown.map(actionCard).join("")}</ul>`;
        return p(own.length ? `З тегом ${q(tagOf(ui.tag).name)} тут дій немає.` : "Тут поки порожньо.");
      };
      let below = "";
      if (busy) below = state("status", p(e.pending ? "Відкриваємо дошку…" : h(ui.message.text)));
      else if (e.error) below = state("alert", strong("Не вдалося відкрити дошку"), link("retry", "Спробувати ще раз"), p("Якщо не допомогло, напиши людині, яка надіслала тобі посилання на HobbyBoard."));
      else if (!all.length) below = state("status", p("На дошці поки порожньо."), link("capture", "Записати"));
      else if (!underTag(all).length) below = state("status", p(`З тегом ${q(tagOf(ui.tag).name)} дій немає.`), link("tag-off", "Зняти тег"));
      const tab = (g, label) => `<label id="tab-${g}"><input type="radio" name="group" id="list-${g}" value="${g}"${db.list === g ? " checked" : ""}${e.error ? " disabled" : ""}>${label}</label>`;
      const ready = !busy && !e.error;
      return header("", "Дошка", ready ? tagFilter() : "") +
        `<main>${ready && !ui.message ? installHint(all.length) : ""}${busy ? "" : message()}${ready ? pickedRow() : ""}
        <div class="groups"><div class="tabs" role="radiogroup" aria-label="Список дій">${tab("known", "Перевірене")}${tab("try", "Хочу спробувати")}</div>
        <section aria-labelledby="tab-known">${list("known")}</section><section aria-labelledby="tab-try">${list("try")}</section>${below}</div></main>` + tabbar();
    },

    random(e) {
      const pool = ideaPool(e), source = actionOf(e.source), group = sourceGroup(e);
      const fromAction = nav.length > 1 && nav[nav.length - 2].screen === "action";
      const noneAtAll = !board().length;
      const aside = noneAtAll ? "" : `<aside aria-label="Звідки ідеї та увімкнений тег">${button("drawer", `Звідки: ${source ? h(source.name) : GROUPS[group] || "усі дії"}`, { "data-name": "source" })}${tagChip(true)}</aside>`;
      let body;
      if (e.pending || !(e.ideas || e.error)) body = `<ul aria-hidden="true">${'<li><span class="stub"></span></li>'.repeat(3)}</ul>` + state("status", p("Збираємо ідеї…"));
      else if (e.error) body = state("alert", strong("Не вдалося зібрати ідеї"), link("retry", "Спробувати ще раз"));
      else if (noneAtAll) body = state("status", p("Дій ще немає, вибирати нема з чого."), link("capture", "Записати"));
      else if (!pool.length) body = state("status", p(`З тегом ${q(tagOf(ui.tag).name)} ${source ? "варіантів" : group ? `${inGroup(group)} дій` : "дій"} немає.`), link("tag-off", "Зняти тег"));
      else body = `<ul>${e.ideas.map(({ action, variant }) => {
        const x = action ? actionOf(action) : variantOf(variant);
        if (!x || x.status !== "active") return "";
        const a = action ? x : actionOf(x.actionId);
        // Група й дія — лише те, чого ще не каже «Звідки»
        const where = source ? "" : [variant && `з ${q(a.name)}`, !group && GROUPS[a.group]].filter(Boolean).join(" · ");
        return `<li><article>${link(action ? "open-action" : "open-variant", `<h2>${h(x.name)}</h2>${where ? p(where) : ""}`, { "data-id": x.id })}</article></li>`;
      }).join("")}</ul>`;
      const more = e.ideas && !e.pending && !e.error && pool.length > 3;
      return header(fromAction ? backLink() : "", "Навмання") +
        `<main>${message()}${aside}<section class="trio" aria-label="Ідеї">${body}</section>${more ? `<div class="actions stack">${link("more-ideas", "Інші три")}</div>` : ""}</main>` + tabbar();
    },

    action(e) {
      const a = actionOf(e.id), all = activeOf(a), shown = visibleOf(a, e.pickedHere), off = !!e.pending;
      const row = (tag) => (v) => `<li><article>${link("open-variant", `<${tag}>${h(v.name)}</${tag}>`, { "data-id": v.id })}</article></li>`;
      let rows = "";
      if (all.length && shown.length) {
        const known = new Set(a.sections.map((s) => s.id));
        const loose = shown.filter((v) => !known.has(v.section));
        rows = `<section class="rows" aria-label="Варіанти">${loose.length ? `<ul>${loose.map(row("h2")).join("")}</ul>` : ""}${a.sections.map((s) => {
          const own = shown.filter((v) => v.section === s.id);
          return own.length ? `<details class="section" data-section="${h(s.id)}"${s.closed ? "" : " open"}><summary><h2>${h(s.name)}</h2><p>${count(own.length)}</p></summary><ul>${own.map(row("h3")).join("")}</ul></details>` : "";
        }).join("")}</section>`;
      }
      const PENDING = { try: "Переносимо в «хочу спробувати»…", known: "Переносимо в «перевірене»…", archive: "Переносимо в архів…", done: "Переносимо у «Виконано»…", into: "Переносимо як варіант…", section: "Створюємо розділ…" };
      const empty = all.length && !shown.length;
      const main = empty
        ? state("status", p(`З тегом ${q(tagOf(ui.tag).name)} варіантів немає.`), link("tag-off", "Зняти тег"))
        : `${rows}<article class="card"><p>${a.type === "once" ? "Одноразова" : "Багаторазова"}, ${inGroup(a.group)}</p>${details(e, a)}</article>
          ${e.error === "pick" ? pickError(a) : e.error === "section" ? state("alert", strong("Не вдалося створити розділ"), p("Варіанти лишились на місці."), link("retry", "Спробувати ще раз")) : e.error ? state("alert", strong("Не вдалося перенести"), p(`Дія ${q(a.name)} лишилась ${inGroup(a.group)}.`), link("retry", "Спробувати ще раз")) : ""}
          <div class="actions">${off ? `<div class="save wide"><p role="status">${PENDING[e.pending]}</p></div>` : ""}
            ${off ? "<button type=\"button\" disabled>Редагувати</button>" : link("edit", "Редагувати")}${button("drawer", "Перемістити", { "data-name": "move", disabled: off })}${all.length ? button("drawer", "Новий розділ", { "data-name": "section-new", disabled: off }) : ""}</div>`;
      return header(backLink(), h(a.name), all.length ? tagFilter() : "") + `<main>${message()}${main}</main>
        <footer><ul aria-label="Панель дії">${shown.length > 3 ? `<li>${link("random-here", "Навмання", { off })}</li>` : ""}<li>${link("add-variant", "Додати варіант", { off })}</li>${all.length ? "" : `<li>${pickButton(a, off)}</li>`}</ul></footer>`;
    },

    variant(e) {
      const v = variantOf(e.id), a = actionOf(v.actionId), off = !!e.pending;
      const PENDING = { done: "Переносимо у «Виконано»…", remove: "Прибираємо з дії…", section: "Переміщуємо в розділ…" };
      const act = (name, label) => (off ? `<button type="button" disabled>${label}</button>` : link(name, label));
      return header(backLink(), h(v.name)) + `<main>${message()}<article class="card">${details(e, v)}</article>
        ${off ? state("status", p(PENDING[e.pending])) : ""}
        ${e.error === "pick" ? pickError(v) : e.error ? state("alert", strong("Не вдалося перенести варіант"), p(`${q(v.name)} лишається на місці.`), link("retry", "Спробувати ще раз")) : ""}
        <div class="actions">${act("variant-remove", "Прибрати з дії")}${act("edit", "Редагувати")}${v.type === "once" && pickedItem() !== v ? act("variant-done", "Виконано") : ""}</div>
        ${a.sections.length ? `<div class="actions stack">${button("drawer", "Перемістити в розділ", { "data-name": "section-move", disabled: off })}</div>` : ""}</main>
        <footer><ul aria-label="Панель варіанта"><li>${pickButton(v, off)}</li></ul></footer>`;
    },

    capture(e) {
      const d = e.draft, off = e.pending === "save", a = actionOf(e.actionId);
      const bad = e.invalid ? ' aria-invalid="true"' : "";
      let problem = "", under = [link("save", "Зберегти")];
      if (off) under = ['<p role="status">Зберігаємо…</p>'];
      else if (e.error) {
        problem = `<div role="alert">${strong("На телефоні немає вільного місця")}${p("Запис не зберігся, але введене лишилось у полях. Звільни трохи місця й спробуй ще раз.")}</div>`;
        under = [button("copy-text", "Скопіювати текст"), link("save", "Спробувати ще раз")];
      }
      const title = e.title === "load" ? '<p role="status">Підтягуємо назву…</p>' : "";
      const titleError = e.title === "error" ? `<div role="alert">${strong("Не вдалося отримати назву")}${p("Посилання збережеться і без неї.")}</div>` : "";
      return header(link("capture-cancel", "Скасувати", { off }), "Запис") + `<main><form>
        ${a ? `<h2>Новий варіант для ${q(a.name)}</h2>` : ""}
        <div class="fields"><p>Досить назви або посилання.</p>${field("name", "Назва", d, off, bad)}${title}${field("link", "Посилання", d, off, bad + ' inputmode="url" autocapitalize="off"')}${titleError}
          ${e.invalid ? '<p role="alert"><strong>Додай назву або посилання</strong></p>' : ""}
          ${a ? "" : groupField(d, off)}${area("note", "Нотатка", d, off)}</div>
        ${Object.keys(EXTRA).filter((k) => db.fields.includes(k)).map((k) => `<div class="fields" id="extra-${k}">${EXTRA[k].draw(e, off)}</div>`).join("")}
        <div class="actions stack">${button("drawer", "Додатково", { "data-name": "extra", disabled: off })}</div>
      </form></main>
        <footer>${problem}<ul aria-label="Збереження">${under.map((x) => `<li>${x}</li>`).join("")}</ul></footer>`;
    },

    edit(e) {
      const d = e.draft, off = e.pending === "save", isVariant = e.kind === "variant";
      let extra = "";
      if (isVariant) extra = `<section class="fields"><h2>Рефлексія</h2>${area("memo", "Нотатка", d, off)}${photoField(e, "memoPhotos", off)}</section>`;
      else if (activeOf(actionOf(e.id)).length) extra = `<section class="fields"><h2>Розділи</h2>${d.sections.map((s) => button("drawer", h(s.name), { "data-name": "section", "data-id": s.id, disabled: off })).join("")}${button("drawer", "Новий розділ", { "data-name": "section-new", disabled: off })}</section>`;
      return header(button("edit-cancel", "Скасувати", { disabled: off }), "Редагування") + `<main><form><div class="fields">
        ${field("name", "Назва", d, off)}${field("link", "Посилання", d, off, ' inputmode="url" autocapitalize="off"')}${e.invalid ? '<p role="alert"><strong>Додай назву або посилання</strong></p>' : ""}
        ${area("note", "Нотатка", d, off)}${field("place", "Локація", d, off)}${photoField(e, "photos", off)}
        ${typeField(d, off, isVariant)}${tagField(d, off)}</div>${extra}</form></main>
        <footer>${e.error ? `<div role="alert">${strong("Не вдалося зберегти зміни")}${p("Введене лишилось у полях.")}</div>` : ""}
        <ul aria-label="Збереження"><li>${off ? '<p role="status">Зберігаємо зміни…</p>' : link("edit-save", e.error ? "Спробувати ще раз" : "Зберегти")}</li></ul></footer>`;
    },

    done: (e) => shelf(e, "Виконано", "Одноразові дії й варіанти після виконання. Повертаються туди, де були.", "У «Виконано» нічого немає", "Відкриваємо «Виконано»…", "Не вдалося відкрити «Виконано»",
      doneItems().map((x) => {
        if (!x.actionId) return [x, `Дія · повернеться в ${x.group === "known" ? "«перевірене»" : "«хочу спробувати»"}`];
        const a = actionOf(x.actionId);
        const along = { archived: ", разом з дією з архіву", done: ", разом з дією з «Виконано»" }[a.status] || "";
        return [x, `Варіант · повернеться в ${q(a.name)}${along}`];
      })),

    archive: (e) => shelf(e, "Архів", "Дії, виключені зі списку. Повертаються разом з варіантами туди, де були.", "В архіві нічого немає", "Відкриваємо архів…", "Не вдалося відкрити архів",
      db.actions.filter((a) => a.status === "archived").map((a) => {
        const n = activeOf(a).length;
        return [a, `Повернеться в ${a.group === "known" ? "«перевірене»" : "«хочу спробувати»"}${n ? ` · ${count(n)}` : ""}`];
      })),

    tags(e) {
      const broken = e.error === "load", off = !e.ready, saving = e.pending === "save";
      const error = (id) => (e.invalid && e.invalid.id === id ? `<p role="alert"><strong>${e.invalid.text}</strong></p>` : "");
      const row = (t) => `<li><article><h3>${h(t.name)}</h3><details data-tag="${h(t.id)}"${e.open === t.id ? " open" : ""}><summary>Змінити</summary><form>
        <div class="fields"><label for="tag-${h(t.id)}">Назва тегу</label><input id="tag-${h(t.id)}" type="text" value="${h(e.open === t.id && e.rename != null ? e.rename : t.name)}" data-rename autocomplete="off">${error(t.id)}
          <div>${button("tag-rename", "Зберегти", { "data-id": t.id })}</div></div>
        <div class="fields"><p>Тег зникне з дій і варіантів, самі вони лишаться.</p><div>${button("tag-delete", "Видалити", { "data-id": t.id })}</div></div></form></details></article></li>`;
      let list;
      if (broken) list = state("alert", strong("Не вдалося відкрити теги"), p("Спробуй ще раз або повернись пізніше."), link("retry", "Спробувати ще раз"));
      else if (off) list = state("status", p("Відкриваємо теги…"));
      else list = db.tags.length ? `<ul class="list">${db.tags.map(row).join("")}</ul>` : state("status", p("Тегів ще немає."));
      const saveError = e.error === "save" ? `<div class="message" role="alert">${strong("Не вдалося зберегти")}${p("Теги лишились, як були.")}${link("retry", "Спробувати ще раз")}</div>` : "";
      return header(backLink(), "Теги") + `<main class="blocks"><section><h2>Новий тег</h2><form><div class="fields"><label for="tag-new">Назва тегу</label>
        <input id="tag-new" type="text" autocomplete="off" value="${h(e.value)}" data-entry="value"${off ? " disabled" : ""}>${error("new")}</div>
        <div class="save">${off ? '<button type="button" disabled>Додати</button>' : link("tag-add", "Додати", { off: saving })}</div></form></section>
        ${saving ? '<p class="message" role="status">Зберігаємо…</p>' : saveError || message()}
        <section><h2>Твої теги</h2>${list}</section></main>` + tabbar();
    },

    backup(e) {
      const has = db.actions.length, off = !!e.pending, importing = e.pending === "import";
      const wide = (...x) => `<div class="actions stack">${x.join("")}</div>`;
      const FILE = "Файл з усіма діями, варіантами, тегами, нотатками й фото. Збережи його поза застосунком, наприклад у Файлах або на диску.";
      let out = has ? p(FILE) : state("status", p("Ще нема що зберігати."));
      if (has) {
        if (off) out += wide('<button type="button" disabled>Зберегти копію</button>') + (e.pending === "export" ? state("status", p("Готуємо файл…")) : "");
        else if (e.error === "export") out += state("alert", strong("Не вдалося створити файл"), p("На дошці все на місці."), link("export", "Спробувати ще раз"));
        else if (e.file) out += `<div class="message" role="status">${strong("Копія готова")}${p(h(e.file))}</div>` + wide(button("download", "Зберегти файл"), link("export-close", "Готово"));
        else out += wide(link("export", "Зберегти копію", { class: "main" }));
      }
      const pickFile = (label) => link("pick-file", label);
      let into = p(has ? "Файл замінить усе, що зараз на дошці. Якщо там уже є дії, спершу спитаємо." : "Дії, варіанти, теги, нотатки й фото з файлу з'являться на дошці.");
      if (off) into += wide('<button type="button" disabled>Вибрати файл</button>') + (importing ? state("status", p("Відновлюємо дошку… Вийти можна буде, щойно закінчимо.")) : e.pending === "check" ? state("status", p("Перевіряємо файл…")) : "");
      else if (e.error === "check") into += state("alert", strong("Цей файл не підійшов"), p("На дошці нічого не змінилось. Потрібен файл, збережений у HobbyBoard."), pickFile("Вибрати інший файл"));
      else if (e.error === "import") into += state("alert", strong("Не вдалося відновити дошку"), p("Дошка лишилась, як була."), link("retry", "Спробувати ще раз"));
      else if (e.found) into = `<div class="message ask" role="alert">${strong("Файл замінить усе, що зараз на дошці")}${db.account ? p("Дошка заміниться і в акаунті, і на інших твоїх пристроях.") : ""}${link("export", "Спершу зберегти копію")}${link("import", "Замінити")}${link("import-cancel", "Скасувати")}</div>`;
      else into += wide(pickFile("Вибрати файл"));
      return header(backLink(importing), "Резервна копія") + `<main class="blocks">${message()}<section><h2>Зберегти копію</h2>${out}</section><section><h2>Відновити з копії</h2>${into}</section>
        <section id="privacy"><h2>Приватність</h2>${p("Дошка зберігається на цьому пристрої. Без акаунта вона нікуди не надсилається. Якщо з телефоном щось станеться, зібране лишиться тільки в копії.")}
        ${p("З акаунтом на нашому сервері зберігаються твоя пошта й усе, що на дошці. Акаунт можна видалити разом з цими даними.")}${p("Анонімна аналітика рахує лише встановлення й відвідування. Хто ти і що на дошці, вона не знає.")}</section></main>` + tabbar(importing);
    },

    login(e) {
      const off = !!e.pending;
      const ERR = {
        mail: ["Це не схоже на адресу", "Перевір, чи немає помилки."],
        send: ["Не вдалося надіслати код", "Перевір інтернет. Пошта лишилась у полі."],
        code: ["Код не підійшов", "Перевір цифри або надішли новий код."],
        check: ["Не вдалося перевірити код", "Перевір інтернет. Код лишився в полі."],
      }[e.error];
      const error = ERR ? `<div role="alert">${strong(ERR[0])}${p(ERR[1])}</div>` : "";
      const isCode = e.stage === "code";
      const main = off ? `<p role="status">${e.pending === "send" ? "Надсилаємо код…" : "Перевіряємо код…"}</p>`
        : isCode ? link("check-code", e.error === "check" ? "Спробувати ще раз" : "Увійти")
        : link("send-code", e.error === "send" ? "Спробувати ще раз" : "Надіслати код");
      const form = isCode
        ? `<div class="fields"><p role="status">Код надіслано на ${h(e.mail)}. Якщо листа немає, перевір спам.</p><label for="code">Код з листа</label>
            <input id="code" type="text" inputmode="numeric" autocomplete="one-time-code" value="${h(e.code)}" data-entry="code"${off ? " readonly" : ""}>${error}</div>
          ${off ? "" : `<div class="actions stack">${link("send-code", "Надіслати новий код")}${link("change-mail", "Змінити пошту")}</div>`}`
        : `<div class="fields"><label for="mail">Пошта</label><input id="mail" type="email" autocomplete="email" value="${h(e.mail)}" data-entry="mail"${off ? " readonly" : ""}>${error}</div>`;
      return header(backLink(), "Вхід") + `<main>${message()}<p class="lead">Акаунт необов'язковий. З ним дошка є ще й на іншому твоєму пристрої. На нашому сервері зберігатимуться пошта й усе, що на дошці. Якщо в акаунті вже є дошка, вони об'єднаються.</p><form>${form}</form></main>
        <footer><ul aria-label="Вхід"><li>${main}</li></ul></footer>`;
    },

    account(e) {
      const off = !!e.pending;
      const wide = (x) => `<div class="actions stack">${x}</div>`;
      const act = (name, label) => wide(off ? `<button type="button" disabled>${label}</button>` : link("account-ask", label, { "data-ask": name }));
      let sync = p("Усе, що на дошці, збережено в акаунті.");
      if (e.pending === "sync") sync = state("status", p("Об'єднуємо дошку з акаунтом…"));
      else if (!db.account.synced) sync = state("alert", strong("Не вдалося синхронізувати"), p("Усе є на цьому пристрої. Коли з'явиться інтернет, спробуємо ще раз самі."), link("sync", "Спробувати ще раз"));
      else if (e.fresh) sync = `<div class="message" role="status">${strong("Дошку збережено в акаунті")}${p("Вона є і на цьому пристрої, і на сервері.")}</div>`;
      const leave = e.ask === "leave"
        ? `<div class="message ask" role="alert">${strong("Вийти з акаунта?")}${p("Дошка лишиться на цьому пристрої. Нові зміни більше не потраплятимуть в акаунт.")}${link("sign-out", "Вийти")}${link("account-ask", "Скасувати")}</div>`
        : p("Дошка лишиться на цьому пристрої.") + act("leave", "Вийти");
      const GONE = "Пошта й дошка зникнуть з нашого сервера. На цьому пристрої дошка лишиться.";
      let del = p(GONE);
      if (e.ask === "delete") del = `<div class="message ask" role="alert">${strong("Видалити акаунт назавжди?")}${p(GONE)}${link("account-delete", "Видалити акаунт")}${link("account-ask", "Скасувати")}</div>`;
      else if (e.error === "delete") del += state("alert", strong("Не вдалося видалити акаунт"), p("Нічого не змінилось. Перевір інтернет."), link("account-delete", "Спробувати ще раз"));
      else del += act("delete", "Видалити акаунт") + (e.pending === "delete" ? state("status", p("Видаляємо акаунт…")) : "");
      return header(backLink(), "Акаунт") + `<main class="blocks">${message()}<section><h2>Пошта</h2>${p(h(db.account.mail))}</section><section><h2>Синхронізація</h2>${sync}</section>
        <section><h2>Вийти</h2>${leave}</section><section><h2>Видалити акаунт</h2>${del}</section></main>` + tabbar();
    },
  };

  // Виконано й Архів: той самий список з «Повернути»
  function shelf(e, title, lead, emptyText, loading, failed, items) {
    let body;
    if (e.pending === "load") body = state("status", p(loading));
    else if (e.error === "load") body = state("alert", strong(failed), link("retry", "Спробувати ще раз"));
    else {
      const x = actionOf(e.item) || variantOf(e.item);
      let note = "";
      if (e.pending === "return") note = `<div class="message" role="status">${p(`Повертаємо ${q(x.name)}…`)}</div>`;
      else if (e.error === "return") note = `<div class="message" role="alert">${strong(`Не вдалося повернути ${q(x.name)}`)}${p(`${x.actionId ? "Варіант лишився" : "Дія лишилась"} ${e.screen === "done" ? "у «Виконано»" : "в архіві"}.`)}${link("retry", "Спробувати ще раз")}</div>`;
      body = note + (items.length
        ? `<ul class="list">${items.map(([y, where]) => `<li><article><h2 id="i-${h(y.id)}">${h(y.name)}</h2><p>${where}</p>${link("return", "Повернути", { "data-id": y.id, "aria-describedby": `i-${y.id}`, off: !!e.pending })}</article></li>`).join("")}</ul>`
        : state("status", p(emptyText)));
    }
    return header(backLink(), title) + `<main>${message()}<p class="lead">${lead}</p>${body}</main>` + tabbar();
  }

  function installHint(hasActions) {
    if (!$("browser").checked || ui.hintClosed) return "";
    return hasActions
      ? `<aside class="message hint" aria-label="Як встановити застосунок"><p>Хочеш HobbyBoard на початковому екрані? Там не буде дій, записаних у браузері, тому спершу збережи копію.</p>
        <div class="actions">${link("hint-copy", "Зберегти копію")}${link("hint-close", "Закрити")}<details><summary>Як встановити</summary><ol><li>Відкрий у Safari меню «Поділитись».</li><li>Вибери «На початковий екран».</li><li>Відкрий HobbyBoard з іконки й віднови дошку: «Ще» → «Резервна копія».</li></ol></details></div></aside>`
      : `<aside class="message hint" aria-label="Як встановити застосунок"><p>Спершу встанови HobbyBoard, а потім записуй. Встановлений застосунок не побачить того, що записано тут, у браузері.</p>
        <ol><li>Відкрий у Safari меню «Поділитись».</li><li>Вибери «На початковий екран».</li><li>Далі відкривай HobbyBoard з іконки.</li></ol>${link("hint-close", "Закрити")}</aside>`;
  }

  // ---------- Поля форм ----------
  const field = (key, label, d, off, more = "") => `<label for="f-${key}">${label}</label><input id="f-${key}" type="text" autocomplete="off" value="${h(d[key])}" data-draft="${key}"${off ? " readonly" : ""}${more}>`;
  const area = (key, label, d, off) => `<label for="f-${key}">${label}</label><textarea id="f-${key}" rows="3" data-draft="${key}"${off ? " readonly" : ""}>${h(d[key])}</textarea>`;
  const photoField = (e, key, off) => `<h3>Фото</h3>${photos(e.draft[key])}${e.photoError === key ? `<div role="alert">${strong("Фото не додалось")}${p("Решта збережеться і без нього.")}</div>` : ""}${button("photo", e.photoError === key ? "Додати інше фото" : "Додати фото", { "data-key": key, disabled: off })}`;
  const tagField = (d, off) => {
    const all = [...db.tags, ...d.newTags];
    return `<h3>Теги</h3>${all.length ? `<ul class="chips">${all.map((t) => `<li><label><input type="checkbox" id="t-${h(t.id)}" data-tag-pick="${h(t.id)}"${d.tags.includes(t.id) ? " checked" : ""}${off ? " disabled" : ""}>${h(t.name)}</label></li>`).join("")}</ul>` : ""}${button("drawer", "Новий тег", { "data-name": "tag-new", disabled: off })}`;
  };

  const typeField = (d, off, isVariant) => {
    const chip = (value, label) => `<li>${button("type", label, { "data-value": value, "aria-pressed": String(d.type === value), disabled: off })}</li>`;
    return `<h3>Тип</h3><ul class="chips">${isVariant ? chip("once", "одноразовий") + chip("multi", "багаторазовий") : chip("once", "одноразова") + chip("multi", "багаторазова")}</ul>`;
  };
  const groupField = (d, off) => `<h3 id="f-group">Куди записати</h3><ul class="chips" role="radiogroup" aria-labelledby="f-group">${["try", "known"].map((g) => `<li><label><input type="radio" name="draft-group" id="g-${g}" value="${g}" data-draft="group"${d.group === g ? " checked" : ""}${off ? " disabled" : ""}>${GROUPS[g]}</label></li>`).join("")}</ul>`;

  // Додаткові поля Запису: людина вмикає їх у дровері «Додатково», вибір лишається для наступних записів
  const EXTRA = {
    type: { name: "Тип", draw: (e, off) => typeField(e.draft, off, !!e.actionId), filled: (d) => d.type !== "multi" },
    tags: { name: "Теги", draw: (e, off) => tagField(e.draft, off), filled: (d) => d.tags.length > 0 },
    place: { name: "Локація", draw: (e, off) => field("place", "Локація", e.draft, off), filled: (d) => !!d.place.trim() },
    photo: { name: "Фото", draw: (e, off) => photoField(e, "photos", off), filled: (d) => d.photos > 0 },
  };

  // ---------- Дровер: один за раз, стоїть наприкінці рамки ----------
  const drawers = {
    tags: () => ["Теги", `<ul class="chips">${db.tags.map((t) => `<li>${link(ui.tag === t.id ? "tag-off" : "tag-on", h(t.name), { "data-id": t.id, "aria-current": ui.tag === t.id && "true" })}</li>`).join("")}</ul>`],
    more: () => {
      const s = top().screen;
      return ["Ще", `<ul class="menu">${MORE.map(([id, label]) => `<li>${link("more", label, { "data-id": id, "aria-current": s === id && "page" })}</li>`).join("")}</ul>`];
    },
    source: () => {
      const now = top().source || "";
      const menu = (list) => `<ul class="menu">${list.map((a) => `<li>${link("source", h(a.name), { "data-id": a.id, "aria-current": now === a.id && "true" })}</li>`).join("")}</ul>`;
      const groups = Object.keys(GROUPS).filter((g) => board().some((a) => a.group === g)).map((g) => ({ id: `g:${g}`, name: GROUPS[g] }));
      const own = board().filter((a) => activeOf(a).length);
      return ["Звідки брати ідеї", menu([{ id: "", name: "усі дії" }, ...groups]) + (own.length ? `<h3>Лише одна дія</h3>${menu(own)}` : "")];
    },
    move: () => {
      const a = actionOf(top().id), rows = [];
      const targets = board().filter((x) => x !== a);
      // Виконані варіанти теж належать дії, тому з ними вона варіантом не стає
      if (!db.variants.some((v) => v.actionId === a.id)) {
        rows.push(`<details class="step"><summary><span>Перенести в іншу дію як варіант</span><span>Назад</span></summary>${targets.length
          ? `<ul class="menu" aria-label="Куди перенести">${targets.map((x) => `<li>${link("move-into", h(x.name), { "data-id": x.id })}</li>`).join("")}</ul>`
          : state("status", p("Інших дій ще немає, тож переносити нема куди."))}</details>`);
      }
      if (a.type === "once") rows.push(link("move", "Виконано", { "data-to": "done" }));
      if (a.group === "try") rows.push(link("move", "Перенести в «перевірене»", { "data-to": "known" }));
      if (a.group === "known") rows.push(link("move", "Повернути в «хочу спробувати»", { "data-to": "try" }));
      rows.push(link("move", "В архів", { "data-to": "archive" }));
      return ["Перемістити", `<ul class="menu">${rows.map((r) => `<li>${r}</li>`).join("")}</ul>`];
    },
    "section-move": () => {
      const v = variantOf(top().id), a = actionOf(v.actionId);
      const now = a.sections.some((s) => s.id === v.section) ? v.section : "";
      return ["Перемістити в розділ", `<ul class="menu">${[{ id: "", name: "Без розділу" }, ...a.sections].map((s) => `<li>${link("section-set", h(s.name), { "data-id": s.id, "aria-current": s.id === now && "true" })}</li>`).join("")}</ul>`];
    },
    extra: () => {
      const d = top().draft, keys = Object.keys(EXTRA), stuck = keys.some((k) => db.fields.includes(k) && EXTRA[k].filled(d));
      return ["Додатково", `<ul class="chips">${keys.map((k) => `<li><label><input type="checkbox" id="x-${k}" data-field-pick="${k}"${db.fields.includes(k) ? " checked" : ""}${db.fields.includes(k) && EXTRA[k].filled(d) ? " disabled" : ""}>${EXTRA[k].name}</label></li>`).join("")}</ul>${stuck ? `<div class="fields">${p("Заповнені поля лишаються на екрані.")}</div>` : ""}`];
    },
    "tag-new": (d) => ["Новий тег", drawerField("Назва тегу", d) + `<div class="actions stack">${button("draft-tag", "Додати")}</div>`],
    "section-new": (d) => {
      // На Дії розділ зберігається одразу, у Редагуванні — разом з рештою змін
      const e = top(), a = actionOf(e.id), known = new Set((e.draft || a).sections.map((s) => s.id));
      const loose = activeOf(a).filter((v) => !known.has(e.draft ? e.draft.places[v.id] : v.section));
      return ["Новий розділ", drawerField("Назва розділу", d, loose.length ? `<h3>Що покласти</h3><ul class="chips">${loose.map((v) => `<li><label><input type="checkbox" id="s-${h(v.id)}" data-section-pick="${h(v.id)}"${d.picks.includes(v.id) ? " checked" : ""}>${h(v.name)}</label></li>`).join("")}</ul>` : "") +
        `<div class="actions stack">${button("section-add", "Додати")}</div>`];
    },
    section: (d) => [`Розділ ${q(top().draft.sections.find((s) => s.id === d.id).name)}`, drawerField("Назва розділу", d) +
      `<div class="actions stack">${button("section-rename", "Готово")}${button("section-delete", "Видалити розділ")}<p>Варіанти лишаться в дії.</p></div>`],
    leave: () => ["Не зберігати зміни?", `<div class="actions stack">${link("back", "Не зберігати")}${button("drawer-close", "Повернутись до редагування")}</div>`, true],
  };
  const drawerField = (label, d, more = "") => `<div class="fields"><label for="d-value">${label}</label><input id="d-value" type="text" autocomplete="off" autofocus value="${h(d.value)}" data-drawer>
    ${d.error ? `<div role="alert">${strong(d.error[0])}${d.error[1] ? p(d.error[1]) : ""}</div>` : ""}${more}</div>`;

  function drawer() {
    if (!ui.drawer) return "";
    const [title, body, noClose] = drawers[ui.drawer.name](ui.drawer);
    return `<div popover id="drawer" class="drawer" role="dialog" aria-labelledby="drawer-title"><header><h2 id="drawer-title">${title}</h2>${noClose ? "" : button("drawer-close", "Закрити")}</header>${body}</div>`;
  }

  // ---------- Малювання ----------
  const NAMES = { board: "Дошка", random: "Навмання", action: "Дія", variant: "Варіант", capture: "Запис", edit: "Редагування", done: "Виконано", archive: "Архів", tags: "Теги", backup: "Резервна копія", login: "Вхід", account: "Акаунт" };
  let drawn = null;

  // Картки дії чи варіанта, яких на Дошці вже немає, у стосі не лишаються
  const alive = (x) => {
    if (x.screen !== "action" && x.screen !== "variant" && !x.kind) return true;
    const item = x.screen === "variant" || x.kind === "variant" ? variantOf(x.id) : actionOf(x.id);
    return !!item && item.status === "active";
  };

  function render() {
    nav = nav.filter(alive);
    const e = top(), was = document.activeElement;
    const focus = was && was.id && device.contains(was) ? { id: was.id, from: was.selectionStart, to: was.selectionEnd } : null;
    const oldDrawer = $("drawer"), drawerScroll = oldDrawer ? oldDrawer.scrollTop : 0;
    if (drawn && drawn !== e) drawn.scroll = device.scrolled || 0;
    const scroll = drawn === e ? (device.querySelector("main") || {}).scrollTop : e.scroll;

    device.innerHTML = screens[e.screen](e) + drawer();
    const main = device.querySelector("main");
    main.scrollTop = scroll || 0;
    device.scrolled = main.scrollTop;
    main.addEventListener("scroll", () => { device.scrolled = main.scrollTop; }, { passive: true });
    if (ui.drawer) { $("drawer").showPopover(); $("drawer").scrollTop = drawerScroll; }

    const field = focus && $(focus.id);
    if (field && drawn === e && device.contains(field)) {
      field.focus({ preventScroll: true });
      if (focus.from != null) try { field.setSelectionRange(focus.from, focus.to); } catch { /* поле пошти виділення не має */ }
    }
    if (e.jump) { const target = $(e.jump); e.jump = null; if (target) target.scrollIntoView(); }
    if (e.focus) { const target = $(e.focus); e.focus = null; if (target) target.focus(); }
    drawn = e;
    $("screen-link").textContent = NAMES[e.screen];
    $("screen-link").href = `${e.screen}.html`;
  }
  const toTop = () => { const m = device.querySelector("main"); if (m) m.scrollTop = 0; };

  let outsideTimer;
  function outside(text) {
    $("outside").textContent = text;
    $("outside").hidden = false;
    const r = device.getBoundingClientRect();
    $("outside").style.left = `${r.left + r.width / 2}px`;
    clearTimeout(outsideTimer);
    outsideTimer = setTimeout(() => { $("outside").hidden = true; }, 4000);
  }

  // ---------- Дії ----------
  const blank = () => ({ name: "", link: "", note: "", place: "", photos: 0, type: "multi", tags: [], newTags: [] });
  const tagError = (name, except) => {
    if (!name) return ["Додай назву тегу"];
    const all = [...db.tags, ...((top().draft || {}).newTags || [])];
    return all.some((t) => t.id !== except && t.name.toLowerCase() === name.toLowerCase()) ? ["Такий тег уже є", "Вибери його серед тегів або зміни назву."] : null;
  };
  // Спільні поля Запису й Редагування. Якщо є лише посилання, воно стає назвою
  function content(d) {
    return { name: d.name.trim() || shortLink(d.link), link: d.link.trim(), note: d.note.trim(), place: d.place.trim(), photos: d.photos, type: d.type, tags: [...d.tags] };
  }
  const reloadIdeas = (e) => { e.ideas = null; load(e); };
  function setTag(id) {
    const e = top();
    ui.tag = id;
    ui.drawer = null;
    ui.message = null;
    e.pickedHere = e.screen === "action" && !!id;
    // З Навмання, відкритого з Дії, тег діє й на ній: там він уже не «увімкнений тут»
    if (!id) nav.forEach((x) => { x.pickedHere = false; });
    if (e.screen === "random") reloadIdeas(e);
  }

  // Перенесення дії й завершення варіанта: однакові з картки й з рядка «Вибрано»
  function moveAction(a, to) {
    const from = a.group;
    return undoable(
      { done: `«${a.name}» тепер у «Виконано».`, archive: `«${a.name}» тепер в архіві.`, known: `«${a.name}» тепер у «Перевіреному».`, try: `«${a.name}» тепер у «Хочу спробувати».` }[to],
      () => {
        if (to === "done") { a.status = "done"; a.doneAt = Date.now(); }
        else if (to === "archive") a.status = "archived";
        else { a.group = to; toFront(db.actions, a); if (to === "known" && db.picked === a.id) db.picked = null; }
      },
      () => { db.list = from; return `«${a.name}» знову ${inGroup(from).replace("у «П", "в «П")}.`; });
  }
  const finishVariant = (v) => undoable(`«${v.name}» тепер у «Виконано».`, () => { v.status = "done"; v.doneAt = Date.now(); }, () => `«${v.name}» знову в «${actionOf(v.actionId).name}».`);

  const acts = {
    back, retry: () => top().retry(),
    drawer: (d) => {
      const s = d.name === "section" && top().draft.sections.find((x) => x.id === d.id);
      ui.drawer = { name: d.name, id: d.id, value: s ? s.name : "", picks: [] };
    },
    "drawer-close": () => { ui.drawer = null; },
    "message-undo": () => ui.message.undo(),
    "message-retry": () => ui.message.retry(),
    "message-close": () => { ui.message = null; },

    "tab-board": () => { const was = top(); if (was.screen === "board") { ui.message = null; return; } toBoard(); },
    "tab-random": () => {
      const e = top();
      if (e.screen === "random" && !e.source) return;
      toBoard();
      go("random", { source: "" });
      load(top());
    },
    more: ({ id }) => {
      if (id === "privacy" && top().screen === "backup") { clearStep(); top().jump = "privacy"; return; }
      const screen = id === "privacy" ? "backup" : id === "account" && !db.account ? "login" : id;
      if (top().screen === screen) { ui.drawer = null; return; }
      go(screen, { value: "", mail: "", code: "", jump: id === "privacy" ? "privacy" : null });
      if (["done", "archive", "tags"].includes(screen)) load(top());
    },
    "tag-on": ({ id }) => setTag(id),
    "tag-off": () => setTag(null),

    // Навмання
    source: ({ id }) => { const e = top(); ui.drawer = null; if ((e.source || "") === id) return; e.source = id; e.pickedHere = false; reloadIdeas(e); },
    "more-ideas": () => { toTop(); load(top()); },
    "random-here": () => { const e = top(); go("random", { source: e.id, pickedHere: e.pickedHere }); load(top()); },

    // Дія й Варіант
    "open-action": ({ id }) => go("action", { id }),
    "open-variant": ({ id }) => go("variant", { id }),
    "open-link": () => {
      const e = top(), x = e.screen === "action" ? actionOf(e.id) : variantOf(e.id);
      ui.message = null;
      e.linkError = takeFail();
      if (e.linkError) return;
      const url = /^https?:\/\//i.test(x.link) ? x.link : `https://${x.link}`;
      if (!x.link.includes("…") && /^https?:\/\/[^\s/]+\.[^\s/]+/i.test(url)) window.open(url, "_blank", "noopener");
      else outside(`Поза застосунком: тут відкрився б сайт ${shortLink(x.link)}`);
    },
    move: ({ to }) => {
      const e = top(), a = actionOf(e.id);
      run(e, to, {
        commit: () => moveAction(a, to),
        leave: () => (to === "known" || to === "try" ? showOnBoard(a) : toBoard()),
      });
    },
    "move-into": ({ id }) => {
      const e = top(), a = actionOf(e.id), target = actionOf(id);
      run(e, "into", {
        commit: () => undoable(`«${a.name}» тепер варіант дії «${target.name}».`, () => {
          const { group, sections, ...rest } = a;
          db.actions.splice(db.actions.indexOf(a), 1);
          db.variants.unshift({ ...rest, actionId: id, section: null, memo: "", memoPhotos: 0 });
        }, () => { db.list = a.group; return `«${a.name}» знову ${inGroup(a.group).replace("у «П", "в «П")}.`; }),
        leave: () => showOnBoard(target),
      });
    },
    // Вибір: одразу на Дошку, вибране завжди одне
    pick: () => {
      const e = top();
      ui.message = null;
      if (takeFail()) { e.error = "pick"; return; }
      e.error = null;
      db.picked = e.id;
      toBoard();
    },
    unpick: () => { db.picked = null; ui.message = null; },
    finish: (d) => {
      const x = pickedItem(), to = d.to || nextStep(x)[0];
      if (top().screen !== "board") { if (x.actionId) acts["variant-done"](); else acts.move({ to }); return; }
      inBackground({ done: "Переносимо у «Виконано»…", known: "Переносимо в «перевірене»…", archive: "Переносимо в архів…" }[to], () => {
        if (x.actionId) return finishVariant(x);
        const done = moveAction(x, to);
        if (to === "known" && top().screen === "board") showOnBoard(x);
        return done;
      });
    },
    "variant-done": () => {
      const e = top(), v = variantOf(e.id);
      run(e, "done", { leave: toBoard, commit: () => finishVariant(v) });
    },
    "variant-remove": () => {
      const e = top(), v = variantOf(e.id), name = actionOf(v.actionId).name;
      run(e, "remove", { leave: toBoard, commit: () => undoable(`«${v.name}» прибрано з дії «${name}». Це була єдина дія з цим варіантом, тому повернути його можна лише зараз.`, () => db.variants.splice(db.variants.indexOf(v), 1), () => `«${v.name}» знову в «${name}».`) });
    },
    "section-set": ({ id }) => {
      const e = top(), v = variantOf(e.id), s = actionOf(v.actionId).sections.find((x) => x.id === id);
      if ((s ? s.id : null) === v.section) { ui.drawer = null; return; }
      run(e, "section", { commit: () => { v.section = s ? s.id : null; return { text: s ? `«${v.name}» тепер у розділі «${s.name}».` : `«${v.name}» тепер без розділу.` }; } });
    },

    // Запис
    capture: () => { toBoard(); go("capture", { draft: { ...blank(), group: "try" }, focus: "f-name" }); },
    "add-variant": () => go("capture", { draft: blank(), actionId: top().id, focus: "f-name" }),
    "capture-cancel": back,
    "copy-text": () => {
      const d = top().draft;
      const text = [d.name, d.link, d.note].filter(Boolean).join("\n");
      (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).then(() => outside("Текст скопійовано."), () => outside("Браузер не дав скопіювати текст."));
    },
    save: () => {
      const e = top(), d = e.draft;
      e.invalid = !d.name.trim() && !d.link.trim();
      if (e.invalid) { e.error = null; e.focus = "f-name"; return; }
      e.title = null;
      let made;
      run(e, "save", {
        commit: () => {
          db.tags.push(...d.newTags);
          made = { id: uid(), ...content(d), status: "active", doneAt: 0 };
          if (e.actionId) {
            db.variants.unshift(Object.assign(made, { actionId: e.actionId, section: null, memo: "", memoPhotos: 0 }));
            return { text: `Варіант «${made.name}» додано.` };
          }
          db.actions.unshift(Object.assign(made, { group: d.group, sections: [] }));
          return { text: `Записано: «${made.name}» тепер ${inGroup(made.group)}.` };
        },
        leave: () => {
          if (!e.actionId) return showOnBoard(made);
          back();
          top().scroll = 0;
          if (ui.tag && !made.tags.includes(ui.tag)) { ui.tag = null; top().pickedHere = false; }
        },
      });
    },
    photo: ({ key }) => { const e = top(); if (takeFail()) e.photoError = key; else { e.photoError = null; e.draft[key]++; } },
    type: ({ value }) => { top().draft.type = value; },
    "draft-tag": () => {
      const d = top().draft, name = ui.drawer.value.trim();
      ui.drawer.error = tagError(name);
      if (ui.drawer.error) return;
      const t = { id: uid(), name };
      d.newTags.push(t);
      d.tags.push(t.id);
      ui.drawer = null;
    },

    // Редагування
    edit: () => {
      const from = top(), isVariant = from.screen === "variant", x = isVariant ? variantOf(from.id) : actionOf(from.id);
      const draft = { ...blank(), ...copy(x), newTags: [] };
      if (!isVariant) draft.places = Object.fromEntries(activeOf(x).map((v) => [v.id, v.section]));
      go("edit", { id: x.id, kind: from.screen, draft, before: JSON.stringify(draft) });
    },
    "edit-cancel": () => { const e = top(); if (JSON.stringify(e.draft) === e.before) back(); else ui.drawer = { name: "leave" }; },
    "edit-save": () => {
      const e = top(), d = e.draft;
      e.invalid = !d.name.trim() && !d.link.trim();
      if (e.invalid) { e.error = null; e.focus = "f-name"; return; }
      run(e, "save", {
        commit: () => {
          db.tags.push(...d.newTags);
          const x = e.kind === "variant" ? variantOf(e.id) : actionOf(e.id);
          if (!x) return;
          Object.assign(x, content(d));
          if (e.kind === "variant") Object.assign(x, { memo: d.memo.trim(), memoPhotos: d.memoPhotos });
          else {
            x.sections = d.sections;
            db.variants.forEach((v) => { if (v.id in d.places) v.section = d.places[v.id]; });
          }
        },
        leave: () => { back(); top().linkError = false; },
      });
    },
    "section-add": () => {
      const e = top(), d = e.draft, name = ui.drawer.value.trim(), picks = ui.drawer.picks;
      if (!name) { ui.drawer.error = ["Додай назву розділу"]; return; }
      const id = uid();
      if (!d) {
        run(e, "section", { commit: () => {
          const a = actionOf(e.id);
          if (!a) return;
          a.sections.push({ id, name });
          db.variants.forEach((v) => { if (picks.includes(v.id)) v.section = id; });
          return { text: `Розділ «${name}» створено.${picks.length ? "" : " У списку він з'явиться, коли в ньому буде варіант."}` };
        } });
        return;
      }
      d.sections.push({ id, name });
      picks.forEach((v) => { d.places[v] = id; });
      ui.drawer = null;
    },
    "section-rename": () => {
      const name = ui.drawer.value.trim();
      if (!name) { ui.drawer.error = ["Додай назву розділу"]; return; }
      top().draft.sections.find((s) => s.id === ui.drawer.id).name = name;
      ui.drawer = null;
    },
    "section-delete": () => {
      const d = top().draft, id = ui.drawer.id;
      d.sections = d.sections.filter((s) => s.id !== id);
      Object.keys(d.places).forEach((v) => { if (d.places[v] === id) d.places[v] = null; });
      ui.drawer = null;
    },

    // Виконано й Архів
    return: ({ id }) => {
      const e = top(), x = actionOf(id) || variantOf(id), a = x.actionId ? actionOf(x.actionId) : x;
      const was = a.status;
      e.item = id;
      toTop();
      run(e, "return", {
        commit: () => {
          x.status = a.status = "active";
          if (was !== "active") toFront(db.actions, a);
          const where = a.group === "known" ? "«Перевіреному»" : "«Хочу спробувати»";
          const group = a.group === "known" ? "«Перевірене»" : "«Хочу спробувати»";
          if (x === a) return { text: `«${a.name}» знову ${a.group === "known" ? "в" : "у"} ${where}${was === "archived" && activeOf(a).length ? ", разом з варіантами" : ""}.` };
          return { text: `«${x.name}» знову в «${a.name}».${was === "active" ? "" : ` Дію повернено ${was === "archived" ? "з архіву" : "з «Виконано»"} в ${group}.`}` };
        },
        leave: () => showOnBoard(a),
      });
    },

    // Теги
    "tag-add": () => {
      const e = top(), name = e.value.trim(), bad = tagError(name);
      e.invalid = bad && { id: "new", text: bad[0] };
      if (bad) { e.error = null; e.focus = "tag-new"; return; }
      run(e, "save", { commit: () => { db.tags.unshift({ id: uid(), name }); e.value = ""; return { text: `Додано тег «${name}».` }; } });
    },
    "tag-rename": ({ id }) => {
      const e = top(), t = tagOf(id), name = (e.open === id && e.rename != null ? e.rename : t.name).trim(), bad = tagError(name, id);
      e.open = id;
      e.invalid = bad && { id, text: bad[0] };
      if (bad) { e.rename = name; return; }
      const close = () => { e.open = e.rename = null; };
      if (name === t.name) { close(); return; }
      run(e, "save", { commit: () => { t.name = name; close(); return { text: `Перейменовано. Тепер тег називається «${name}».` }; } });
    },
    "tag-delete": ({ id }) => {
      const e = top(), t = tagOf(id);
      e.invalid = null;
      run(e, "save", {
        commit: () => undoable(`Тег «${t.name}» видалено. Дії й варіанти, де він був, лишились.`, () => {
          db.tags = db.tags.filter((x) => x !== t);
          [...db.actions, ...db.variants].forEach((x) => { x.tags = x.tags.filter((y) => y !== id); });
          if (ui.tag === id) ui.tag = null;
          e.open = e.rename = null;
        }, () => `Тег «${t.name}» знову на місці, у тих самих діях і варіантах.`),
      });
    },

    // Резервна копія
    export: () => { const e = top(); e.found = null; e.file = null; run(e, "export", { quiet: true, commit: () => { e.file = `hobbyboard-${new Date().toLocaleDateString("sv")}.json`; } }); },
    "export-close": () => { top().file = null; },
    download: () => {
      const { actions, variants, tags } = db;
      const url = URL.createObjectURL(new Blob([JSON.stringify({ app: "HobbyBoard", actions, variants, tags }, null, 2)], { type: "application/json" }));
      Object.assign(document.createElement("a"), { href: url, download: top().file }).click();
      setTimeout(() => URL.revokeObjectURL(url), 10000);
    },
    "pick-file": () => { $("file").value = ""; $("file").click(); },
    "import-cancel": () => { top().found = null; },
    import: () => startImport(top()),

    // Вхід і Акаунт
    "send-code": () => {
      const e = top();
      e.mail = e.mail.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e.mail)) { e.error = "mail"; e.focus = "mail"; return; }
      run(e, "send", { quiet: true, commit: () => { e.stage = "code"; e.code = ""; e.focus = "code"; } });
    },
    "change-mail": () => { const e = top(); e.stage = "mail"; e.error = null; e.focus = "mail"; },
    "check-code": () => {
      const e = top();
      if (!/^\d{6}$/.test(e.code.replace(/\s/g, ""))) { e.error = "code"; e.focus = "code"; return; }
      run(e, "check", { quiet: true, commit: () => { db.account = { mail: e.mail, synced: false }; }, leave: () => { nav[nav.length - 1] = { screen: "account" }; acts.sync(); } });
    },
    sync: () => { const e = top(); run(e, "sync", { quiet: true, commit: () => { if (db.account) db.account.synced = true; e.fresh = true; } }); },
    "account-ask": ({ ask }) => { const e = top(); e.ask = ask; e.error = null; },
    "sign-out": () => { db.account = null; toBoard(); ui.message = { text: "Вихід виконано. Дошка лишилась на цьому пристрої." }; },
    "account-delete": () => {
      const e = top();
      e.ask = null;
      run(e, "delete", { commit: () => { db.account = null; nav = nav.filter((x) => x.screen !== "account" || x === e); return { text: "Акаунт видалено. Дошка лишилась на цьому пристрої." }; }, leave: toBoard });
    },

    "hint-copy": () => go("backup"),
    "hint-close": () => { ui.hintClosed = true; },
  };

  function startImport(e) {
    const data = e.found;
    run(e, "import", {
      commit: () => {
        Object.assign(db, { actions: data.actions, variants: data.variants, tags: data.tags, shown: {}, picked: null });
        ui.tag = null;
        return { text: "Каталог відновлено з копії." };
      },
      leave: toBoard,
    });
    e.found = null;
  }

  // ---------- Події ----------
  device.addEventListener("click", (ev) => {
    const el = ev.target.closest("[data-act]");
    if (ev.target.closest("a")) ev.preventDefault();
    if (!el || el.disabled) return;
    acts[el.dataset.act](el.dataset);
    save();
    render();
  });
  device.addEventListener("submit", (ev) => ev.preventDefault());
  device.addEventListener("keydown", (ev) => {
    if (ev.key === " " && ev.target.matches("a[role=button]")) { ev.preventDefault(); ev.target.click(); }
    if (ev.key !== "Enter" || !ev.target.matches("input[type=text], input[type=email]")) return;
    // «Готово» на клавіатурі телефона — те саме, що головна кнопка форми
    const scope = ev.target.closest(".drawer") || ev.target.closest("form") || device;
    const main = scope.querySelector(".drawer .actions [data-act], .save [data-act], [data-act=tag-rename]") ||
      (ev.target.closest("main form") && device.querySelector("footer > ul > li:last-child [data-act]"));
    ev.preventDefault();
    if (main) main.click();
  });

  let titleTimer;
  function askTitle(e) {
    clearTimeout(titleTimer);
    const service = (e.draft.link.match(/(youtube\.com|youtu\.be|vimeo\.com|spotify\.com)\/\S+/i) || [])[1];
    if (!service || e.draft.name.trim() || e.asked === e.draft.link) return;
    titleTimer = setTimeout(() => {
      if (top() !== e || e.pending) return;
      const asked = e.asked = e.draft.link;
      e.title = "load";
      render();
      wait(() => {
        if (e.draft.link !== asked || e.title !== "load") return;
        if (takeFail()) { e.title = "error"; return; }
        e.title = null;
        if (!e.draft.name.trim()) e.draft.name = `Назва з ${/vimeo/i.test(service) ? "Vimeo" : /spotify/i.test(service) ? "Spotify" : "YouTube"}`;
      });
    }, 500);
  }

  device.addEventListener("input", (ev) => {
    const el = ev.target, d = el.dataset, e = top();
    const flip = (list, id) => { const i = list.indexOf(id); if (el.checked && i < 0) list.push(id); if (!el.checked && i >= 0) list.splice(i, 1); };
    if (d.draft) { e.draft[d.draft] = el.value; if (d.draft === "link" && e.screen === "capture") askTitle(e); }
    else if (d.entry) e[d.entry] = el.value;
    else if (d.tagPick) flip(e.draft.tags, d.tagPick);
    else if (d.fieldPick) { flip(db.fields, d.fieldPick); if (el.checked) e.jump = `extra-${d.fieldPick}`; save(); render(); }
    else if (d.sectionPick) flip(ui.drawer.picks, d.sectionPick);
    else if ("drawer" in d) ui.drawer.value = el.value;
    else if ("rename" in d) e.rename = el.value;
    else if (el.name === "group") { db.list = el.value; save(); }
  });

  // toggle не спливає, тому ловимо на спуску
  device.addEventListener("toggle", (ev) => {
    const el = ev.target;
    if (!el.isConnected) return;
    if (el.id === "drawer") { if (ev.newState === "closed") ui.drawer = null; return; }
    if (el.dataset.section) { const s = actionOf(top().id).sections.find((x) => x.id === el.dataset.section); if (s) { s.closed = !el.open; save(); } }
    if (el.dataset.tag) {
      const e = top(), id = el.dataset.tag;
      if (el.open && e.open !== id) { e.open = id; e.rename = null; e.invalid = null; render(); }
      else if (!el.open && e.open === id) { e.open = e.rename = null; }
    }
  }, true);

  $("file").addEventListener("change", async () => {
    const e = top(), file = $("file").files[0];
    if (!file || e.screen !== "backup") return;
    let data = null;
    try { data = JSON.parse(await file.text()); } catch { /* не JSON */ }
    e.file = null;
    e.found = null;
    run(e, "check", { quiet: true, commit: () => {
      if (!isCatalog(data)) { e.error = "check"; return; }
      e.found = data;
    }, leave: () => { if (e.found && !db.actions.length) startImport(e); } });
    render();
  });

  document.querySelector(".panel").addEventListener("click", (ev) => {
    const what = ev.target.dataset.panel;
    if (!what) return;
    if (what !== "launch") { db = what === "seed" ? seedDb() : emptyDb(); ui.hintClosed = false; save(); }
    if (phone.matches) $("panel").open = false;
    launch();
  });
  $("browser").addEventListener("change", () => { ui.hintClosed = false; render(); });

  const phone = matchMedia("(max-width: 720px)");
  const fitPanel = () => { $("panel").open = !phone.matches; };
  phone.addEventListener("change", fitPanel);
  fitPanel();

  launch();
})();
