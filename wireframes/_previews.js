/*
 * Прев'ю вайрфреймів на схемах ia.html: який вузол діаграми показує який вайрфрейм.
 *
 * Новий вайрфрейм = один рядок у nodes, далі перезняти знімки:
 *   node wireframes/_previews/shoot.mjs
 * Знімок лежить у wireframes/_previews/<ім'я сторінки>.png, шлях будується сам.
 *
 * node — як вузол підписаний на схемі:
 *   - екран (плашка ЕКРАН на flows і вузол карти екранів) — лише назва з sitemap.md: "Дошка";
 *   - стан (LOADING, ERROR, EMPTY, СТАН) — назва · підпис вузла одним рядком:
 *     "Дошка · читаємо дошку з пристрою".
 * page — шлях від кореня репо. Назву в прев'ю беремо з _nav/tree.js.
 * Вузли, яких тут немає, кнопки не мають.
 */
window.WIREFRAME_PREVIEWS = {
  strings: {
    button: "Прев'ю вайрфрейму",
    image: "Вайрфрейм",
    open: "Відкрити окремо",
    close: "Закрити"
  },
  nodes: [
    { node: "Дошка", page: "wireframes/board.html" },
    { node: "Трійка", page: "wireframes/trio.html" },
    { node: "Варіант", page: "wireframes/variant.html" },
    { node: "Дія", page: "wireframes/action.html" },
    { node: "Запис", page: "wireframes/capture.html" },
    { node: "Архів", page: "wireframes/archive.html" },
    { node: "Резервна копія", page: "wireframes/backup.html" },

    { node: "Дошка · читаємо дошку з пристрою", page: "wireframes/board-loading.html" },
    { node: "Дошка · не вдалося відкрити дошку", page: "wireframes/board-error.html" },
    { node: "Дошка · дій ще немає", page: "wireframes/board-empty.html" },
    { node: "Трійка · збираємо варіанти", page: "wireframes/trio-loading.html" },
    { node: "Трійка · не вдалося зібрати варіанти", page: "wireframes/trio-error.html" },
    { node: "Варіант · немає мережі, посилання не відкрилось", page: "wireframes/variant-error.html" },
    { node: "Дія · немає мережі, посилання не відкрилось", page: "wireframes/action-error.html" },
    { node: "Запис · зберігаємо на пристрої", page: "wireframes/capture-loading.html" },
    { node: "Запис · не вдалося зберегти, текст лишається в полі", page: "wireframes/capture-error.html" },
    { node: "Дошка · дію щойно записано в «хочу спробувати»", page: "wireframes/capture-success.html" },
    { node: "Дошка · дію записано в «хочу спробувати»", page: "wireframes/capture-success.html" }
  ]
};
