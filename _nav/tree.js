/*
 * Дерево сторінок репо — єдине джерело для навігатора.
 *
 * Правила:
 * - Сюди потрапляють лише сторінки, які вже існують.
 * - Гілка чи розділ з'являється разом зі своєю першою сторінкою.
 * - path — шлях від кореня репо, без "./" на початку.
 *
 * Формат:
 *   { title: "Сторінка", path: "index.html" }                  — сторінка на верхньому рівні
 *   { branch: "Гілка", pages: [ ...сторінки ] }                 — гілка зі сторінками
 *   { section: "Група", pages: [ ...сторінки ] }                — розділ усередині гілки, без власної сторінки.
 *                                                                 У гілці «Екрани» розділи — це групи з реєстру sitemap.md
 *   { title: "Екран", path: "...", pages: [ ...вкладені ] }     — сторінка з вкладеними (наприклад, стани екрана)
 */
window.NAV_TREE = [
  { title: "Старт", path: "index.html" },
  { branch: "Дослідження", pages: [
    { title: "Ресерч", path: "research/research.html" },
    { title: "Конкуренти", path: "research/competitors.html" }
  ] },
  { branch: "Персони", pages: [
    { title: "Персони і jobs", path: "personas.html" }
  ] },
  { branch: "Структура", pages: [
    { title: "Карта, flows і трасування", path: "ia.html" }
  ] },
  { branch: "Екрани", pages: [
    { section: "Вибір", pages: [
      { title: "Дошка", path: "wireframes/board.html", pages: [
        { title: "Порожній", path: "wireframes/board-empty.html" },
        { title: "Помилка", path: "wireframes/board-error.html" },
        { title: "Завантаження", path: "wireframes/board-loading.html" }
      ] },
      { title: "Трійка", path: "wireframes/trio.html", pages: [
        { title: "Помилка", path: "wireframes/trio-error.html" },
        { title: "Завантаження", path: "wireframes/trio-loading.html" }
      ] },
      { title: "Варіант", path: "wireframes/variant.html", pages: [
        { title: "Помилка", path: "wireframes/variant-error.html" }
      ] }
    ] },
    { section: "Запис", pages: [
      { title: "Запис", path: "wireframes/capture.html", pages: [
        { title: "Помилка", path: "wireframes/capture-error.html" },
        { title: "Завантаження", path: "wireframes/capture-loading.html" },
        { title: "Успіх", path: "wireframes/capture-success.html" }
      ] },
      { title: "Дія", path: "wireframes/action.html", pages: [
        { title: "Помилка", path: "wireframes/action-error.html" }
      ] }
    ] },
    { section: "Прибране", pages: [
      { title: "Архів", path: "wireframes/archive.html" }
    ] },
    { section: "Дошка й дані", pages: [
      { title: "Резервна копія", path: "wireframes/backup.html" }
    ] }
  ] }
];
