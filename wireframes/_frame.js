/* Дровер вайрфреймів. Відкриває й закриває його браузер (popover), тут лише дрібниці. Правила — _conventions.md, §4. */
(() => {
  // Адреса з #id відкриває свій дровер: board.html#drawer-tags. data-open — стан, у якому дровер уже відкрито.
  const open = () => {
    const id = location.hash.slice(1);
    // data-check — поле «Додатково», яке за цією адресою вже ввімкнено: capture.html#extra
    if (id) document.querySelectorAll(`[data-check="${CSS.escape(id)}"]`).forEach((x) => { x.checked = true; });
    const drawer = document.querySelector(`[popover][data-open="${CSS.escape(id)}"]`) || (id && document.getElementById(id));
    if (drawer && drawer.matches("[popover]:not(:popover-open)")) drawer.showPopover();
  };
  addEventListener("hashchange", open);
  open();

  // Вибір у дровері закриває його, навіть коли посилання веде на цю саму сторінку.
  document.addEventListener("click", (e) => {
    const link = e.target.closest("[popover] a");
    if (link) link.closest("[popover]").hidePopover();
  });

  // Закритий дровер наступного разу починається з першого кроку.
  document.addEventListener("toggle", (e) => {
    if (e.target.matches("[popover]") && e.newState === "closed")
      e.target.querySelectorAll("details").forEach((d) => { d.open = false; });
  }, true);
})();
