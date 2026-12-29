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
 * page — шлях від кореня репо. Інший випадок тієї самої сторінки — з #id: "wireframes/archive-error.html#return",
 *   його знімок — archive-error--return.png. Назву в прев'ю беремо з _nav/tree.js.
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
    { node: "Виконано", page: "wireframes/done.html" },
    { node: "Архів", page: "wireframes/archive.html" },
    { node: "Виконано або Архів", page: "wireframes/archive.html" },
    { node: "Теги", page: "wireframes/tags.html" },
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
    { node: "Дошка · дію записано в «хочу спробувати»", page: "wireframes/capture-success.html" },

    { node: "Дошка · повертаємо", page: "wireframes/board-loading.html#return" },
    { node: "Дошка · повертаємо дію", page: "wireframes/board-loading.html#return" },
    { node: "Дошка · не вдалося повернути", page: "wireframes/board-error.html#return" },
    { node: "Дошка · під цей тег дій немає", page: "wireframes/board-empty.html#tag" },
    { node: "Дошка · у «хочу спробувати» порожньо", page: "wireframes/board-empty.html#group" },
    { node: "Дошка · дію повернено в її групу", page: "wireframes/archive-success.html" },
    { node: "Дошка · каталог відновлено", page: "wireframes/board.html#backup" },
    { node: "Трійка · фільтр нічого не лишив", page: "wireframes/trio-empty.html" },
    { node: "Варіант · переносимо у «Виконано»", page: "wireframes/variant-loading.html" },
    { node: "Варіант · прибираємо з дії", page: "wireframes/variant-loading.html#remove" },
    { node: "Варіант · не вдалося, варіант лишився на місці", page: "wireframes/variant-error.html#move" },
    { node: "Дошка · варіант щойно виконано або прибрано, «Повернути»", page: "wireframes/variant-success.html" },
    { node: "Запис · новий варіант цієї дії", page: "wireframes/capture.html#variant" },
    { node: "Запис · підтягуємо назву, поле доступне", page: "wireframes/capture-loading.html#title" },
    { node: "Запис · назву не отримано, посилання збережеться і без неї", page: "wireframes/capture-error.html#title" },
    { node: "Запис · немає ні назви, ні посилання", page: "wireframes/capture-error.html#empty" },
    { node: "Запис · назва тегу порожня або такий тег уже є", page: "wireframes/capture-error.html#tag" },
    { node: "Дія · нема куди перенести", page: "wireframes/action-empty.html" },
    { node: "Дія · повертаємо в «хочу спробувати»", page: "wireframes/action-loading.html" },
    { node: "Дія · переносимо в архів", page: "wireframes/action-loading.html#archive" },
    { node: "Дія · переносимо як варіант", page: "wireframes/action-loading.html#variant-move" },
    { node: "Дія або Варіант · зберігаємо зміни", page: "wireframes/action-loading.html#save" },
    { node: "Дія або Варіант · назва тегу порожня або такий тег уже є", page: "wireframes/action-error.html#tag" },
    { node: "Дія або Варіант · редагування", page: "wireframes/action.html" },
    { node: "Дія · варіант щойно додано", page: "wireframes/action.html#added" },
    { node: "Дія · усі варіанти", page: "wireframes/action.html#list" },
    { node: "Трійка · варіант щойно додано", page: "wireframes/trio.html#added" },
    { node: "Дія · не вдалося перенести, дія лишилась на місці", page: "wireframes/action-error.html#move" },
    { node: "Дія або Варіант · не вдалося зберегти, введене лишається", page: "wireframes/action-error.html#save" },
    { node: "Дошка · повідомлення, де тепер дія, і «Повернути»", page: "wireframes/action-success.html" },
    { node: "Дошка · дія в «хочу спробувати»", page: "wireframes/action-success.html" },
    { node: "Дошка · дію щойно перенесено як варіант, «Повернути»", page: "wireframes/action-success.html#moved" },
    { node: "Виконано або Архів · читаємо список", page: "wireframes/archive-loading.html" },
    { node: "Виконано або Архів · повертаємо", page: "wireframes/archive-loading.html#return" },
    { node: "Виконано або Архів · не вдалося відкрити список", page: "wireframes/archive-error.html" },
    { node: "Виконано або Архів · не вдалося повернути, дія лишилась у списку", page: "wireframes/archive-error.html#return" },
    { node: "Теги · читаємо теги", page: "wireframes/tags-loading.html" },
    { node: "Теги · зберігаємо", page: "wireframes/tags-loading.html#save" },
    { node: "Теги · тегів ще немає", page: "wireframes/tags-empty.html" },
    { node: "Теги · не вдалося відкрити теги", page: "wireframes/tags-error.html" },
    { node: "Теги · назва порожня або такий тег уже є", page: "wireframes/tags-error.html#name" },
    { node: "Теги · не вдалося зберегти, тег лишився, як був", page: "wireframes/tags-error.html#save" },
    { node: "Теги · зміни збережено", page: "wireframes/tags-success.html" },
    { node: "Резервна копія · ще нема що зберігати, імпорт доступний", page: "wireframes/backup-empty.html" },
    { node: "Резервна копія · готуємо файл", page: "wireframes/backup-loading.html" },
    { node: "Резервна копія · перевіряємо файл", page: "wireframes/backup-loading.html#check" },
    { node: "Резервна копія · імпорт іде", page: "wireframes/backup-loading.html#import" },
    { node: "Резервна копія · файл замінить усе, що є на дошці", page: "wireframes/backup.html#warning" },
    { node: "Резервна копія · файл замінить каталог", page: "wireframes/backup.html#warning" },
    { node: "Резервна копія · експорт готовий", page: "wireframes/backup-success.html" },
    { node: "Резервна копія · не вдалося створити файл", page: "wireframes/backup-error.html" },
    { node: "Резервна копія · файл не підійшов, каталог не змінився", page: "wireframes/backup-error.html#file" },
    { node: "Резервна копія · імпорт обірвався, каталог лишився, як був", page: "wireframes/backup-error.html#import" },
    { node: "Вхід", page: "wireframes/login.html" },
    { node: "Акаунт", page: "wireframes/account.html" },
    { node: "Вхід · пошта не схожа на адресу", page: "wireframes/login-error.html#mail" },
    { node: "Вхід · надсилаємо код", page: "wireframes/login-loading.html" },
    { node: "Вхід · код не надіслано, пошта лишається в полі", page: "wireframes/login-error.html" },
    { node: "Вхід · код надіслано, поле для коду", page: "wireframes/login-success.html" },
    { node: "Вхід · перевіряємо код", page: "wireframes/login-loading.html#check" },
    { node: "Вхід · код не підійшов або його не перевірено", page: "wireframes/login-error.html#code" },
    { node: "Акаунт · об'єднуємо каталоги", page: "wireframes/account-loading.html" },
    { node: "Акаунт · не синхронізовано, усе є на пристрої", page: "wireframes/account-error.html" },
    { node: "Акаунт · каталог збережено в акаунті", page: "wireframes/account-success.html" },
    { node: "Акаунт · попередження: каталог лишиться на цьому пристрої", page: "wireframes/account.html#leave" },
    { node: "Акаунт · попередження: копія на сервері зникне назавжди", page: "wireframes/account.html#delete" },
    { node: "Акаунт · видаляємо акаунт", page: "wireframes/account-loading.html#delete" },
    { node: "Акаунт · не вдалося видалити, нічого не змінилось", page: "wireframes/account-error.html#delete" },
    { node: "Дошка · вихід виконано, каталог на місці", page: "wireframes/board.html#signed-out" },
    { node: "Дошка · акаунт видалено, каталог на місці", page: "wireframes/board.html#account-deleted" },
    { node: "Дошка · каталог на місці", page: "wireframes/board.html#signed-out" }
  ]
};
