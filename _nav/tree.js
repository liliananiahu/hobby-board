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
  { branch: "Прототип", pages: [
    { title: "Клікабельний прототип", path: "wireframes/prototype.html" }
  ] },
  { branch: "Екрани", pages: [
    { section: "Вибір", pages: [
      { title: "Дошка", path: "wireframes/board.html", pages: [
        { title: "Порожній", path: "wireframes/board-empty.html" },
        { title: "Помилка", path: "wireframes/board-error.html" },
        { title: "Завантаження", path: "wireframes/board-loading.html" }
      ] },
      { title: "Навмання", path: "wireframes/random.html", pages: [
        { title: "Порожній", path: "wireframes/random-empty.html" },
        { title: "Помилка", path: "wireframes/random-error.html" },
        { title: "Завантаження", path: "wireframes/random-loading.html" }
      ] },
      { title: "Дія", path: "wireframes/action.html", pages: [
        { title: "Порожній", path: "wireframes/action-empty.html" },
        { title: "Помилка", path: "wireframes/action-error.html" },
        { title: "Завантаження", path: "wireframes/action-loading.html" },
        { title: "Успіх", path: "wireframes/action-success.html" }
      ] },
      { title: "Варіант", path: "wireframes/variant.html", pages: [
        { title: "Помилка", path: "wireframes/variant-error.html" },
        { title: "Завантаження", path: "wireframes/variant-loading.html" },
        { title: "Успіх", path: "wireframes/variant-success.html" }
      ] }
    ] },
    { section: "Запис", pages: [
      { title: "Запис", path: "wireframes/capture.html", pages: [
        { title: "Помилка", path: "wireframes/capture-error.html" },
        { title: "Завантаження", path: "wireframes/capture-loading.html" },
        { title: "Успіх", path: "wireframes/capture-success.html" }
      ] },
      { title: "Редагування", path: "wireframes/edit.html", pages: [
        { title: "Помилка", path: "wireframes/edit-error.html" },
        { title: "Завантаження", path: "wireframes/edit-loading.html" }
      ] }
    ] },
    { section: "Прибране", pages: [
      { title: "Виконано", path: "wireframes/done.html", pages: [
        { title: "Порожній", path: "wireframes/done-empty.html" },
        { title: "Помилка", path: "wireframes/done-error.html" },
        { title: "Завантаження", path: "wireframes/done-loading.html" },
        { title: "Успіх", path: "wireframes/done-success.html" }
      ] },
      { title: "Архів", path: "wireframes/archive.html", pages: [
        { title: "Порожній", path: "wireframes/archive-empty.html" },
        { title: "Помилка", path: "wireframes/archive-error.html" },
        { title: "Завантаження", path: "wireframes/archive-loading.html" },
        { title: "Успіх", path: "wireframes/archive-success.html" }
      ] }
    ] },
    { section: "Дошка й дані", pages: [
      { title: "Теги", path: "wireframes/tags.html", pages: [
        { title: "Порожній", path: "wireframes/tags-empty.html" },
        { title: "Помилка", path: "wireframes/tags-error.html" },
        { title: "Завантаження", path: "wireframes/tags-loading.html" },
        { title: "Успіх", path: "wireframes/tags-success.html" }
      ] },
      { title: "Резервна копія", path: "wireframes/backup.html", pages: [
        { title: "Порожній", path: "wireframes/backup-empty.html" },
        { title: "Помилка", path: "wireframes/backup-error.html" },
        { title: "Завантаження", path: "wireframes/backup-loading.html" },
        { title: "Успіх", path: "wireframes/backup-success.html" }
      ] },
      { title: "Вхід", path: "wireframes/login.html", pages: [
        { title: "Помилка", path: "wireframes/login-error.html" },
        { title: "Завантаження", path: "wireframes/login-loading.html" },
        { title: "Успіх", path: "wireframes/login-success.html" }
      ] },
      { title: "Акаунт", path: "wireframes/account.html", pages: [
        { title: "Помилка", path: "wireframes/account-error.html" },
        { title: "Завантаження", path: "wireframes/account-loading.html" },
        { title: "Успіх", path: "wireframes/account-success.html" }
      ] }
    ] }
  ] }
];
