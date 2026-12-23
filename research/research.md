# HobbyBoard — дослідження

Дата: 21.12.2026. Документ збирає результати кроків 03–06 з `research/notes/`. Нового пошуку й нових перевірок не було: кожен факт узято з нотаток і кадрів, які вже є в репо. Виняток — розділ 5 «Доресерч після персон» наприкінці документа: його зібрано 21.12.2026 після критики персон. Так само пізніше додано розділ 6 (технічні межі PWA, 22.12.2026) і розділ 7 (прогалини, знайдені під час роботи над IA, 23.12.2026).

- Крок 03 — [notes/03-competitors.md](notes/03-competitors.md): список конкурентів і розбір.
- Крок 04 — [notes/04-matrix.md](notes/04-matrix.md): матриця.
- Крок 05 — [notes/05-benchmark.md](notes/05-benchmark.md): бенчмарк.
- Крок 06 — [notes/06-patterns.md](notes/06-patterns.md): UX-патерни.

## Як читати джерела

**Походження факту.** Кожен факт позначено одним з трьох знаків.

| Знак | Що означає | Звідки |
|---|---|---|
| 🔒 **Власне** | Знято руками з мого iPhone: записи екрана 18–21.12.2026, кадри в `screens/`. Instagram і Нотатки — мій особистий акаунт і мій вміст (список нотаток узято з дозволу авторки, [screens/notes/README.md](screens/notes/README.md)). mymind — мій акаунт, створений через Apple чи Google ([screens/mymind/README.md](screens/mymind/README.md)). Someday і FritterPop працюють без акаунта, їх знято на моєму пристрої ([03:338–345](notes/03-competitors.md)) | кадри `screens/<продукт>/…` |
| 🌐 **Публічне** | Публічні сторінки: App Store, сайти розробників, статті, roadmap. Без входу в акаунт | URL у джерелах |
| 📄 **Бриф / рішення PM** | Не факт про ринок, а наша ціль чи рішення | `CLAUDE.md`, рішення PM від 21.12.2026 у [04](notes/04-matrix.md) і [05](notes/05-benchmark.md) |

**Формат посилань.**
- `[03:35]` — `notes/03-competitors.md`, рядок 35.
- `someday/first-launch-01` — кадр `screens/someday/first-launch-01.png`.
- `[S1]` — джерело бенчмарку з переліку наприкінці.
- **«Дані не підтверджені»** — у нотатках немає джерела або кадру для цього твердження.

---

## 1. КОНКУРЕНТИ

Джерело розділу — матриця кроку 04 ([notes/04-matrix.md](notes/04-matrix.md)).

**Усі клітинки матриці — 🔒 власне**: їх підкріплено кадрами з записів екрана мого iPhone. Виняток — один факт з 🌐 публічної сторінки App Store, його позначено окремо.

### Кого взяли

| Продукт | Група | Чому | Як перевірено |
|---|---|---|---|
| Someday | хард | Найближчий аналог: «заняття → підпункти» і 3 випадкові пропозиції, але трійку запускає застосунок `[03:19, 03:24]` | 🔒 2 записи екрана, 18–19.12.2026, без акаунта ([README](screens/someday/README.md)) |
| FritterPop | хард | Людина запускає вибір сама, але отримує 1 результат `[03:49, 03:64]` | 🔒 3 записи екрана, 18–19.12.2026, без акаунта ([README](screens/fritterpop/README.md)) |
| Нотатки (Apple Notes) | софт | Бриф називає нотатки першими серед того, як люди розв'язують задачу зараз (Бриф §1) `[03:104]` | 🔒 запис 21.12.2026, мій вміст ([README](screens/notes/README.md)) |
| Instagram, «Збережене» | софт | Головне місце для ідей і водночас конкурент моменту вибору (Бриф §4) `[03:120]` | 🔒 запис 21.12.2026, мій акаунт і мої колекції ([README](screens/instagram/README.md)) |
| mymind | аспіраційний | Еталон спокійного «збережи й не впорядковуй» `[03:234, 03:248]` | 🔒 5 записів, 19 і 21.12.2026, мій акаунт ([README](screens/mymind/README.md)) |

Чому не взяли антипатерни (EatAWhale та інших), Pick the Hobby!, Choice Maker, Telegram, Notion і Google Maps — див. [04, «Кого не взяли»](notes/04-matrix.md). Коротко: EatAWhale відкрито лише 🌐 публічними сторінками сайту, застосунок вимагає входу `[03:287–288]`, тож кадрів першого екрана й шляху задачі для нього немає.

### Матриця

| Вісь | Someday | FritterPop | Нотатки | Instagram, «Збережене» | mymind |
|---|---|---|---|---|---|
| **Перший екран** | Порожній «Featured This Week», підказка «No Activities Yet». Без входу, онбордингу й запиту сповіщень. 🔒 `[03:35; someday/first-launch-01]` | Папка «General», «Empty! Add something above», підказка «Pull up». Без акаунта й онбордингу. 🔒 `[03:57; fritterpop/first-launch-01]` | Список усіх нотаток, закріплені «Фільми», «Куди піти», «Place», «Зробити», «Купити». 🔒 `[03:111, 03:114; notes/list-01]` | Стрічка. «Збережене» за 2 тапи: «Пошук» → закладка. 🔒 `[03:120, 03:128; instagram/path-01]`. Кадрів самої стрічки немає: **дані не підтверджені** `[instagram/README]` | Вхід лише через Apple чи Google, онбординг, paywall з «Continue as guest», потім порожній стан і чекліст «0 of 3». 🔒 `[03:239, 03:242; mymind/onboarding-01, mymind/paywall-02, mymind/empty-01]` |
| **Запис** | «+» → New Activity → назва. Обов'язкова лише назва. Є «Get Inspired». 🔒 `[03:37; someday/add-01…03, someday/add-05]` | Одне поле «New item». `Парк; Фільм; Кафе` одним рядком дає 3 пункти. 🔒 `[03:58–59; fritterpop/add-01, fritterpop/batch-01…02]` | 2 тапи, ~3 с до курсора, або Quick Note з Пункту керування. 🔒 `[03:111–112; notes/icon-01, notes/quick-01…03]` | Тап на закладку — пост у «Saved». Колекція — необов'язковий другий тап. 🔒 `[03:127; instagram/save-01…03]` | «+» → «What did you notice today?» → нотатка → «Save». Головний шлях — «Поділитись», якого в iOS PWA немає. 🔒 `[03:243, 03:252; mymind/add-01…03, mymind/onboarding-06]` |
| **Вибір** | Розіграш утриманням кнопки: 3 заняття. Нова трійка лише щосереди. 🔒 `[03:38, 03:363; someday/choice-01…03, someday/choice-05]` | «Pull up» — 1 випадковий пункт. Кнопки «ще раз» і пам'яті немає, той самий пункт випадає двічі поспіль. 🔒 `[03:60–62; fritterpop/choice-01…07]` | Вибору немає, людина гортає сама. 🔒 `[03:114–115; notes/icon-03, notes/list-01]` | Вибору немає: сітка й колекції. «Home» — 803 пости. 🔒 `[03:128–129; instagram/saved-01, instagram/saved-02]` | Вибору заняття немає. Serendipity — прибирання з «Forget» / «Keep», закрита до 20 карток. 🔒 `[03:248–249; mymind/serendipity-01…02]` |
| **Без тиску** | «never completed» одразу після запису, частота для кожного заняття. Пуш і бейдж вимкнені за замовчуванням 🔒 `[03:27, 03:36; someday/add-04, someday/frequency-01, someday/pressure-03]`. Пуш о 10:00 у середу — 🌐 App Store (Данія) `[03:27, 03:371]` | Нагадувань, бейджів і статистики немає. Лише «4 tasks» біля папки. 🔒 `[03:62, 03:64; fritterpop/folders-03]` | «60 Notes» над списком, порожні нотатки лишаються сміттям. 🔒 `[03:113; notes/list-01, notes/list-02]` | Нагадувань у розборі не видно. Лічильник «803 saved posts», збережене веде в стрічку. 🔒 `[03:129–130; instagram/saved-02, instagram/saved-03]` | Обіцяє «No pressure», але одразу «0 of 3» і «Four so far, 16 to go». 🔒 `[03:241–242, 03:248; mymind/onboarding-03, mymind/empty-01, mymind/serendipity-01]` |
| **Як задача завершується** | Галочка: штамп «today», дата в «Activity History», запит оцінки в App Store. 🔒 `[03:40; someday/done-01…03]` | «Completed» — пункт закресленим у «Completed in General», або «Return». 🔒 `[03:58, 03:60, 03:63; fritterpop/choice-01, fritterpop/done-01]` | Автозбереження. Вибору немає, галочка в чеклісті. 🔒 `[03:113, 03:115; notes/list-02, notes/icon-03]` | Тост «Saved to Home». Відкритий reel показує «Suggested for you». «Copy link» дає голий URL з параметром відстеження. 🔒 `[03:127, 03:130–131; instagram/save-03, instagram/saved-03, instagram/link-02]` | Автоназва й обкладинка. «Forget» кидає картку в кошик, наприкінці «Do it again». 🔒 `[03:244, 03:249; mymind/after-01, mymind/serendipity-03…04]` |
| **Мова** | Англійська, назви занять можна писати українською. 🔒 `[03:25; someday/add-03]` | Англійська, українські пункти й пакетний запис працюють. 🔒 `[03:47; fritterpop/batch-01…02]` | На записі англійська, за мовою системи. Вміст українською 🔒 `[notes/list-01]`. Українська локалізація: **дані не підтверджені** | На записі англійська, колекції українською 🔒 `[instagram/saved-01]`. Українська локалізація: **дані не підтверджені** | Англійська. 🔒 `[mymind/onboarding-02…05, mymind/empty-01]` |

### Три спільні патерни ринку

1. **Запис — один тап або одне поле.** У всіх п'ятьох обов'язкова лише назва або взагалі нічого. Планка для нас — 2 тапи й ~3 секунди до курсора, як у Нотатках. 🔒 `[03:37, 03:58, 03:111, 03:127, 03:243]`
2. **Лічильники просочуються навіть у спокійні продукти.** «never completed» (Someday), «4 tasks» (FritterPop), «60 Notes» (Нотатки), «803 saved posts» (Instagram), «0 of 3» і «16 to go» (mymind). 🔒 `[someday/add-04, fritterpop/folders-03, notes/list-01, instagram/saved-02, mymind/empty-01]`
   - 📄 Рішення PM, 21.12.2026: нейтральні кількості на кшталт «4 tasks» допустимі. Тиск — це лічильники прогресу й провини: «never completed», «0 of 3», «16 to go», серії, статистика ([04, питання 2](notes/04-matrix.md)).
3. **Інтерфейс англійською, вміст українською.** Люди вже пишуть українською в англомовних продуктах: «Майстер Клас Акварелі», «Парк; Фільм; Кафе», «Куди піти», «серіали». 🔒 `[someday/add-03, fritterpop/batch-01, notes/list-01, instagram/saved-01]`
   - Застереження: частину цих прикладів я записала сама як тестову ідею (за [shot-list](screens/shot-list.md)), тож вони показують, що українська працює, а не що так роблять інші люди. Чи так роблять інші: **дані не підтверджені**, перевіряємо на інтерв'ю.

### Три відмінності

1. **Хто запускає вибір.** Someday — застосунок, раз на тиждень, 3 заняття. FritterPop — людина, коли хоче, але 1 пункт і без пам'яті. Нотатки й Instagram — вибору немає. mymind — випадковий показ для чистки, а не для вибору. **Вибору на вимогу з кількома варіантами немає ні в кого з п'яти.** 🔒 `[03:38, 03:60–61, 03:115, 03:128, 03:249]`
2. **Структура.** Два рівні, як наші «дія → варіанти», має лише Someday. FritterPop — плоскі папки, Instagram — колекції, mymind — автотеги й простори. У Нотатках людина будує два рівні сама. 🔒 `[03:42, 03:62, 03:114, 03:128, 03:245]`
3. **Куди веде кінець задачі.** Someday і FritterPop — у «виконано» чи історію. Нотатки — галочка. mymind — кошик. Instagram — назад у стрічку, тобто туди, звідки людина хотіла піти. 🔒 `[03:40, 03:63, 03:115, 03:249, 03:130]`

---

## 2. БЕНЧМАРК

Джерело розділу — [notes/05-benchmark.md](notes/05-benchmark.md).

**Усі факти бенчмарку — 🌐 публічне**: статті, App Store, сайти, roadmap `[S1–S12]`. Руками на iPhone ці продукти не перевіряли, у моєму акаунті їх немає. Рядок HobbyBoard — 📄 ціль за брифом і рішеннями PM, а не виміряний продукт.

### Вимір: «Ключова задача: Вибір»

**Чому він.** Головна перешкода аудиторії — «нічого не спадає на думку» (📄 Бриф §4). Саме тут ринок найслабший: вибору на вимогу з кількома варіантами немає ні в кого з матриці (🔒 розділ 1, відмінність 1). Запис усі вже роблять за один тап (🔒 розділ 1, патерн 1).

### Оцінка (1–5)

Критерії: К1 запуск на вимогу, К2 джерело — своє, К3 кілька варіантів одразу, К4 заміна результату, К5 свіжість, К6 контекст моменту, К7 готовність до старту, К8 без тиску. Шкала кожного — у [05, розділ 1](notes/05-benchmark.md).

| | Spotify Shuffle | Game Shelf | StoryGraph | Steam Discovery Queue | Netflix Play Something | HobbyBoard (📄 ціль) |
|---|---|---|---|---|---|---|
| К1 | 5 [S1] | 4 [S3] | 3 [S5, S6] | 3 [S9, S10] | 5 [S11] | 5 |
| К2 | 5 [S1] | 5 [S3] | 5 [S4] | 1 [S8] | 2 [S11] | 5 |
| К3 | 2 [S1] | 3 [S3] | 4 [S4, S6] | 2 [S8] | 1 [S11] | 5 |
| К4 | 5 [S1] | 5 [S3] | 2 [S6] | 5 [S8] | 4 [S12] | 5 |
| К5 | 5 [S1] | 5 [S3] | **н/д — дані не підтверджені** | 4 [S10] | **н/д — дані не підтверджені** | 5 |
| К6 | 2 [S1] | 5 [S2, S3] | 2 [S6] | 2 [S10] | 1 [S11] | 4 |
| К7 | 5 [S1] | 3 [S3] | 3 [S4] | 4 [S9, S10] | 5 [S11] | 5 |
| К8 | 4 [S1] | 2 [S2, S3] | 2 [S7] | 3 [S8] | 4 [S11] | 5 |
| **Середнє** | **4,1** | **4,0** | **3,0** (7 з 8) | **3,0** | **3,1** (7 з 8) | — |

Оцінки — моє судження за 🌐 публічними описами, а не вимір. Окремі місця, де опис не підтверджено, перелічено в кінці розділу.

### Топ-3 механізми для MVP

**1. Пам'ять показів: «випадковість та сама, просто найсвіжіша» (Spotify).**
- **Що роблять.** Spotify генерує кілька випадкових послідовностей і бере ту, де найменше нещодавно звучало. «We're not changing the math behind randomness; instead, we're simply choosing the freshest sounding one.» 🌐 [S1]
- **Чому під нас.** Повтори ламають відчуття випадковості: «statistical randomness doesn't always translate into perceived randomness» 🌐 [S1]. У FritterPop без пам'яті той самий пункт випав двічі поспіль 🔒 `[03:60–62; fritterpop/choice-02…07]`. Механізм напряму реалізує «випадковість з пам'яттю» (📄 Бриф §11) і не показує людині історію.
- 📄 Рішення PM, 21.12.2026: повного скидання пам'яті немає, бракуючі варіанти добираються з найдавніше показаних. Бриф §11 оновлено ([05, «Переносимо в MVP» п. 1](notes/05-benchmark.md)).

**2. Контекст моменту прямо у вибір (Game Shelf).**
- **Що роблять.** Людина вказує, скільки гравців і скільки часу, на тому самому екрані, де вибір. «⇄ Find another» поруч з результатом, правило «No repeats until the pool is empty». 🌐 [S2, S3]
- **Чому під нас.** Це єдиний продукт з оцінкою 5 за К6. Наш аналог — власні теги («мало сил», «вдома») як необов'язкові чипи над вибором і «Інші три» під трійкою, без переходу на інший екран (📄 Бриф §11). Тег не вибрано — вибір іде з усього.
- Потребу підтверджує й StoryGraph: люди роками просять випадковий показ разом з фільтрами, «The home page does randomize, but you aren't able to use filters first» 🌐 [S6].

**3. Компактна картка в трійці (Steam Discovery Queue).**
- **Що роблять.** Черга відкривається поверх поточної сторінки й показує «a single video, short description, and overall user reviews», рішення в один клік. 🌐 [S9, S10]
- **Чому під нас.** У трійці кожен варіант — назва й один рядок (нотатка або локація). Тап відкриває картку варіанта з усім для старту, і людина не губить трійку. Саме цією карткою вибір і завершується (📄 рішення PM, [04, питання 1](notes/04-matrix.md)), що тримає ціль «до 30 секунд» (📄 Бриф §4).

### Не спрацює: підбір за історією того, що людина зробила

- **Що це.** Spotify рахує свіжість за прослуховуваннями, Game Shelf радить за історією ігор, StoryGraph підлаштовує підказки під активність, Netflix вибирав з урахуванням переглядів. 🌐 [S1, S2, S5, S11]
- **Чому не в нас.** Застосунок мусить знати, що людина **зробила**. У нас таких даних немає: після вибору застосунок не питає «виконала?», а «Виконано» є лише в одноразових, і людина тисне його, коли захоче (📄 рішення PM, [04, питання 1](notes/04-matrix.md)). Щоб дані з'явились, довелося б питати й рахувати, а це «тренер» (📄 Бриф §5). Крім того, підбір «за смаком» зміщує вибір до знайомого й ховає «хочу спробувати», хоча групи рівноцінні (📄 Бриф §1).
- **Застереження з того ж ряду.** Netflix зняв «Surprise Me» у січні 2023: за словами представника Netflix у WSJ, люди частіше приходять з конкретним наміром 🌐 [S11]. Саму статтю WSJ не читали, цитата — з переказу The Streamable.

### Що в бенчмарку не підтверджено

Без джерела — **дані не підтверджені** ([05, «Що не перевірено»](notes/05-benchmark.md)):
- ціни Pro у Game Shelf і вигляд картки гри після вибору (тому К7 = 3 умовно);
- ~~випадкове сортування To-Read у StoryGraph: про нього пише лише один користувач у вересні 2026;~~ **Спростовано доресерчем (розділ 5, П-2):** запит має +34 голоси й коментарі з 2021 по 2026 рік;
- довжина черги Steam і чи можна отримати нову чергу на вимогу (тому К1 = 3 умовно);
- «Play Something Else» у Netflix — лише з оглядів [S12]; Fast Company і Tom's Guide не відкрились;
- стаття Spotify Engineering 2014 року «How to shuffle songs?» повертає 404.

---

## 3. ПАТЕРНИ

Джерело розділу — [notes/06-patterns.md](notes/06-patterns.md).

**Походження.** Крок 06 — аналітичний, нових фактів і нового пошуку в ньому немає. Він спирається на 📄 бриф, 🔒 матрицю й 🌐 бенчмарк. Загальновідомі приклади з кроку 06 (Pinterest, Airbnb, Booking, застосунки медитації, колесо фортуни) руками не перевірялись і кадрів не мають: **дані не підтверджені**.

### Ключова задача

**Вибір.** Коли в людини з'являється вільний час, вона за пів хвилини вибирає зі свого каталогу заняття, яке їй зараз до душі, замість того щоб гортати стрічку (📄 Бриф §4).

### Обраний патерн: №4, мала добірка на вимогу

Людина сама запускає вибір і бачить 2–5 варіантів поруч. Якщо не підходять, нова добірка одним тапом, а пам'ять показів не дає тим самим варіантам повертатись одразу. У нас: дія → 3 варіанти → «Інші три» (📄 Бриф §1).

Розглянуто п'ять патернів: перегляд каталогу, покроковий фільтр, один випадковий результат, мала добірка на вимогу, добірка за розкладом ([06](notes/06-patterns.md)).

### Чому саме він під наш контекст

1. **Знімає головну перешкоду без зусиль пам'яті.** «Нічого не спадає на думку» — це проблема пригадування, а не браку ідей (📄 Бриф §4). Трійка перетворює пригадування на впізнавання: людина не згадує свої інтереси, а бачить їх. Порівняти 3 варіанти швидше, ніж гортати весь каталог чи приймати-відкидати по одному. Це прямо закладено в гіпотезу брифу «3 варіанти допомагають вибрати швидше, ніж повний список чи один випадковий». Перевага трійки поки що — **дані не підтверджені**, це гіпотеза для інтерв'ю.
2. **Вибір запускає людина.** Застосунок нічого не надсилає, а лише кладе на полицю три речі (📄 Бриф §5, «полиця, а не тренер»). Саме цим ми відрізняємось від Someday, де трійку тягне застосунок щосереди 🔒 `[03:38; someday/choice-01]`. Для аудиторії з вигоранням, СДУГ і тривожністю (📄 Бриф §3) це головне.
3. **Мінімум часу в застосунку.** Тап на дію, погляд на трійку, тап на варіант — і людина на картці з усім для старту, без питань і фінального екрана (📄 рішення PM, [04, питання 1](notes/04-matrix.md)). Це тримає ціль «до 30 секунд» (📄 Бриф §4) і працює офлайн, бо випадковість і пам'ять живуть на пристрої (📄 Бриф §10). Для українського контексту з відключеннями світла це важливо (📄 Бриф §9).

**Другий, за умови: №2, фільтр — один крок і з власних тегів.** Доречний, коли трійка часто «не про зараз», а людина вже позначає дозвілля тегами. Повноцінний опитувальник не беремо: кожне питання — зайве рішення (📄 Бриф §5, §11). Підтримка: Game Shelf, К6 = 5 🌐 [S2, S3].

**Не підходить: №5, добірка за розкладом.** Вибір запускає застосунок, пуш і бейдж порушують «без нагадувань» (📄 Бриф §5, §8), розклад не збігається з раптовими «вікнами» вільного часу (📄 Бриф §3), а непрочитане накопичується у провину, як «never completed» у Someday 🔒 `[someday/add-04]`.

**Застереження.** Вибір дії перед трійкою — це по суті перегляд каталогу (№1). Поки дій небагато, це добре. Коли дій стане багато, «нічого не спадає на думку» переїде з варіантів на дії. За якої кількості дій це стається: **дані не підтверджені** ([06, «Відкрите питання»](notes/06-patterns.md)).

---

## 4. ВИСНОВКИ

Прогалина — те, чого бракує на ринку або в наших знаннях. Для кожної — гіпотеза і розділ, з якого вона випливає. Усі гіпотези поки **не підтверджені**: перевіряємо на інтерв'ю й анонімній аналітиці (📄 Бриф §2).

| # | Прогалина | Гіпотеза | З якого розділу | Чим перевіряємо |
|---|---|---|---|---|
| 1 | Вибору на вимогу з кількома варіантами немає ні в кого з матриці, і К3 «кілька варіантів одразу» слабкий майже в усіх бенчмарках | Якщо людина сама запускає вибір і бачить 3 своїх варіанти з «Інші три», то від відкриття до вибору мине до 30 секунд, швидше, ніж гортання списку чи один випадковий результат | **Конкуренти**, відмінність 1 (🔒); **Бенчмарк**, К3 (🌐); **Патерни**, №4 | Інтерв'ю: засікаємо час вибору (📄 Бриф §4) |
| 2 | Повтори руйнують відчуття випадковості: FritterPop без пам'яті видає той самий пункт двічі поспіль, Spotify переробив shuffle через скарги | Якщо варіанти з останніх 3 виборів не повертаються, а бракуючі добираються з найдавніше показаних, людина не помітить повторів і рідко тиснутиме «Інші три» більше двох разів поспіль | **Конкуренти**, матриця, рядок «Вибір» (🔒); **Бенчмарк**, механізм 1 (🌐) | Інтерв'ю: чи помічає повтори; скільки разів тисне «Інші три» |
| 3 | Випадкового показу разом з фільтром під момент майже немає: є лише в Game Shelf, у StoryGraph його роками просять | Якщо власні теги стоять необов'язковими чипами прямо над вибором, то ті, хто ними користується, вибиратимуть швидше, а ті, хто ні, не сповільняться на записі | **Бенчмарк**, механізм 2, К6 (🌐); **Патерни**, №2 як другий | Інтерв'ю: час вибору з тегом і без; час запису (📄 Бриф §4) |
| 4 | Лічильники прогресу й провини просочуються навіть у продукти, що обіцяють «No pressure» (Someday, mymind), і обростають статистикою навіть у сильних бенчмарках (Game Shelf, StoryGraph) | Якщо застосунок показує лише нейтральні кількості й нічого не рахує як прогрес, люди повертаються 3–4 рази на тиждень без нагадувань | **Конкуренти**, патерн 2 (🔒); **Бенчмарк**, К8 (🌐); **Патерни**, №5 не підходить | Анонімна аналітика: відвідування на встановлення (📄 Бриф §2); інтерв'ю |
| 5 | Кінець задачі веде не до заняття: у «виконано», в історію, в кошик або назад у стрічку (Instagram) | Якщо вибір закінчується карткою варіанта з усім для старту (посилання, адреса, нотатка, фото), людина переходить до заняття, а не повертається в телефон | **Конкуренти**, відмінність 3 і рядок «Як задача завершується» (🔒); **Бенчмарк**, механізм 3 (🌐) | Інтерв'ю: що людина робила після вибору |
| 6 | Застосунок не знає, що людина зробила, і не дізнається, бо питати — це «тренер». Персоналізація, як у Spotify, Game Shelf чи Netflix, нам недоступна | Якщо вибір спирається лише на пам'ять показів, а не на історію дій, групи «перевірене» і «хочу спробувати» лишаються рівноцінними, і частина дій з часом переходить у «перевірене» | **Бенчмарк**, «Не спрацює» (🌐 + 📄) | Інтерв'ю: чи переходять дії між групами (📄 Бриф §4) |
| 7 | Netflix зняв кнопку випадкового вибору, бо люди частіше приходять з наміром | Якщо вибір стоїть поруч із записом і переглядом дошки, а не замінює їх, людина користується всіма трьома, залежно від того, чи має намір | **Бенчмарк**, «Не спрацює», застереження (🌐 [S11]) | Інтерв'ю: з чим людина відкриває застосунок |
| 8 | Вибір дії перед трійкою — це перегляд каталогу, і він може не масштабуватись | Поки дій до ~10, перегляд дошки сам нагадує людині, що їй подобається, і вибір дії не гальмує. Більше дій — «нічого не спадає на думку» повертається на рівні дій | **Патерни**, застереження й відкрите питання (📄 Бриф §1, §2) | Інтерв'ю через 4 тижні: кількість дій і час вибору дії |
| 9 | Українського інтерфейсу немає в жодного з п'яти, але люди пишуть вміст українською й без нього. Локалізація Нотаток і Instagram: дані не підтверджені | Україномовний інтерфейс знімає дрібне тертя, але сам не є причиною встановлення. Причина — вибір на вимогу без тиску | **Конкуренти**, патерн 3 і рядок «Мова» (🔒) | Інтерв'ю: що людина назве причиною спробувати |

---

## Джерела

### 🔒 Власне: записи екрана з мого iPhone, кадри в `screens/`
- Someday — [screens/someday/](screens/someday/README.md), 18–19.12.2026, без акаунта.
- FritterPop — [screens/fritterpop/](screens/fritterpop/README.md), 18–19.12.2026, без акаунта.
- Нотатки — [screens/notes/](screens/notes/README.md), 21.12.2026, мій вміст.
- Instagram — [screens/instagram/](screens/instagram/README.md), 21.12.2026, мій акаунт.
- mymind — [screens/mymind/](screens/mymind/README.md), 19 і 21.12.2026, мій акаунт.
- Розбір за цими записами — блоки «Що показав розбір» у [notes/03-competitors.md](notes/03-competitors.md).

### 🌐 Публічне: сторінки продуктів з кроку 03
- [Someday — App Store](https://apps.apple.com/ba/app/someday-track-fun-not-work/id1554413260) · [Someday — Sasquatch Studio](https://sasq.ca/apps/someday) · [Someday — App Store (Данія), пуш і бейджі](https://apps.apple.com/dk/app/someday/id1554413260?l=da)
- [FritterPop — App Store](https://apps.apple.com/us/app/fritterpop/id6523413539)
- [mymind](https://mymind.com) · [mymind — App Store](https://apps.apple.com/app/id1520332347)
- [EatAWhale](https://eatawhale.com/) · [EatAWhale — What's new](https://eatawhale.com/whats-new). Кадри сайту — [screens/eatawhale/](screens/eatawhale/README.md), без логіну.
- Повний перелік — [03, «Джерела»](notes/03-competitors.md).

### 🌐 Публічне: джерела бенчмарку з кроку 05
- [S1] Spotify Engineering, «Shuffle: Making Random Feel More Human», 13.11.2025 — https://engineering.atspotify.com/2025/11/shuffle-making-random-feel-more-human
- [S2] App Store, Board Game Shelf (Saku Studio) — https://apps.apple.com/us/app/id6469036106
- [S3] Сайт Game Shelf — https://gameshelf.sakustudio.nl/
- [S4] StoryGraph changelog, «Up Next and Suggestions», 17.08.2021 — https://roadmap.thestorygraph.com/changelog/up-next-and-suggestions
- [S5] StoryGraph roadmap, «An Up Next section for the To-Read Pile» — https://roadmap.thestorygraph.com/features/posts/an-up-next-section-for-the-to-read-pile
- [S6] StoryGraph roadmap, «Randomize TBR Pile sort» — https://roadmap.thestorygraph.com/requests-ideas/posts/randomize-tbr-pile-sort
- [S7] App Store, StoryGraph: Reading Tracker — https://apps.apple.com/na/app/id1570489264?l=en-gb
- [S8] How To Market A Game, «What is the Discovery Queue», 28.08.2023 — https://howtomarketagame.com/2023/08/28/what-is-the-discovery-queue/
- [S9] PC Gamer, «Valve trials a new take on Steam's Discovery Queue», 13.07.2022 — https://www.pcgamer.com/valve-trials-a-new-take-on-steams-discovery-queue
- [S10] Game Developer, «The latest Steam Labs experiment introduces a more focused Discovery Queue», 12.07.2022 — https://www.gamedeveloper.com/business/the-latest-steam-labs-experiment-introduces-a-more-focused-discovery-queue
- [S11] The Streamable, «Netflix Removes 'Surprise Me' Button…», 15.02.2023 — https://thestreamable.com/netflix-removes-surprise-me-button-despite-content-discovery-becoming-increasingly-difficult
- [S12] TechCrunch, «Netflix test puts a 'Shuffle Play' button right on your home screen», 18.08.2020 — https://techcrunch.com/2020/08/18/netflix-test-puts-a-shuffle-play-button-right-on-your-home-screen/

### 📄 Бриф і рішення PM
- `CLAUDE.md` — бриф HobbyBoard.
- Рішення PM від 21.12.2026: кінець вибору, нейтральні кількості, порожній стан — [04, «Відкриті питання до PM»](notes/04-matrix.md); пам'ять без повного скидання — [05, «Переносимо в MVP»](notes/05-benchmark.md).

---

## 5. ДОРЕСЕРЧ ПІСЛЯ ПЕРСОН

Дата: 21.12.2026. Розділ стоїть наприкінці документа, щоб не зсунути посилання `R:NNN` в інших файлах.

Розділ відповідає на питання з [notes/personas-review.md](notes/personas-review.md).

### П-1. Чи зберігають люди заняття й хобі

**Питання** — П-1: *чи записують люди «на потім» саме заняття й хобі, а не лише фільми, книжки й місця, і чи групують їх як «заняття → конкретні варіанти», чи плоским списком?*

**Чому саме воно.** Усі підтверджені твердження про людей у персонах спираються на відгуки про медіа й місця (Sofa, Mapstr, mymind). Якщо люди не зберігають заняття, ламаються модель «дія → варіанти» і вибір primary-персони.

#### Де шукали

Шукали лише там, куди радить критика. Усе — 🌐 публічне, без входу.

| Джерело | Що відкрили | Результат |
|---|---|---|
| App Store, Someday | RSS-відгуки: us, gb, ca, au, de, nz, ie, ua | 3 відгуки |
| App Store, FritterPop | RSS-відгуки: us, gb, ca, au; сторінка застосунку | 1 відгук |
| App Store, Choice Maker | RSS-відгуки: us, gb, ca, au | 30 відгуків |
| App Store, Check Marks, Bucket, Buckist, Imbored | RSS-відгуки: us, gb, ca, au, ua, de | 40 + 4 + 1 + 9 відгуків |
| Chrome Web Store, Pick the Hobby! | сторінка й відгуки | 0 відгуків |
| Сторінка розробника Someday | [sasq.ca/apps/someday](https://sasq.ca/apps/someday) | відгуків немає, лише текст розробника |
| Product Hunt | Someday, FritterPop | сторінок цих продуктів немає (`/products/fritterpop` — 404; `/products/someday-2` — інший застосунок, про місця) |
| Notion Template Gallery | категорія «Hobbies», пошук «hobby tracker» | 100+ шаблонів, 1 текстовий відгук — про графіку |
| Reddit: r/ADHD, r/hobbies, r/Notion | пошук по сабредітах | **не відкрився**: сайт відмовляє автоматичному доступу |
| Threads українською | — | **не шукали**: потрібен вхід в акаунт |
| Уже зібрані CSV | [appstore](reviews/appstore-2026-12-21.csv) (1843), [googleplay-ua](reviews/googleplay-ua-2026-12-21.csv) (5715) | пошук за словами hobby, craft, things to do, хобі, рукоділля, в'язання |

**Застереження.** Усі 88 відгуків з App Store, які повернули RSS-стрічки, вже є в CSV: нових голосів доресерч не додав. Нове тут — те, що ці відгуки вперше прочитано під кутом питання П-1. Google Play для Someday, FritterPop і bucket-list застосунків не перевіряли.

#### Що знайшли

**А. Чи зберігають люди заняття й хобі.** *Підтверджено частково, сила середня:* близько 10 голосів у 5 продуктах.

- **Хочуть місце для хобі, а поки тримають їх на папері.** 3 голоси, Sofa — застосунок для медіа, де хобі додати не можна:
  > «I would love to make lists for my hobbies (projects I want to do/make)»
  > — `Sofa · us · 2020-02-02 · ★3 · id5480078097`

  > «I randomly write ADHD lists of things I want to do. I'd love to write them on this app, where I can find the lists, then on random pieces of paper… it's not the same as "learn how to build a website" or "draw a cat."»
  > — `Sofa · us · 2023-11-28 · ★3 · id10636214233`

  > «add places to go like eatery's, stores and activity oriented spaces… the ability to create a custom list»
  > — `Sofa · us · 2024-02-22 · ★5 · id10968775800`
- **Ідеї занять тримають поруч з місцями.** «I used to have a list of places to try / ideas of things to do» — `Mapstr · us · 2017-10-08 · ★5 · id1835695200`.
- **У bucket-list застосунках заняття — основний вміст.** Але це здебільшого **готові добірки застосунку**, а не записане людиною:
  - «it lets you keep a bucket list of things that you want to do!» — `Check Marks · us · 2021-07-16 · ★5 · id7582969293`;
  - «track bucket list items for your interests, for example if you are interested in golf or if you are a world traveler» — `Check Marks · us · 2021-09-05 · ★5 · id7776292792`;
  - «Yesterday we did yoga for the first time, and last week we visited a new park and played mini golf» — пара проходить готові сезонні чеклісти, `Check Marks · us · 2021-03-23 · ★5 · id7134827221`;
  - «There are so many great ideas preloaded if you aren't so creative» — `Check Marks · us · 2022-10-18 · ★5 · id9198278800`.
- **Заняття, які вже є в житті людини.** «a great way to focus on what I do that makes me happy» — `Someday · us · 2023-04-02 · ★5 · id9778937052`. Вправи з композиції як список для випадкового вибору — `Choice Maker · us · 2019-11-17 · ★4 · id5156989939`.
- **Українською (Google Play, Pinterest).** Про хобі пишуть як про пошук ідей усередині **вже наявного** захоплення, а не як про список занять: «люблю рукоділля, займаюсь рукоділлям, беру ідеї», «Багато взірців для в'язання», «можна знайти ідеї з усіх видів рукоділля… Заходу на ресурс часто як тільки виникають питання або коли є час». Близько 8 голосів, частина вже є в [09:У9](notes/09-ukrainian-audience.md).
- **Пропорція.** У 1843 відгуках App Store прямо про хобі чи заняття як пункти списку — близько 10. Решта — про фільми, серіали, книжки, ігри, їжу й місця.
- **Пропозиція є, голосів немає.** У Notion 100+ шаблонів «hobby tracker», але оцінок мало (до 10 на шаблон), а коментарів про вміст немає. Pick the Hobby! має 0 відгуків.

**Б. Чи групують як «заняття → варіанти».** *Не підтверджено: [?].* Ніхто з людей не описує заняття з конкретними варіантами всередині. Натомість видно два інші патерни:

1. **Кілька списків за темою, у кожному — конкретні пункти.** «I have my normal bucket list for life in general but I also wanted to make a bucket list of Christmas movies» і прохання «view by category» — `Check Marks · us · 2021-07-15 · ★5 · id7580735366`. Окремі списки фільмів, книжок, страв, персонажів гри в Choice Maker (`id8648324991`, `id7306268915`, `id14447625765`). Вибір «one or more from each category simultaneously» — `Choice Maker · us · 2023-11-30 · ★4 · id10643753145`. За формою це близько до «дія → варіанти», якщо назва списку — заняття («фільм на вечір» → конкретні фільми). Але люди називають це списками й категоріями, а не заняттями.
2. **Один змішаний список «що хочу зробити».** «from checking out that latest film to climbing Mount Everest», «personalized buckets», «sub todo list» — `Check Marks · us · 2021-08-09 · ★5 · id7673732069`. Список з паперу в Sofa (`id10636214233`) теж плаский: «learn how to build a website», «draw a cat».

**Як це роблять розробники** (не голос людей):
- Someday — заняття з ідеями всередині: «Add ideas to your activities to give them more details», приклади «Vineyards to try out», «Ski resorts you haven't been to», «Books to read» ([sasq.ca](https://sasq.ca/apps/someday)).
- FritterPop — плаский список з папками; приклади «finishing a painting, knitting a cozy scarf, or practicing your favorite piano piece» ([App Store](https://apps.apple.com/us/app/fritterpop/id6523413539)).
- Pick the Hobby! — плаский «saved hobby shortlist» з діями «Tried» і «Not for me» ([Chrome Web Store](https://chromewebstore.google.com/detail/pick-the-hobby/fdpbcilfhpddaialnodgajcdihgimkje)).

#### Доповнення: Reddit, 22.12.2026

**Як зібрали.** Авторка вручну відкрила гілки й зберегла їх як JSON, так само як для П-2 і П-3. Це 12 гілок: 7 з r/Hobbies, 3 з r/ADHD, по одній з r/AppIdeas та r/iosapps, разом близько 980 коментарів у файлах. Усе 🌐 публічне. Сирі файли лежать локально в `research/forums/raw/` і в репозиторій не входять. 37 цитат звірено з JSON дослівно.

Як голоси не рахували:
- рекламу застосунків від їхніх авторів (Hobby Tracker, Hobby Journal, Human Performance Score). Коментарі під ними враховано;
- поради іншим («зроби таблицю», «спробуй Notion»), якщо людина не пише, що робить так сама;
- списки хобі, які радять спробувати. Три великі гілки (r/Hobbies: «list of 50 hobbies», «micro hobbies», «something to show for my time», понад 1400 коментарів) майже цілком про те, яке хобі взяти, а не як люди тримають свої. Звідти взято лише кілька коментарів про себе;
- зібрання порад для СДУГ (r/ADHD, 622 коментарі): про список занять там нічого немає. Звідти лише побічна знахідка про «збережене».

**Обмеження.** Це англомовні люди, які самі пишуть про хобі, тобто вже зацікавлені. Про українську аудиторію Reddit нічого не каже.

| Гілка | ▲ | Коментарів |
|---|---|---|
| [I have a little over 10 hobbies and end up doing none of them and doom scrolling](https://www.reddit.com/r/Hobbies/comments/1vhefko/i_have_a_little_over_10_hobbies_and_end_up_doing/) | 63 | 56 |
| [App for tracking all of my hobbies?](https://www.reddit.com/r/AppIdeas/comments/1thsn5u/app_for_tracking_all_of_my_hobbies/) | 26 | 43 |
| [Making a list of activities for down time: good or bad idea?](https://www.reddit.com/r/ADHD/comments/10nagmp/making_a_list_of_activities_for_down_time_good_or/) | 18 | 6 |
| [I spend 85% of my free time thinking about fun things I should do, and maybe 15% actually doing them.](https://www.reddit.com/r/ADHD/comments/1h4zb6u/i_spend_85_of_my_free_time_thinking_about_fun/) | 730 | 49 |
| [What app you use to track your hobbies?](https://www.reddit.com/r/Hobbies/comments/1t39xre/what_app_you_use_to_track_your_hobbies/) | 10 | 38 |
| [App to track all hobbies?](https://www.reddit.com/r/Hobbies/comments/1q8f2mo/app_to_track_all_hobbies/) | 8 | 18 |
| [I'm making a list of 50 hobbies to make me try new things](https://www.reddit.com/r/Hobbies/comments/1cz0f3y/im_making_a_list_of_50_hobbies_to_make_me_try_new/) | 535 | 1024 |
| ще 5 гілок (r/Hobbies, r/iosapps, r/ADHD) | — | поодинокі цитати нижче або поза П-1 |

**В. Свої заняття тримають окремим списком і тягнуть з нього, коли не можуть вибрати.** Близько 9 незалежних голосів пишуть про себе. Це перше пряме свідчення, що люди тримають список саме занять, а не фільмів чи місць. Але тримають його на папері, у банці чи журналі, а не в застосунку:
> «I also put all my hobbies/activities on popsicle sticks and pull from them if I can't decide what to do and feel like scrolling.»
> — suzuukkiii, ▲9, [коментар](https://www.reddit.com/r/Hobbies/comments/1vhefko/i_have_a_little_over_10_hobbies_and_end_up_doing/p24mp1n/), 2026-08-06

> «I had a list of people to call/fun activities/research topics/places to go as the first page of my journal for years» … «It helped me a ton to manage free time»
> — pdxvegan, ▲6, [коментар](https://www.reddit.com/r/ADHD/comments/10nagmp/making_a_list_of_activities_for_down_time_good_or/j67vim6/), 2023-01-28

Ще:
- «At one point I had a jar of exercise options and every day I'd pull out two slips of paper and choose one.» — trustmeijustgetweird, [коментар](https://www.reddit.com/r/Hobbies/comments/1vhefko/i_have_a_little_over_10_hobbies_and_end_up_doing/p25ez9c/);
- «I'm considering making a list of all the possible hobbies I could try, projects I could start, movies I could watch, etc…» — JarJarJacobs, ▲18, [пост гілки](https://www.reddit.com/r/ADHD/comments/10nagmp/making_a_list_of_activities_for_down_time_good_or/);
- «keeping track of places and things that could be fun down the road» — Brown_Sugar1169, кишеньковий блокнот замість телефона, [коментар](https://www.reddit.com/r/Hobbies/comments/1sltld7/trying_to_replace_mindless_scrolling_with_simple/ogbts2h/);
- «I'm making a big list of hobbies and will work my way through each one.» — Odd_Archer6922, ▲535, [пост гілки](https://www.reddit.com/r/Hobbies/comments/1cz0f3y/im_making_a_list_of_50_hobbies_to_make_me_try_new/). Під ним «Making lists of hobbies is my favorite hobby» — DeltaCCXR, ▲39, [коментар](https://www.reddit.com/r/Hobbies/comments/1cz0f3y/im_making_a_list_of_50_hobbies_to_make_me_try_new/l5dgfm5/);
- FinePear1940 і carinavet — нижче, у **Г** і **Е**.

Це **складені навмисно** списки, а не записане в момент, коли натрапила. Як заняття потрапляють у список з Instagram чи від друзів, тут ніхто не описує.

**Г. Структура «заняття → варіанти»: один докладний голос.** FinePear1940 (▲26, r/AppIdeas) описує застосунок, якого не знайшла: хобі як плитки, у кожному — свої проєкти з фото й статусом, список бажаного й кубик, який вибирає з усього або з одного хобі:
> «The home screen would feature tiles with representative images for the various hobbies and their respective names»
> — FinePear1940, [коментар](https://www.reddit.com/r/AppIdeas/comments/1thsn5u/app_for_tracking_all_of_my_hobbies/omt0gi4/), 2026-05-20

> «Ideally with the option to choose whether to pick randomly from all categories or just from, say, the crochet projects.»
> — FinePear1940, [пост гілки](https://www.reddit.com/r/AppIdeas/comments/1thsn5u/app_for_tracking_all_of_my_hobbies/), 2026-05-19

Це майже наша модель: дія (хобі) → варіанти (проєкти), «хочу спробувати» («a wish list for projects I don't yet own») і випадковий вибір усередині дії. Але це **1 голос**, і варіанти в неї — речі, які вона вже має (набори Lego, пазли), а не ідеї з мережі. Ще двоє хочуть підрозділи всередині хобі, але для обліку годин (dirtyrat666, [коментар](https://www.reddit.com/r/iosapps/comments/1vuqyh8/title_i_made_hobby_tracker_a_completely_free_way/p5xvhqa/)) або радять таблицю з вкладкою на кожне хобі (порада, не про себе).

Решта списків з **В** — пласкі: самі заняття без варіантів усередині (палички, банка, журнал). У моделі HobbyBoard це дії без варіантів, і результатом вибору стає сама дія (бриф §1).

Варіанти для хобі люди часто тримають у **спеціальних застосунках**: Ravelry для в'язання, Goodreads для книжок, How Long To Beat для ігор. Контрсигнал до «одного місця»:
> «I think it's probably best to use an app that's designed for the hobby, and not have some master sheet of everything.»
> — jewlion_s, [коментар](https://www.reddit.com/r/Hobbies/comments/1t39xre/what_app_you_use_to_track_your_hobbies/ojtrorg/), 2026-05-04

**Ґ. Список занять потрібен, бо інакше перемагає стрічка.** Чотири голоси пов'язують «не можу вибрати» з гортанням:
- «I end up binging stupid YouTube videos because I can't decide what to do.» — FinePear1940, [коментар](https://www.reddit.com/r/AppIdeas/comments/1thsn5u/app_for_tracking_all_of_my_hobbies/omv3img/);
- suzuukkiii тягне паличку, коли «feel like scrolling» (див. **В**);
- «the deciding is the part that exhausts you. That is why the popsicle stick idea above actually works - it removes the choice, not the phone.» — SlowSundayMaker, ▲8, [коментар](https://www.reddit.com/r/Hobbies/comments/1vhefko/i_have_a_little_over_10_hobbies_and_end_up_doing/p257o23/);
- автор гілки має понад 10 хобі, а робить жодне й гортає. Свої хобі перелічує, як «I can remember off the top of me head» ([пост гілки](https://www.reddit.com/r/Hobbies/comments/1vhefko/i_have_a_little_over_10_hobbies_and_end_up_doing/)).

Забувають і самі заняття, не лише ідеї: «Look at all the undone projects you have and still love, but forgot their existence.» — FinePear1940 ([коментар](https://www.reddit.com/r/AppIdeas/comments/1thsn5u/app_for_tracking_all_of_my_hobbies/omv3img/)), «out of sight, out of mind» (пост).

**Д. Застереження: список занять може стати ще одним способом не робити.**
- JarJarJacobs боїться, що побачить список і подумає «this is everything I could possibly be interested in and I don't wanna do any of it» ([пост гілки](https://www.reddit.com/r/ADHD/comments/10nagmp/making_a_list_of_activities_for_down_time_good_or/)).
- Гілка ▲730 у r/ADHD: «Most of my downtime in life is spent preparing to have fun in my downtime» ([пост гілки](https://www.reddit.com/r/ADHD/comments/1h4zb6u/i_spend_85_of_my_free_time_thinking_about_fun/)). Під нею headwolf, ▲42: «I also plan activities I want to do and then not do anything» ([коментар](https://www.reddit.com/r/ADHD/comments/1h4zb6u/i_spend_85_of_my_free_time_thinking_about_fun/m025gc7/)).
- Облік хобі як роботу відкидають, близько 6 голосів: «Hobbies are meant to be experienced. Not tracked.» — Ok_Abbreviations_883 ([коментар](https://www.reddit.com/r/Hobbies/comments/1t39xre/what_app_you_use_to_track_your_hobbies/ok6i4ip/)); «They're supposed to be fun - not more work.» — Odd_Obligation_1300, ▲5 ([коментар](https://www.reddit.com/r/Hobbies/comments/1t39xre/what_app_you_use_to_track_your_hobbies/ojufquh/)); «i really wanna track my hobbies but my digital planner's just collecting dust» — nora_peony90 ([коментар](https://www.reddit.com/r/Hobbies/comments/1t39xre/what_app_you_use_to_track_your_hobbies/ojyrqoy/)). Частина людей у цій гілці пише, що хобі просто пам'ятає.
- Підтримка принципу «полиця, а не тренер»: «I've found a 'could do' list is better than a 'to do' list.» ([коментар](https://www.reddit.com/r/ADHD/comments/10nagmp/making_a_list_of_activities_for_down_time_good_or/j684egk/), автор видалений).

**Е. Де тримають.** Папір і журнал (5+), палички чи банка (2), нотатки в телефоні, Google Keep, Obsidian, Bear (по 1), таблиця (3), спеціальні застосунки під хобі (4). Notion: одна людина спробувала, і він її «completely overwhelmed» (FinePear1940, пост). Тижнева ротація замість вибору: «Each hobby gets a week to itself. That way I don't have the added mental hurdle of choosing which thing to do.» — carinavet, ▲4 ([коментар](https://www.reddit.com/r/Hobbies/comments/1vhefko/i_have_a_little_over_10_hobbies_and_end_up_doing/p2524kh/)). Це схоже на Someday, і їй це підходить. 1 голос.

**Побічні знахідки (поза П-1):**
- **Мала добірка, з якої вибираєш сам** (П-2, Л25). trustmeijustgetweird тягне з банки два папірці й вибирає один: «That way it feels like I'm making a choice» ([коментар](https://www.reddit.com/r/Hobbies/comments/1vhefko/i_have_a_little_over_10_hobbies_and_end_up_doing/p25ez9c/)). Ще один голос за кубик усередині категорії — FinePear1940 (П-2, **Є**).
- **Зберегти й не повернутись** (Л20). Під гілкою порад у r/ADHD: «But I saved it so that I can... never come back to it.» — mlk1969 ([коментар](https://www.reddit.com/r/ADHD/comments/ioi1my/i_went_through_700_reddit_comments_and_collected/g4qfcea/)); «I have like 300 posts as 'saved'.» — oat-snack ([коментар](https://www.reddit.com/r/ADHD/comments/ioi1my/i_went_through_700_reddit_comments_and_collected/g4fa7u3/)).

#### Висновок для персон і моделі

| Твердження | Було | Стало |
|---|---|---|
| Люди зберігають заняття й хобі, а не лише медіа й місця | [?] | **Частково підтверджено, сила середня.** Бажання є, але голосів мало, і вони тонуть серед медіа й місць. Свої заняття люди часто тримають на папері, бо застосунки медіа їх не приймають. У bucket-list застосунках заняття беруть з готових добірок. **Reddit, 22.12.2026: підтверджено, сила сильна** для «тримають список своїх занять» (близько 9 голосів у 3 сабредітах, разом з відгуками — близько 19, **В**). Але список складають навмисно, на папері чи в журналі. Чи записують заняття в момент, коли натрапили (як П1 з Instagram): [?] |
| Люди групують «заняття → варіанти» | [?] | **[?], не підтверджено.** Видно два патерни: тематичні списки з конкретними пунктами й один змішаний список «що хочу зробити». Модель HobbyBoard покриває обидва: дія з варіантами — тематичний список, дія без варіантів — пункт змішаного списку (бриф §1). Але чи люди так це побачать, перевіряємо на прототипі. **Reddit: [?] лишається, слабка.** Один докладний голос описує саме нашу модель (хобі → проєкти → кубик усередині, **Г**). Більшість тримає пласкі списки самих занять, а варіанти — у спеціальних застосунках |
| Українська аудиторія зберігає заняття | [?] | **[?].** Українські голоси є лише про ідеї всередині вже наявного хобі (рукоділля на Pinterest). Reddit на це не відповідає |

**Спростувань немає.** Primary-персону не переглядаємо: умова з [personas.md](../personas.md) («люди майже не зберігають заняття») не справдилась, але й не знята. Для нашої аудиторії питання лишається для інтерв'ю: попросити показати телефон.

**Що змінює Reddit (22.12.2026).** Умова перегляду primary («люди майже не зберігають заняття») тепер радше не справджується: свої заняття люди тримають списком і тягнуть з нього, щоб не гортати стрічку (**В**, **Ґ**). Це підтримує main job. Два нові ризики:
- **Запис моменту для занять не підтверджено.** Списки занять складають навмисно, а не з Instagram у момент, коли натрапили. Шлях П1 «зберегла з Instagram → не повернулась» досі стоїть на медіа й місцях (Л20).
- **Каталог може стати ще одним місцем, де готуються, а не роблять** (**Д**). Це підсилює принцип «мінімум часу в застосунку» і відмову від обліку.

Лишається [?]: «дія → варіанти» (1 голос), українська аудиторія, запис занять у момент.

### П-2. Як люди вибирають зі свого списку: одне, кілька чи весь список

**Питання** — П-2: *коли людина відкриває власний список, щоб вибрати, що робити, чи допомагає їй мала випадкова добірка (2–5 пунктів) більше, ніж один випадковий пункт чи гортання всього списку? І що вона робить, коли добірка не підходить?*

**Чому саме воно.** На трійці, кнопці «Інші три» й пам'яті показів стоїть головна механіка вибору й наша відмінність від Someday. Даних про неї не було ([R:152](#L152), [R:170](#L170)).

#### Де шукали

Шукали лише там, куди радить критика. Усе — 🌐 публічне, без входу.

| Джерело | Що відкрили | Результат |
|---|---|---|
| App Store: Someday, FritterPop, Choice Maker | Усі відгуки з CSV (ті самі, що повертають RSS-стрічки в П-1), за словами pick, random, three, again, shuffle, same, week | 3 + 1 + 30 відгуків прочитано |
| Google Play: Someday, FritterPop, Choice Maker | пошук у магазині | FritterPop — «No results»; Someday і Choice Maker від тих самих розробників не знайдено |
| StoryGraph roadmap | [Randomize TBR Pile sort](https://roadmap.thestorygraph.com/requests-ideas/posts/randomize-tbr-pile-sort) [S6] і 3 злиті з ним запити; [Up Next](https://roadmap.thestorygraph.com/features/posts/an-up-next-section-for-the-to-read-pile) [S5]; [changelog](https://roadmap.thestorygraph.com/changelog/up-next-and-suggestions) [S4] | +34 голоси й 7 коментарів людей; +112 голосів за Up Next |
| Steam Community, Discovery Queue | пошук по форуму й Steam News Hub, 3 гілки | 2 гілки без відповідей, 15 коментарів з 445 в одній |
| Spotify Community, shuffle | пошук і дошка ідей | **не відкрилось**: 403 і 404 |
| Reddit: r/boardgames, r/letterboxd, теми про Netflix | — | автоматично **не прочиталось**: Reddit відмовляє автоматичному доступу (див. П-1). Пізніше авторка зберегла вручну 15 гілок з r/books, r/Letterboxd і r/boardgames, див. «Доповнення: Reddit» нижче |
| Netflix «Surprise Me» / «Shuffle Play», не Reddit | [The Streamable](https://thestreamable.com/netflix-removes-surprise-me-button-despite-content-discovery-becoming-increasingly-difficult), [TechCrunch](https://techcrunch.com/2020/08/18/netflix-test-puts-a-shuffle-play-button-right-on-your-home-screen/) (вбудовані твіти), Hacker News: 3 гілки через пошук Algolia | коментарів під статтями немає; 4 твіти; ~20 коментарів HN. The Verge не відкрився |

#### Що знайшли

**А. Одне, кілька чи весь список.** *Прямого порівняння немає ніде: [?].* Є непрямі сигнали.

- **Випадкова добірка повертає забуте.** У StoryGraph на головній показують «about ten random books from your tbr»:
  > «I see books that I even forgot are on my list.»
  > — trejondunkley, StoryGraph roadmap [S6], 5.05.2021

  > «so that I can choose my next book based on like the first ten of the random list.»
  > — tortello_alla_zucca, StoryGraph roadmap, 12.12.2023

  Це підтримує ідею «пригадування → впізнавання» ([R:152](#L152)): людина впізнає своє, а не згадує. Але це добірка з ~10, а не з 3, і час вибору ніхто не міряв.
- **Гортання довгого списку набридає.** Люди хочуть випадковий порядок, бо згори завжди ті самі книжки:
  > «that way I'm not seeing the same books at the top of the pile every time»
  > — forestthieves, StoryGraph roadmap [S6], 4.05.2021

  > «Right now it always comes back in the same order.»
  > — sracinez, StoryGraph roadmap [S6], 20.09.2026

  Запит має **+34 голоси**, коментарі з 2021 по 2026 рік, і до нього злито ще 3 запити. Твердження [R:127](#L127) «пише лише один користувач» — хибне.
- **Скільки пунктів — люди хочуть задавати самі.**
  - «i like that you can choose if how many results you want to be chosen from your list» — `Choice Maker · us · 2020-08-06 · ★4 · id6287689672`;
  - «use the app to pick random 3 choices for me to play» — `Choice Maker · us · 2021-03-02 · ★2 · id7058752135`;
  - «being able to get an answer from several pools simultaneously is very nifty» — `Choice Maker · us · 2019-09-26 · ★5 · id4842276999`.
- **Один випадковий з усього — радше ні, випадковий усередині вибраного — так.** Netflix зняв «Surprise Me»: за словами Netflix у переказі The Streamable, люди «came to the service with a specific show or movie in mind» ([S11]). Користувачі:
  > «Rather than picking anything at random, I'd prefer to be able to have it randomly pick an episode of a particular show.»
  > — toddsiegel, Hacker News, 28.04.2021

  > «In my head shuffle only makes sense for things of small duration (like songs).»
  > — LandR, Hacker News, 18.08.2020

  Протилежний голос: «It's amazing and helpful for my indecisive self» — @mnathannn, X, 18.08.2020. Скептичних твітів під тією самою статтею більше («Who would ever use this and why?»).

  Схема «спершу вибрати, з чого, потім випадково всередині» — це наш крок «дія → варіанти». Але це 1 голос.
- **Список з кнопкою «випадково».** «I think I would prefer to see a static list of recommendations with a "random" button» — bscphil, Hacker News, 28.11.2021. Рекомендації не з власного списку, тож сигнал слабкий.

**Б. Що роблять, коли добірка не підходить.** *Частково.*

- **Спершу фільтрують, потім випадково.** Сигнал найчастіший — 4 користувачі StoryGraph і 1 на HN:
  > «I would LOVE a random option in the TBR sort. The home page does randomize, but you aren't able to use filters first.»
  > — amber_brookins, StoryGraph roadmap [S6], 25.08.2022

  > «I want to look for a romance, for example, but want my list of romance TBRs to come up in a random order»
  > — sracinez, StoryGraph roadmap [S6], 20.09.2026

  Ще gemstonejasper і miamollekin (фільтр «Next in Series», за тегом) і LandR на HN («filter based on duration»).
- **Гортають далі вручну.** «I use the Netflix app on mute and do this silly dance around between titles while I'm considering them» — OJFord, Hacker News, 28.11.2021.
- **Перетягують добірку знову.** Ніхто цього не описує: [?]. Сигналів на користь «Інші три» немає, але й проти немає.
- **Повтори дратують, хочуть режим без повторів.** «Pulls up the same item multiple times in the same "session"» — `Choice Maker · id9882600514` (уже в Л23). Новий голос: прохання повернути лічильник «items remaining» у «unique mode» — `Choice Maker · us · 2026-08-19 · ★5 · id14447625765`. Режимом без повторів користуються.
- **Перестають користуватись чергою, коли добірка не влучає.** «I hardly use it anymore because I can't remember a time when it suggested something that I wanted to buy» — axiomatic, Steam Community, грудень. Але це чужі рекомендації, а не власний список.

**В. Someday: трійка раз на тиждень.** Відгуків усього 3. Один прямо про обмеження тижня:
> «it seems to prevent you from labelling tasks to be competed as frequently as weekly and also from completing tasks when the app hasn't featured them in the current week. Those updates means the app is now less applicable for my own needs, whereas I regularly used it before.»
> — `Someday · gb · 2023-11-22 · ★3 · id10613977110`

Інший користувач цінує, що Someday нагадує про давнє: «it's a good reminder to do the thing again» (`id9778937052`, уже в Л3).

#### Доповнення: Reddit, 22.12.2026

**Як зібрали.** Авторка вручну відкрила гілки й зберегла їх як JSON (`гілка/.json`). Це 15 гілок: 7 з r/books, 4 з r/Letterboxd, 4 з r/boardgames, разом близько 880 коментарів, усе 🌐 публічне. Сирі файли лежать локально в `research/forums/raw/` і в репозиторій не входять. 48 цитат звірено з JSON дослівно.

Як голоси не рахували:
- рекламу продуктів від їхніх авторів (movifind, letswatch, Hardcover, FlickPicker та інші);
- пости авторів, які показують власний інструмент (boardgame-o-matic, Kallax). Коментарі під ними враховано;
- гілку «I'm looking for a new hobby» (r/boardgames, 138 коментарів). Там радять хобі, а не вибирають зі свого списку, тож на П-2 вона не відповідає.

**Обмеження.** Як і решта П-2, це медіа й настільні ігри, а не хобі. Найближче до занять — настільні ігри: у колекції лежить заняття, яке треба вибрати на вечір.

| Гілка | ▲ | Коментарів |
|---|---|---|
| [How do you manage your watchlist?](https://www.reddit.com/r/Letterboxd/comments/1yai7h3/how_do_you_manage_your_watchlist/) | 23 | 62 |
| [Are your watchlist actual "watch" list or just a black hole of films?](https://www.reddit.com/r/Letterboxd/comments/1wizbec/are_your_watchlist_actual_watch_list_or_just_a/) | 49 | 70 |
| [how do you decide what to watch on your watchlist?](https://www.reddit.com/r/Letterboxd/comments/1wb7mzr/how_do_you_decide_what_to_watch_on_your_watchlist/) | 17 | 42 |
| [Do you guys have tricks and tips to go through your TBR, that's NOT just you choosing specifically what to read next?](https://www.reddit.com/r/books/comments/12grgjs/do_you_guys_have_tricks_and_tips_to_go_through/) | 19 | 27 |
| [Is it easy for you to choose what to read next, or do you get overwhelmed?](https://www.reddit.com/r/books/comments/141t134/is_it_easy_for_you_to_choose_what_to_read_next_or/) | 44 | 87 |
| [Tips for picking a book when you are feeling overwhelmed with tbr and being a mood reader!](https://www.reddit.com/r/books/comments/197sofc/tips_for_picking_a_book_when_you_are_feeling/) | 9 | 29 |
| [How do I (or you) get over decision anxiety when choosing your next book?](https://www.reddit.com/r/books/comments/egx5bo/how_do_i_or_you_get_over_decision_anxiety_when/) | 20 | 41 |
| [A fun technique for picking what game to play from your large collection](https://www.reddit.com/r/boardgames/comments/1crfx7w/a_fun_technique_for_picking_what_game_to_play/) | 35 | 38 |
| [Analysis paralysis? Made a Board Game Picker](https://www.reddit.com/r/boardgames/comments/1khqliv/analysis_paralysis_made_a_board_game_picker/) | 255 | 34 |
| [How do you keep track of a long TBR list?](https://www.reddit.com/r/books/comments/1enb49e/how_do_you_keep_track_of_a_long_tbr_list/) | 61 | 144 |
| [Do you edit down your TBR list or does it grow faster than you care to manage?](https://www.reddit.com/r/books/comments/scivf6/do_you_edit_down_your_tbr_list_or_does_it_grow/) | 36 | 65 |
| [Are you taking care of your watchlist?](https://www.reddit.com/r/Letterboxd/comments/1w4jzok/are_you_taking_care_of_your_watchlist/) | 35 | 38 |
| ще 3 гілки (r/books, r/boardgames) | — | без прямих цитат нижче або поза П-2 |

**Г. Весь довгий список перевантажує.** Сигнал **А** («гортання набридає») підтверджено незалежними голосами, близько 8:
> «having it all in one massive list would overwhelm me and I just wouldn't go near it»
> — Jopling95, [коментар](https://www.reddit.com/r/Letterboxd/comments/1yai7h3/how_do_you_manage_your_watchlist/19thlotafstep/), 2026-12-01

> «choosing myself is usually very overwhelming and end up spending more time trying to choose a book, and not choosing anything at the end.»
> — aokaga, [пост гілки](https://www.reddit.com/r/books/comments/12grgjs/do_you_guys_have_tricks_and_tips_to_go_through/), ▲19, 2023-04-09

Ще: «i usually scan and scan and scan until i see something that grabs me» — eklnd, [коментар](https://www.reddit.com/r/Letterboxd/comments/1wb7mzr/how_do_you_decide_what_to_watch_on_your_watchlist/p8nw9ja/); «you're basically just searching through the entire catalog all over again» — Kitchen-Drag-5358, [коментар](https://www.reddit.com/r/Letterboxd/comments/1wizbec/are_your_watchlist_actual_watch_list_or_just_a/paepyow/). Автор першої гілки r/books 20 хвилин стояв перед полицею, автор другої пише «overwhelmed by the choices».

**Ґ. Люди самі звужують список до малої добірки й вибирають з неї.** Це найчастіша практика в усіх трьох сабредітах. Близько 20 незалежних голосів, розмір добірки від 3 до 20:
> «I go to the random watchlist picker and generate three, then tell my girlfriend to decide for me.»
> — jthomas1127, [коментар](https://www.reddit.com/r/Letterboxd/comments/1yai7h3/how_do_you_manage_your_watchlist/19ti5u0mlvf1e/), 2026-12-02

> «I like how you can randomize it and choose from the top results, especially when I want to watch something but can't decide what.»
> — Sharp-Ad-9423, ▲6, [коментар](https://www.reddit.com/r/Letterboxd/comments/1wizbec/are_your_watchlist_actual_watch_list_or_just_a/paeuq7d/), 2026-09-17

> «if I'm not sure what to watch, I pick only from the list of 15 for that month.»
> — Jopling95, [пост гілки](https://www.reddit.com/r/Letterboxd/comments/1yai7h3/how_do_you_manage_your_watchlist/), ▲23, 2026-12-01

Ще:
- «shuffle it and pick one of the 1st 6» — Khajere, [коментар](https://www.reddit.com/r/Letterboxd/comments/1wizbec/are_your_watchlist_actual_watch_list_or_just_a/pahir6v/);
- «Shuffle and see what's closest to my mood.» — Fun_Claim_6064, ▲12, [коментар](https://www.reddit.com/r/Letterboxd/comments/1wb7mzr/how_do_you_decide_what_to_watch_on_your_watchlist/p8nw9it/);
- «grab three that come up as my next books!» — SneezlesForNeezles, [коментар](https://www.reddit.com/r/books/comments/scivf6/do_you_edit_down_your_tbr_list_or_does_it_grow/hualf1i/);
- «I can usually bring it down to three choices.» — soberdylan, ▲7, [коментар](https://www.reddit.com/r/books/comments/egx5bo/how_do_i_or_you_get_over_decision_anxiety_when/fcam6id/);
- «by the time we get down to two or three games, the choice is easy» — ShookeSpear, [коментар](https://www.reddit.com/r/boardgames/comments/1crfx7w/a_fun_technique_for_picking_what_game_to_play/l414qms/);
- «Then I only have to choose from those 10.» — katietatey, [коментар](https://www.reddit.com/r/books/comments/141t134/is_it_easy_for_you_to_choose_what_to_read_next_or/jn6uxgr/);
- «I like to decide on a group at a time because I get decision fatigue.» — minimalist_coach, [коментар](https://www.reddit.com/r/books/comments/12grgjs/do_you_guys_have_tricks_and_tips_to_go_through/jfnqsh9/);
- ще близько 10 людей тримають короткий «пріоритетний» список на 5–20 пунктів і вибирають з нього, коли не знають, що хочуть.

**Д. Мала добірка проти одного випадкового — є пряме порівняння.** Два голоси прямо пишуть, що добірка, з якої вибираєш сам, краща за один випадковий результат:
> «my methods are reducing the options significantly but still giving myself a small amount of freedom within those options to make a choice. Rather than pick a random number and see what it lands on.»
> — _laoc00n_, [коментар](https://www.reddit.com/r/books/comments/141t134/is_it_easy_for_you_to_choose_what_to_read_next_or/jn6fdmj/), 2023-06-06

> «it removes the overwhelming "choice" and narrows it» … «without choosing the exact game we should play»
> — disccollector, [пост гілки](https://www.reddit.com/r/boardgames/comments/1crfx7w/a_fun_technique_for_picking_what_game_to_play/), ▲35, 2024-05-14. Випадково вибирає полицю з 12–15 ігор, а гру з неї вибирають самі. У коментарі: «I still get to choose within 12-15 games vs picking an exact game for me to play» ([коментар](https://www.reddit.com/r/boardgames/comments/1crfx7w/a_fun_technique_for_picking_what_game_to_play/l3zjmqf/))

Один випадковий теж працює, і ним користуються багато людей, близько 10. Наприклад: «When I don't know what to watch I hit "shuffle" and pick one randomly» — Lugia79, ▲35, [коментар](https://www.reddit.com/r/Letterboxd/comments/1yai7h3/how_do_you_manage_your_watchlist/19thl9ulid0pt/). Але майже завжди із запасним виходом (див. **Е**). Ламається, коли результат не підходить під настрій чи обставини:
> «i've tried doing a random wheel but i'm also super picky so sometimes i'm just not in the mood/don't have the streaming platform either»
> — yam_sweetpotato, [коментар](https://www.reddit.com/r/Letterboxd/comments/1wb7mzr/how_do_you_decide_what_to_watch_on_your_watchlist/p8o5ayn/), 2026-09-09

Проти випадковості взагалі: «I wouldn't like my gaming to be decided by random» — nraw, ▲9, [коментар](https://www.reddit.com/r/boardgames/comments/1crfx7w/a_fun_technique_for_picking_what_game_to_play/l3yw0mh/). Ще одне застереження: випадковий вибір з усього працює, лише якщо людина справді хоче все зі списку (MarthaQwin, ▲7, [коментар](https://www.reddit.com/r/books/comments/141t134/is_it_easy_for_you_to_choose_what_to_read_next_or/jn2por2/)).

Скільки часу займає вибір, ніхто не міряє. Чому саме 3 — теж ні: троє беруть 3, решта від 2 до 20.

**Е. Коли добірка не підходить, вибирають знову.** Тут Reddit відповідає на те, чого не знайшли в П-2 **Б**. П'ять голосів:
> «when that list runs out, or i feel like i don't want anything off that list, i clear the list and make a new one. rinse. repeat.»
> — CrazyCatLady108, ▲12, [коментар](https://www.reddit.com/r/books/comments/12grgjs/do_you_guys_have_tricks_and_tips_to_go_through/jflprwk/), 2023-04-09

> «sometimes I'll ask it to generate a few more if I don't love what it gave me»
> — Abject-Hamster-4427, [коментар](https://www.reddit.com/r/books/comments/197sofc/tips_for_picking_a_book_when_you_are_feeling/ki2qgit/), 2024-01-16

Ще: «I keep repeating this until something sounds good.» ([коментар](https://www.reddit.com/r/books/comments/12grgjs/do_you_guys_have_tricks_and_tips_to_go_through/jfona3t/)); «I'll allow redos if I get two genres in a row.» — AnAngeryGoose, [коментар](https://www.reddit.com/r/books/comments/12grgjs/do_you_guys_have_tricks_and_tips_to_go_through/jfluozk/); «I read whatever the randomizer says, unless I really really really don't want to.» — julieputty, ▲12, [коментар](https://www.reddit.com/r/books/comments/197sofc/tips_for_picking_a_book_when_you_are_feeling/ki2pyw3/).

Та сама julieputty: якщо раз у раз пропускаєш пункт, його варто прибрати зі списку («If you find you're skipping over something repeatedly, take it off the list.», [коментар](https://www.reddit.com/r/books/comments/141t134/is_it_easy_for_you_to_choose_what_to_read_next_or/jn4swdb/)). Це про архів і «Виключити зі списку».

**Є. Спершу категорія, потім випадково всередині.** Раніше був 1 голос (HN), тепер ще 4. Це структура нашого кроку «дія → варіанти»:
> «You could also separate them by genre if you find that you can choose the genre but not the specific book»
> — Temporary-Scallion86, ▲32, [коментар](https://www.reddit.com/r/books/comments/12grgjs/do_you_guys_have_tricks_and_tips_to_go_through/jflnxew/), 2023-04-09

Ще effedupnorth: «I'll do a wheel spin to decide on genre. Then I'll get a random number» ([коментар](https://www.reddit.com/r/books/comments/egx5bo/how_do_i_or_you_get_over_decision_anxiety_when/fcg1tq8/)). А також disccollector (полиця → гра) і один голос з r/books, що йде по підкатегоріях, а всередині бере випадково.

**Ж. Під момент: час — часто, стан — 3 голоси, «з ким» міняє спосіб вибору.**
- **Час.** Чотири голоси фільтрують за тим, скільки часу лишилось. Приклади: «pick something that's fitting into the time I got left» — cRush0r, [коментар](https://www.reddit.com/r/Letterboxd/comments/1yai7h3/how_do_you_manage_your_watchlist/19tig9jry8hy8/); «if it's getting late, I'll pick the shortest movie I can find» — SabriCobraKai, [коментар](https://www.reddit.com/r/Letterboxd/comments/1wb7mzr/how_do_you_decide_what_to_watch_on_your_watchlist/p8uk2uv/).
- **Стан.** Це вперше в доресерчі: три людини прямо враховують свою втому чи ресурс.
  > «There are some films from the watchlist that are just too heavy for a chill Friday evening» … «one part of the watchlist which just waits for the right mood, and the second one to enjoy time after work»
  > — Akam1, [коментар](https://www.reddit.com/r/Letterboxd/comments/1wizbec/are_your_watchlist_actual_watch_list_or_just_a/paes69p/), 2026-09-17

  > «Watching movies comes to feeling, vibe, amount of time, how sleepy you are, how stressing your day was and so on.»
  > — kaiolino1991, [коментар](https://www.reddit.com/r/Letterboxd/comments/1yai7h3/how_do_you_manage_your_watchlist/19tjbf9e94j4x/), 2026-12-02

  Ще thelaughingpear: короткі книжки, «when I need a break from … anything with heavy themes» ([коментар](https://www.reddit.com/r/books/comments/197sofc/tips_for_picking_a_book_when_you_are_feeling/ki3g52f/)). Схоже робить Jesuds: спершу «good vibes vs. bad vibes», після цього «it becomes way easier to pick» ([коментар](https://www.reddit.com/r/Letterboxd/comments/1wb7mzr/how_do_you_decide_what_to_watch_on_your_watchlist/p8nw0ph/)). Але тегом чи фільтром стан ніхто не позначає. Akam1 лише думає, чи не завести два списки.
- **«З ким».** Фільтр за компанією в цих гілках не описує ніхто (**виправлено нижче, И:** у відгуках App Store фільтрують за кількістю людей). Зате компанія міняє спосіб вибору:
  - jthomas1127 бере 3 випадкові, а вирішує дівчина (див. **Ґ**);
  - пара по черзі: «She picks one, I pick one, back and forth etc...» ([коментар](https://www.reddit.com/r/boardgames/comments/1crfx7w/a_fun_technique_for_picking_what_game_to_play/l3zu47j/));
  - на ігровий вечір кожен додає по 3 ігри, а колесо вибирає 2 (Bahaus, [коментар](https://www.reddit.com/r/boardgames/comments/1khqliv/analysis_paralysis_made_a_board_game_picker/mraoqmj/));
  - зі своїм списком дивляться, «unless I'm watching something with family or friends» (timtamjimmyjam, [коментар](https://www.reddit.com/r/Letterboxd/comments/1w4jzok/are_you_taking_care_of_your_watchlist/p78ozky/)).

**З. Добірку на період люди роблять самі, а план наперед дратує.** Троє самі відбирають добірку на місяць (Jopling95 — 15 фільмів, katietatey — 10 книжок, minimalist_coach). Але відступають від неї, коли хочуть: «The key is to not keep it too prescriptive» (Jopling95). Під тим самим постом п'ятеро пишуть, що план наперед — це рутина, наприклад:
- «wouldnt this completely kill spontaneity» — Hi_Im_Marcel, [коментар](https://www.reddit.com/r/Letterboxd/comments/1yai7h3/how_do_you_manage_your_watchlist/19tievju2qcbm/);
- «it makes it feel like a chore» — luuk6416, [коментар](https://www.reddit.com/r/Letterboxd/comments/1yai7h3/how_do_you_manage_your_watchlist/19tkc10n9iztv/).

Для Someday це непрямий сигнал. Добірка на тиждень сама по собі не болить. Болить, коли її не можна змінити й вибрати поза нею. Прямо про Someday тут ніхто не пише.

**Побічні знахідки (поза П-2):**
- **Випадковий вибір повертає забуте** (підсилює **А**). «I like when I land on a movie I totally forgot I had in the watchlist» — THEpeterafro, [коментар](https://www.reddit.com/r/Letterboxd/comments/1wizbec/are_your_watchlist_actual_watch_list_or_just_a/paep98p/); «I always find several things I really want to read that I had completely forgotten about!» — \_\_The_Kraken\_\_, [коментар](https://www.reddit.com/r/books/comments/1enb49e/how_do_you_keep_track_of_a_long_tbr_list/lh7xzle/).
- **Рядок «навіщо зберегла»** (R2, Л21). Ще 3 незалежні голоси:
  - «I would pay so much money if letterboxd let me write a little note about why I am adding this movie to my watchlist.» — gray_flannel_dwarf, [коментар](https://www.reddit.com/r/Letterboxd/comments/1wizbec/are_your_watchlist_actual_watch_list_or_just_a/paffhet/);
  - «so I can remember WHY I put it there in the first place» — Mushkhushshu, [коментар](https://www.reddit.com/r/books/comments/1enb49e/how_do_you_keep_track_of_a_long_tbr_list/lh5whf7/);
  - «I've started making notes on where I heard about a book from» — MissHBee, ▲6, [коментар](https://www.reddit.com/r/books/comments/scivf6/do_you_edit_down_your_tbr_list_or_does_it_grow/huapwhf/).
- **Списки розпорошені** (R3, П1). «I have assorted watch lists across many platforms.» — bisexualdweebqueen, [коментар](https://www.reddit.com/r/Letterboxd/comments/1yai7h3/how_do_you_manage_your_watchlist/19tk6bdx0iwv9/). Вона рідко вибирає зі списку, бо гортає стрімінг.

#### Доповнення: магазини, Steam і Spotify, 22.12.2026

**Навіщо.** Після двох хвиль П-2 відкритими лишались «швидше», число 3, стан і «з ким». Тут закрито джерела, які раніше не відкрились або не були прочитані. Усе 🌐 публічне, без входу. Цитати звірено дослівно з текстом сторінок або з CSV.

| Джерело | Що відкрили | Результат |
|---|---|---|
| App Store, Game Shelf (Saku Studio) | [сторінка відгуків, us](https://apps.apple.com/us/app/id6469036106?see-all=reviews), сторінка gb, RSS | 20 оцінок у us, 4 відгуки про вибір |
| App Store, StoryGraph | [сторінка відгуків, us](https://apps.apple.com/us/app/id1570489264?see-all=reviews), RSS (84 відгуки, au і nl) | 1 відгук про випадкову добірку. Прочитано лише частину відгуків |
| App Store, Someday, FritterPop, Choice Maker | RSS і сторінки ще раз | нових голосів немає. Відгук `id5545578861` раніше цитували обірвано |
| Google Play, StoryGraph і Game Shelf | сторінка й пошук | сторінка StoryGraph прийшла порожньою; Game Shelf від Saku Studio у видимих результатах немає |
| StoryGraph roadmap, Up Next [S5] | усі 5 коментарів | про обмеження в 5 книжок ніхто не пише |
| Steam Community, Discovery Queue | 3 гілки | 1 корисна, решта про збої |
| Spotify Community, shuffle | 5 сторінок (раніше не відкривались) | про повтори й «справжній» shuffle, добірку з кількох ніхто не обговорює |
| Уже зібраний CSV, Google Play `ua`: Spin The Wheel | усі 38 відгуків. Критика цього джерела для П-2 не радить, додано за рішенням PM 22.12.2026 | 3 відгуки про вибір, решта — короткі оцінки, збої й прохання |
| Соцмережі конкурентів | Someday, Game Shelf, FritterPop, Choice Maker | на їхніх сайтах і сторінках у магазині посилань на соцмережі **немає** |
| StoryGraph в Instagram і Threads | обидва профілі | відкрились, але коментарі **видно лише після входу**. Не читали |
| Product Hunt, StoryGraph | 2 адреси | **не відкрилось**: 404 |

**И. Фільтр «скільки нас» перед вибором є.** Це спростовує запис у **Ж**, що фільтра за компанією не описує ніхто. Чотири людини, два продукти:
> «I’m going to use this to decide what to play and what is better than say for example, ‘today I have 6 people and 90 mins find me a game to put on the table’»
> — Beeen10!, `Game Shelf · us · 2026-07-07 · ★5 · id14274625304`

> «Was hoping for some sort of randomizer or suggestion tool that would help decide what to play next or make it easier to decide against games given a number of players»
> — StartlingGhosts, `Game Shelf · us · 2024-08-09 · ★4 · id11590578625`

Ще двоє:
- «adding the ability to sort by play time and player count was already nice- BUT ADDING A RANDOM SELECTION BUTTON? Oh that is perfect» — GiftGoofup, `Game Shelf · us · 2026-05-11 · ★5 · id14054328221`;
- «imagine I could tag what kind of games they are and search by game category, time it takes to play, # of players possible» — `Choice Maker · us · 2021-03-02 · ★2 · id7058752135`. Це той самий відгук, що й «random 3 choices».

**Межі.** Це **кількість** людей, а не **хто** вони. Фільтра на кшталт «з дітьми» чи «з партнером» так само не описує ніхто: [?] (у цих джерелах; голоси знайшлись у відгуках Sofa і Mapstr, див. «Ризик 4», **Г**). Усі голоси про настільні ігри, де кількість гравців — властивість гри. Чи переноситься це на прогулянку чи кіно: [?].

**І. Швидкість: 1 голос, але не про три.** Повний текст відгуку, який ми цитували обірвано:
> «This has helped remove that anxiety and make a quick decision when there is too many possible options.»
> — `Choice Maker · us · 2020-02-17 · ★5 · id5545578861`

Тобто одна людина сама каже, що випадковий вибір з довгого списку швидкий. Скільки пунктів вона тягне, з відгуку невідомо. Порівняння трьох з одним немає, і час ніхто не міряв.

**Ї. Контрголос: своя черга замість випадкових.** «I'd rather have my "up next" books on the home page rather than random selections from my TBR» — Taylor.Lynn, `StoryGraph · us · 2023-03-15 · ★3 · id9714203600`. Це за малу добірку, але складену самою людиною, а не випадкову.

**Й. Показане не має зникати назавжди.** Черга Steam не повертає того, що людина прогорнула:
> «I've viewed HUNDREDS of games, which will never show up in the list again.»
> — Name Lips, [Steam Community](https://steamcommunity.com/discussions/forum/1/135514823816457306/), 30.12.2017

У тій самій гілці Ocaña просить хоча б переглянути вже показане. Це чужі рекомендації, а не власний список, тож сигнал слабкий. Він узгоджується з правилом брифу §11 добирати варіанти з давно показаних.

**К. Колесо зі своїх пунктів, магазин `ua` (Spin The Wheel).** Троє з 38 описують, як вибирають колесом:
> «не знаю в шо пограть колесо створив що випаде в те і граю»
> — `Spin The Wheel · ua · 2025-07-14 · ★5 · 349afe2c`

> «Неймовірно виручає коли стільки рівнозначних справ, що не знаєш за що хапатися. Зробив собі колесо щ ними усіма - і не паришся. Що випало за те і берешся.»
> — `Spin The Wheel · ua · 2023-06-13 · ★5 · b05e86e4`

> «Я слабовольний человек, и самому очень страшно принимать решения. И тут меня спасает колесо. Во что поиграть? Что сделать?»
> — `Spin The Wheel · ua · 2022-05-15 · ★5 · 8b713be3`

- **Підтримує:** випадковий вибір допомагає, коли людина не може вирішити. Двоє прямо пишуть, що самі склали колесо. Третій відгук — другий голос про страх вибору після `id5545578861` (гіпотеза Г10).
- **Проти трійки:** двоє беруть **один** результат і приймають його («що випаде в те і граю»). Повторного вибору не описує ніхто. Це сигнал, що одного випадкового декому досить.
- **Межі.** Сила слабка. Два відгуки українською, третій російською. Другий — про справи, а не про дозвілля. Застосунок дає одне колесо й один результат, тож кількох варіантів ці люди там і не могли вибрати. Чи краще три, ніж один: [?].

**Стан («мало сил»):** нового немає, лишається [?].

#### Висновок для персон і моделі

| Твердження | Було | Стало |
|---|---|---|
| 3 випадкові варіанти допомагають вибрати швидше, ніж список чи один випадковий (Г4, [R:152](#L152), [R:170](#L170)) | дані не підтверджені | **Частково підтверджено (Reddit).** Що мала добірка, з якої людина вибирає сама, допомагає краще за весь список, — сильно: так роблять близько 20 людей, а весь список перевантажує (близько 8 голосів, **Г**, **Ґ**). Порівняння з одним випадковим: 2 голоси прямо за добірку (**Д**). Один випадковий теж працює, але з правом перекинути, а двом у Spin The Wheel досить і без нього (**К**). **[?] лишається:** чи це швидше (час ніхто не міряє; 1 голос каже «quick decision» про випадковий вибір з довгого списку, але не про три, **І**) і чому саме 3, а не 2–20. Перевіряємо на прототипі |
| Випадковий вибір разом з фільтром люди роками просять у StoryGraph ([R:111](#L111)) | спростовано критикою як «1 голос» ([R:127](#L127)) | **Підтверджено.** +34 голоси, коментарі 2021–2026, 3 злиті запити. Хибною була критика, а не [R:111](#L111) |
| Фільтр під момент — за станом («мало сил») чи «з ким» | [?] | **Частково, слабка (Reddit, Ж).** Стан при виборі враховують 3 голоси (втома після роботи, сонливість, потреба в легкому), але тегом чи фільтром його не позначає ніхто: [?]. «З ким» міняє спосіб вибору (вирішує партнер з трьох, по черзі). **Виправлено 22.12.2026 (И):** твердження «фільтра за компанією ніхто не описує» спростовано. За **кількістю людей** фільтрують або хочуть фільтрувати 4 голоси в 2 продуктах (середня, лише настільні ігри). За тим, **хто** ці люди («з дітьми»), — ніхто: [?]. **Уточнено 22.12.2026:** теги «з ким» 3 голоси таки ставлять і за ними знаходять, див. «Ризик 4», **Г** |
| «Інші три»: людина перетягує добірку, коли вона не підходить | 📄 бриф | **Частково підтверджено, середня (Reddit, Е).** 5 голосів вибирають знову, коли добірка чи випадковий пункт не підходить: складають новий короткий список, просять «a few more», кидають ще раз. Раніше (п. **Б** вище) таких голосів не знайшли |
| Вибір «спершу категорія, потім випадково всередині» (наш крок «дія → варіанти») | 1 голос (HN) | **Підтримано, середня (Reddit, Є):** ще 4 голоси, зокрема ▲32 |
| Someday: нової трійки до середи не отримати, і це болить | 🔒 факт про продукт | **Частково підтверджено:** 1 голос (`id10613977110`) — обмеження тижня зробило застосунок «less applicable», хоча людина «regularly used it before» |
| Повтори у випадковому виборі дратують (Л23) | 1–2 голоси | **Без змін по суті:** + 1 голос, що користується режимом без повторів у Choice Maker |

**Що це змінює.** Механіка трійки лишається гіпотезою, бо її ніщо не спростувало. Найсильніший новий сигнал — **фільтр перед випадковим вибором**: його просять частіше, ніж будь-що інше в цьому питанні. Це підсилює R4 і власні теги, а після **И** — і фільтр «скільки нас», але не саме «мало сил» чи «з дітьми».

**Що змінює Reddit (22.12.2026).** Механіка «дія → кілька випадкових варіантів → «Інші три»» тепер спирається на поведінку людей, а не лише на аналіз. Люди самі звужують довгий список до кількох пунктів, вибирають з них самі, а коли не підходить, вибирають знову. Що лишається [?]:
- чи це швидше;
- чи 3 — правильне число;
- чи захочуть люди позначати тегом стан і те, з ким саме вони проводять час (кількість людей — уже не [?], див. **И**).

Це все ще перевіряємо на прототипі й інтерв'ю.

### П-3. Як люди записують знайдене, коли застосунок не приймає «Поділитись»

**Питання** — П-3: *коли людина натрапляє на ідею в Instagram чи Safari, а застосунок не приймає «Поділитись», чи відкриває вона його й вставляє вручну, чи відкладає й забуває? Скільки кроків для неї ще прийнятно?*

**Чому саме воно.** В iOS PWA немає «Поділитись» (бриф §10). Планку запису «2 тапи й ~3 с» ([R:59](#L59)) виміряно всередині Нотаток, а не з іншого застосунку. Під загрозою R1 — обов'язкова вхідна планка.

#### Де шукали

Шукали лише там, куди радить критика. Усе — 🌐 публічне, без входу.

| Джерело | Що відкрили | Результат |
|---|---|---|
| Уже зібрані CSV, App Store: Sofa, mymind, Mapstr, Someday, FritterPop | пошук за словами share sheet, share extension, widget, shortcut, lock screen, copy, paste, friction, manually | Sofa: 6 про «Поділитись», 12 про віджети й ярлики; mymind: 6 і 9; Mapstr: 1 і 2. Someday і FritterPop — нічого про запис |
| Уже зібрані CSV, Google Play українською: нотатники й вішлисти (нотатка [09](notes/09-ukrainian-audience.md)) | віджет, ярлик, поділитись, скопіювати, вставити | Google Keep: 56 із 1343 відгуків — про віджет; Rewish: 2 про вставлене посилання |
| App Store, mymind — інші країни | RSS-стрічки | не потрібно: у CSV уже 317 відгуків з 13 країн |
| Instagram Help Community | головна, пошук «saved posts», стаття про збережене | **не прочиталось**: сторінка віддає лише «Help Center» без вмісту |
| Meta Community Forums | головна | 12 гілок, жодної про Instagram |
| Product Hunt, mymind | [/products/my-mind/reviews](https://www.producthunt.com/products/my-mind/reviews), 2 запуски | 13 відгуків, коментарів до запусків не видно |
| Product Hunt, FritterPop | пошук, 3 сторінки | сторінки немає |
| DOU-форум | пошук, головна форуму, тег Product | **пошук не працює**: 404 або результати лише через JavaScript; у заголовках гілок немає теми запису |
| Reddit: r/Instagram, r/productivity, r/PWA, r/iOSProgramming | — | автоматично **не прочиталось**: Reddit відмовляє автоматичному доступу (див. П-1). Пізніше авторка зберегла вручну 12 гілок з r/productivity і r/ADHD, див. «Доповнення: Reddit» нижче |

#### Що знайшли

**А. Без «Поділитись» запис стає тертям, і частину ідей не записують.** *Підтверджено, сила середня:* 5 голосів у 2 продуктах, плюс Л17 (сильна).

> «I'd be more apt to spring for the paid version if there was a way to add things from safari using the share sheet. Sometimes while I'm browsing I'd love to add something but having to context switch and do a search in the app makes it a little bit too much friction.»
> — `Sofa · ca · 2022-12-01 · ★4 · id9350969358`

> «No share sheet? You mean I have to manually add them to the app?»
> — `Sofa · us · 2021-08-19 · ★3 · id7711741654`

> «Right now I have to search for the app, then open it, then click on the bar, then type. Because of this, I sometimes get too lazy and omit jotting something down.»
> — `mymind · us · 2024-06-16 · ★4 · id11387854892`

> «The biggest hurdle is the "moment of entry." I'd love to see ways to reduce friction when I'm in the middle of something… and want to log it instantly without fully diving into the app.»
> — `Sofa · us · 2026-04-07 · ★5 · id13934412806`

**Б. Що роблять замість «Поділитись».** Шляхи в обхід застосунку, а не вручну в ньому:
- надсилають собі на пошту: «otherwise I just email myself the link to remind me» — `Sofa · ca · 2021-03-21 · ★4 · id7127356437`;
- збирають в іншому застосунку й переносять пізніше: «I currently use MusicBox for this and transfer manually to Sofa» — `Sofa · us · 2022-06-22 · ★1 · id8801095217`.

Чи повертаються потім до цього: [?]. Один голос про інструмент для збереження: «Most of which I never came back to again» — Hampus Persson, Product Hunt, mymind (≈2023).

**В. Коли «Поділитись» є, його хвалять.**
- «the share extension is very nice and makes saving fun» — `mymind · us · 2026-09-10 · ★1 · id14532207558` (★1 за інше);
- «Now with the new share sheet working so well on iPad I can honestly say this app is a joy to save things into» — `mymind · au · 2024-01-11 · ★5 · id10811173607`;
- «everytime I see an app I want to try I share it to Sofa and it'll add it to my "apps to check out" stack» — `Sofa · us · 2025-04-01 · ★5 · id12491423594`.

Тобто «Поділитись» у mymind — не біль, а те, за що люди його цінують.

**Г. Друга дорога — віджет або ярлик для швидкого запису.** Просять у Sofa й mymind:
- «a widget to quick add things» — `mymind · ca · 2021-05-04 · ★5 · id7296879114`;
- «Maybe a widget or shortcut integration would help» — `mymind · gb · 2025-05-04 · ★3 · id12618878887`;
- «My only improvement would be seeing an add activity widget» — `Sofa · us · 2023-06-07 · ★5 · id10009614067`.

Українською в Google Keep віджет — окрема велика тема: 56 відгуків із 1343, переважно про те, що він зламався або незручний. Для частини людей застосунок без віджета втрачає сенс:
- «Хороший додаток, але не вистачає виносного віджета швидкої нотатки...» — Google Keep, ua, 2021;
- «вже не добавляється віджет, а без нього не дуже потрібний» — Google Keep, ua, 2018;
- «перестав додаватися віджет, який так полегшував життя» — Google Keep, ua, 2018.

**Д. Вставити посилання вручну — нормально, якщо решта підтягується сама.** 2 українські голоси, Rewish:
- «Подобається, що можна просто вставити посилання на товар і все інше автоматично підтягнеться» — Rewish, ua, 2026;
- «Не треба ніде окремо записувати бажанки. Просто скопіював і закинув у вішлист.» — Rewish, ua, 2024.

**Е. Скільки кроків прийнятно.** Числа ніхто не називає: [?]. Відомо лише, що «знайти застосунок → відкрити → тапнути поле → набрати» — це 4 кроки, які в mymind уже названо «too much friction». Те саме з «context switch and do a search» у Sofa.

#### Доповнення: Reddit, 21.12.2026

**Як зібрали.** Авторка вручну відкрила гілки й зберегла їх як JSON (`гілка/.json`). Це 12 гілок: 10 з r/productivity, 2 з r/ADHD, разом 278 коментарів, усе 🌐 публічне. Сирі файли лежать локально в `research/forums/raw/` і в репозиторій не входять. Цитати звірено з JSON дослівно. Як голоси не рахували:
- рекламу продуктів від їхніх авторів (Dewey, Stashwise, findy.so та інші);
- авторів двох гілок, які досліджують власний продукт (Ok-Landscape-951, Routine-Astronaut-7).

| Гілка | ▲ | Коментарів |
|---|---|---|
| [What do you do when you find something online that you want to remember later?](https://www.reddit.com/r/productivity/comments/1va1iew/what_do_you_do_when_you_find_something_online/) | 70 | 117 |
| [how do you guys actually save stuff to come back to later?](https://www.reddit.com/r/productivity/comments/1sdzhb4/how_do_you_guys_actually_save_stuff_to_come_back/) | 6 | 18 |
| [Where do you save stuff you want to come back to, and do you ever actually find it again and use it?](https://www.reddit.com/r/productivity/comments/1yg559f/where_do_you_save_stuff_you_want_to_come_back_to/) | 7 | 19 |
| [How do you capture thoughts before you forget them?](https://www.reddit.com/r/productivity/comments/1tucihz/how_do_you_capture_thoughts_before_you_forget_them/) | 30 | 71 |
| [How do you capture ideas before they disappear?](https://www.reddit.com/r/productivity/comments/1v6cfg8/how_do_you_capture_ideas_before_they_disappear/) | 8 | 24 |
| [How do you organize all the random things you learn?](https://www.reddit.com/r/productivity/comments/1ukohda/how_do_you_organize_all_the_random_things_you/) | 16 | 18 |
| [How do you organize hundreds of saved posts across Instagram and TT?](https://www.reddit.com/r/productivity/comments/1uy5wcc/how_do_you_organize_hundreds_of_saved_posts/) | 3 | 14 |
| [Forgetting entire movies/series/books](https://www.reddit.com/r/ADHD/comments/1tsznje/forgetting_entire_moviesseriesbooks/) (r/ADHD) | 202 | 73 |
| ще 4 гілки (r/productivity, r/ADHD) | — | без прямих цитат нижче |

**Ж. Якщо треба відкрити інший застосунок і набрати, люди не записують.** Сигнал **А** підтверджено незалежними голосами поза відгуками:
> «I'll think "oh I should come back to this later" and then I just… don't save it because the process is kind of annoying?? like I have to stop, open another app, type something»
> — Jell01, [пост гілки](https://www.reddit.com/r/productivity/comments/1sdzhb4/how_do_you_guys_actually_save_stuff_to_come_back/), 2026-04-06

> «love Google Notes, but opening the app, typing, and all that feels too much work»
> — CommunicationAny6628, [коментар](https://www.reddit.com/r/productivity/comments/1va1iew/what_do_you_do_when_you_find_something_online/p0mmy60/), 2026-07-30

> «If a thought takes more than a few seconds to capture, I know I won't stick with it.»
> — Interesting_Iron235, [коментар](https://www.reddit.com/r/productivity/comments/1tucihz/how_do_you_capture_thoughts_before_you_forget_them/opaz8j6/), 2026-06-02

Те саме кажуть liftcookrepeat («If it feels like work, it won't stick», [коментар](https://www.reddit.com/r/productivity/comments/1sdzhb4/how_do_you_guys_actually_save_stuff_to_come_back/oem7fib/)) і Idea_Guyz (папки, пошук застосунку, зайва кнопка, [коментар](https://www.reddit.com/r/productivity/comments/1tucihz/how_do_you_capture_thoughts_before_you_forget_them/ophfd51/)).

**З. Обхідні шляхи.** Пишуть собі в месенджер, на пошту чи SMS. Це найчастіша відповідь. Ще роблять скріни й лишають вкладки відкритими: «so i currently have 473 open tabs on my phone» — BellaNya, ▲61, [коментар](https://www.reddit.com/r/productivity/comments/1va1iew/what_do_you_do_when_you_find_something_online/p0kjkiw/).

**И. Прийнятний шлях без «Поділитись» описано прямо.** Один голос, Android, віджет швидкого додавання в Trello:
> «Now I can copy something like a url, hit Home, click that icon, paste, enter. Done.»
> — paulio10, [коментар](https://www.reddit.com/r/productivity/comments/1sdzhb4/how_do_you_guys_actually_save_stuff_to_come_back/oeqzfsx/), 2026-04-07

Тут 5 дій, але без пошуку застосунку і без навігації в ньому: після тапу поле вже готове до вставлення. Це майже наш шлях у PWA, якщо застосунок відкривається одразу в поле запису.

**І. «Поділитись» знову хвалять.**
- Yutenji2020 про Stash, [коментар](https://www.reddit.com/r/productivity/comments/1va1iew/what_do_you_do_when_you_find_something_online/p0k36zy/);
- «Fastest capture wins in the moment: share sheet into one inbox» — TheProductiveMagpie, [коментар](https://www.reddit.com/r/productivity/comments/1va1iew/what_do_you_do_when_you_find_something_online/p1frvnc/);
- jillianmd про Later, [коментар](https://www.reddit.com/r/productivity/comments/1yg559f/where_do_you_save_stuff_you_want_to_come_back_to/19u4h32jbtmat/).

**Побічні знахідки (поза П-3):**
- **До збереженого рідко повертаються.** Сигнал сильний:
  - «Save it to notes and never see it again.» — Think_Application373, ▲95, [коментар](https://www.reddit.com/r/productivity/comments/1va1iew/what_do_you_do_when_you_find_something_online/p0itiyz/);
  - «I screenshot it then never look at it again.» — Bubbly-Manufacturer, ▲33, [коментар](https://www.reddit.com/r/productivity/comments/1va1iew/what_do_you_do_when_you_find_something_online/p0kuorn/);
  - «if its the second one [someday inspiration], almost nobody ever goes back to look at that stuff» — Individual-Card4437, [коментар](https://www.reddit.com/r/productivity/comments/1yg559f/where_do_you_save_stuff_you_want_to_come_back_to/19tvoliawv3ts/).

  Контрсигнал: списки «куди поїхати» й «що почитати» дають варіанти, коли є час. «now if I want to read something or travel somewhere I basically have options available» — Immediate_Rise4410, [коментар](https://www.reddit.com/r/productivity/comments/1va1iew/what_do_you_do_when_you_find_something_online/p0nehxi/). Тобто людям потрібні списки, біль у тому, що збережене мертве.
- **Рядок «навіщо зберегла»** (R2, Л21). 6 незалежних голосів:
  - mkmindone, [коментар](https://www.reddit.com/r/productivity/comments/1yg559f/where_do_you_save_stuff_you_want_to_come_back_to/19txwje3qqwit/);
  - Ianov5, [коментар](https://www.reddit.com/r/productivity/comments/1yg559f/where_do_you_save_stuff_you_want_to_come_back_to/19ttshknjb1us/);
  - taisei_ide: «The idea alone doesn't survive but the reason usually does.», [коментар](https://www.reddit.com/r/productivity/comments/1v6cfg8/how_do_you_capture_ideas_before_they_disappear/ozrn76h/);
  - zheniavasiliev, [коментар](https://www.reddit.com/r/productivity/comments/1va1iew/what_do_you_do_when_you_find_something_online/p0lgwe6/);
  - Rad-Tech2020, [коментар](https://www.reddit.com/r/productivity/comments/1ukohda/how_do_you_organize_all_the_random_things_you/ouys2gd/);
  - tchastain26 (ще й «хто порадив»), [коментар](https://www.reddit.com/r/productivity/comments/1va1iew/what_do_you_do_when_you_find_something_online/p0jokp0/).
- **Не впорядковувати під час запису.**
  - «Nothing gets organized when I capture it.» — DrummerAdditional330, [коментар](https://www.reddit.com/r/productivity/comments/1ukohda/how_do_you_organize_all_the_random_things_you/ov38zxw/);
  - athensinapril скидає все в одну колекцію, бо вибирати папку довго, [пост гілки](https://www.reddit.com/r/productivity/comments/1uy5wcc/how_do_you_organize_hundreds_of_saved_posts/);
  - Aqalix: ускладнення запису змушує вагатися, [коментар](https://www.reddit.com/r/productivity/comments/1v6cfg8/how_do_you_capture_ideas_before_they_disappear/ozpuj0q/).

  Це стосується того, чи вимагати дію, групу чи тег під час запису (З10).
- **Щотижневий перегляд** радять часто. Але це практика «тренера», нав'язувати її не варто (бриф §5).
- **«Виконано»** (Л19). У r/ADHD (▲202) люди забувають, що вже бачили чи читали, і ведуть для цього Letterboxd або Goodreads. Приклади: stolenstitch, [коментар](https://www.reddit.com/r/ADHD/comments/1tsznje/forgetting_entire_moviesseriesbooks/ooyvc2e/); vanityprojects, [коментар](https://www.reddit.com/r/ADHD/comments/1tsznje/forgetting_entire_moviesseriesbooks/oozon05/).

#### Доповнення: прогалини П-3, 22.12.2026

**Навіщо.** Відгуки й Reddit уже зібрано вище. Тут лише джерела, які минулого разу не прочитались, і те, що лишалось [?]. Усе — 🌐 публічне, без входу. Цитати з DOU, WebKit і GitHub звірено з текстом сторінок, цитати Notion — з [googleplay-ua-2026-12-21.csv](reviews/googleplay-ua-2026-12-21.csv).

| Джерело | Результат |
|---|---|
| Google Play, mymind і Mapstr | **не прочиталось**: сторінки відкриваються без відгуків |
| Google Play українською, Notion (уже зібраний CSV, 429 відгуків) | 2 голоси про «Поділитись», 4 про незручний або повільний застосунок на телефоні |
| Product Hunt: Sofa, Someday, Mapstr | Sofa — 34 коментарі, 1 про «Поділитись» (не з'являлось на iPad, допоміг перезапуск); Someday і Mapstr — нічого про спосіб запису |
| Соцмережі: Instagram mymind, Mapstr, Sofa | профілі відкрились, **коментарів без входу не видно** |
| Соцмережі: X (mymind, Sofa), Threads (mymind) | **не прочиталось**: відмова в доступі |
| Instagram Help Community | знову **не прочиталось** |
| DOU | 7 гілок про нотатки, знайдені через вебпошук; 2 довгі прочитано не повністю |
| Форуми розробників про PWA (замість r/PWA і r/iOSProgramming, бо Reddit відмовляє автоматичному доступу) | [WebKit Bugzilla 194593](https://bugs.webkit.org/show_bug.cgi?id=194593), Hacker News, Discourse Meta, GitHub |

**Ї. iOS PWA не приймає «Поділитись»: підтверджено.** Запит на Web Share Target у WebKit відкрито 13.02.2019, статус досі NEW, останній коментар — 04.12.2026. На Android установлений PWA з'являється в меню «Поділитись».

> «On Android, an installed PWA can appear in the share sheet through the Web Share Target API, so this takes one tap. On iOS, users have to take a screenshot or copy and paste a link.»
> — niamh.mantell, [коментар 23](https://bugs.webkit.org/show_bug.cgi?id=194593#c23), 2026-12-04

Це розробник вебзастосунку для поїздок, куди люди несуть ідеї з Instagram і TikTok. Наш випадок майже такий самий, але це слова розробника про своїх користувачів, а не голос людини.

> «PWA apps have nothing to offer users except copy and paste :(»
> — rups, [коментар 18](https://bugs.webkit.org/show_bug.cgi?id=194593#c18), 2026-03-29

**Й. Ярлик (Shortcuts) — радше не вихід.** Він може стояти в меню «Поділитись», але посилання відкриває в Safari: «This opens the page in Safari, not in the installed PWA» — mhboon, [GitHub](https://github.com/mhboon/tasklister/issues/22), 2026-11-21. Це 1 джерело, на пристрої не перевірено. Про віджети й швидкі дії іконки для PWA на iOS даних немає: [?].

**К. «Поділитись» чекають і українські користувачі.** 2 голоси, Google Play, Notion:
- «Не прикріпляється картинка з меню фото - поділитися- Notion. Створюється пуста нотатка, без фото чи скріншоту. Робить для мене безсенсовне використання нажаль.» — `Notion · 2023-03-01 · ★3 · …9c9d0221`;
- «Сделайте импорт через Поделиться таким как у Pocket. И будет идеально» — `Notion · 2021-02-07 · ★4 · …2de742` (російською).

**Л. Обхідний шлях той самий: пишуть собі в месенджер.** 3 голоси на DOU, перші українською:
- «Скільки не намагався зробити організованіше, все одно закінчувалось месенджером з самим собою для оперативних нотаток» — Serhii Tyshchenko, [коментар](https://dou.ua/forums/topic/51585/#2911268), 2024-12-12;
- «всіляке не дуже важливе в чатику з собою» — Yaroslav, [коментар](https://dou.ua/forums/topic/51585/#2911938), 2024-12-14;
- автор статті Dmytro Karnaukhov про стандартні нотатки: «я почав заходити туди все рідше», тому радить збережені повідомлення в месенджерах, [GameDev DOU](https://gamedev.dou.ua/blogs/convenient-tools-for-game-designers/), 2023-02-06.

Ще один голос — за запис без упорядкування: «Дуже часто потрібно записати швидко і немає часу на продумування структуризації, тегів» — Hlib Pylypets, [коментар](https://dou.ua/forums/topic/51585/#2910947), 2024-12-12.

Межа: на DOU айтівці, і йдеться про нотатки загалом, а не про хобі.

**М. Notion незручний з телефона.** 6 голосів:
- «дуже незручно користуватись с телефону чи планшету» — `Notion · 2024-06-05 · ★3 · …3c1c15`;
- «хотілося б щоб додаток для смартфону був зручнішим» — `Notion · 2021-03-14 · ★4 · …d7c505`;
- «мобильное приложение медленное» — `Notion · 2024-04-18 · ★5 · …110b7f`;
- «Додаток жахливо працює що на MacBook що на моєму телефоні» — `Notion · 2022-10-17 · ★1 · …ea7cd`;
- «notion дуже повільний, інтерфейс з тел взагалі жах» — Peter Zhuk, [DOU](https://dou.ua/forums/topic/54433/#2981765), 2025-06-27;
- «notion на телефоні ще гірший» (за Obsidian) — Андрій, [DOU](https://dou.ua/forums/topic/43636/#2630518), 2023-05-27.

Контрсигнал, 1 голос: «на телефоні не завжди все виглядає зручно, але в більшості мені підходить» — Yurii Kupchyn, [DOU](https://dou.ua/forums/topic/54433/#2981779), 2025-06-27.

**Чого не знайшли.** Скільки кроків прийнятно і чи вкладається наш шлях у секунди, не каже ніхто: [?]. Це покаже лише прототип на iPhone.

#### Висновок для персон і моделі

| Твердження | Було | Стало |
|---|---|---|
| Запис без «Поділитись» вкладається в секунди (ризик 3; бриф §10) | гіпотеза | **Не підтверджено, дані свідчать проти.** Ручний шлях з перемиканням між застосунками люди прямо називають тертям, і частину ідей через це не записують (5 голосів, Sofa і mymind; і ще 5 незалежних голосів на Reddit). Альтернативи, які люди просять, — «Поділитись», віджет, ярлик. **22.12.2026:** «Поділитись» для PWA на iOS недоступне (п. Ї), ярлик відкриває Safari, а не PWA (п. Й, 1 джерело), про віджет даних немає: [?]. Чи вкладається наш шлях у секунди: [?] |
| mymind: головний шлях запису — «Поділитись», і це біль теперішніх способів (personas.md, П1) | 🔒 факт, поданий як біль | **Спростовано як біль.** «Поділитись» люди в mymind хвалять. Біль — вхід, онбординг і paywall. Для нас «Поділитись» — це планка, до якої PWA не дотягує |
| Планка ринку — 2 тапи й ~3 с ([R:59](#L59)) | 🔒 факт | **Уточнено.** Це планка всередині застосунку. Для ідеї з Instagram чи Safari ринкова планка — «Поділитись» або віджет. Наш шлях довший: скопіювати → вийти на початковий екран → відкрити застосунок → «+» → вставити |
| Вставити посилання вручну — прийнятно | [?] | **Частково:** прийнятно, коли назва й обкладинка підтягуються самі (2 голоси, Rewish, українською) |
| Скільки кроків прийнятно | [?] | **Частково (Reddit, слабка).** Числа ніхто не називає. Важить, чи треба шукати застосунок і поле. «Відкрити застосунок і набрати» — уже «too much work», а «скопіювати → Home → іконка → вставити → enter» людина назвала прийнятним (1 голос) |
| Людина записує ідею одразу, а не відкладає | 📄 бриф §4 | **[?], з сильнішим сигналом проти:** без «Поділитись» люди відкладають (пишуть собі в месенджер чи на пошту, роблять скрін, лишають вкладку відкритою) або пропускають. Відгуки й Reddit кажуть одне й те саме. **22.12.2026:** те саме про месенджер кажуть 3 голоси на DOU (п. Л) |
| Notion: дошка вимагає структури, яку людина не підтримує (personas.md, П1) | [?] | **Уточнено, 22.12.2026.** Підтверджено інший біль: з телефона Notion незручний або повільний (6 голосів, п. М). Про структуру — досі [?] |

**Що це змінює.** R1 — не лише вхідна планка, а місце, де ми **нижче** ринку для ідей з інших застосунків. Що варто розглянути PM (бриф не змінюю):
- екран запису, що відкривається одразу з початкового екрана й одразу готовий до вставлення (Reddit, п. И: такий шлях людина вважає прийнятним);
- не вимагати під час запису ні дії, ні групи, ні тегу (Reddit, побічні знахідки; З10);
- автозаповнення назви з посилання;
- на Android «Поділитись» для PWA можливе (п. Ї), на iOS — ні. Чи робити його лише для Android — рішення PM;
- перевірити на iPhone, чи справді ярлик відкриває Safari і чи доступні PWA віджет та швидкі дії іконки.

### Ризик 4. Чи П2–П4 — та сама людина, якій вистачає тегів і груп

**Питання** — пункт 4 [ризикованого списку](notes/personas-review.md): *«П2–П4 — та сама людина, тому їх закривають теги й групи без окремих функцій»* (P43, ❌). Окремого точкового питання П-4 в критиці немає. Вона пише, що ризик 4 закриває П-1, тому джерела взято з П-1.

**Чому саме воно.** Через це твердження в MVP немає нічого спеціально для П2–П4. Його розділено на дві частини: чи це одна людина і чи вистачає їй тегів та груп.

#### Де шукали

Дата: 22.12.2026. Усе — 🌐 публічне, без входу.

| Джерело | Що відкрили | Результат |
|---|---|---|
| Уже зібрані відгуки App Store | [CSV](reviews/appstore-2026-12-21.csv), 1843 відгуки: пошук за словами про партнера, дітей, друзів, спільний доступ, теги, втому, нове; знайдене прочитано | **основне джерело**, голоси нижче |
| Уже зібрані відгуки Google Play українською | [CSV](reviews/googleplay-ua-2026-12-21.csv): «спільн», «чоловіком», «дружина», «родиною» | 4 голоси, Google Keep, про покупки й справи |
| Reddit, 27 гілок П-1 і П-2, збережених авторкою | повторне читання під це питання | 3 голоси |
| App Store: Someday, FritterPop | сторінки з відгуками | по 1 відгуку, не про це. RSS-стрічки порожні |
| Google Play: Mapstr, Check Marks, Buckist, Bucket | сторінки застосунків | **не прочитались**: без JavaScript відгуків немає |
| Product Hunt: Mapstr, Sofa, mymind | сторінки й коментарі | Mapstr — 1 відгук про друзів і теги; Sofa — 0; mymind — 404 |
| Chrome Web Store, Pick the Hobby! | сторінка відгуків | 0 відгуків |
| sasq.ca, eatawhale.com, Notion Template Gallery | сторінки | коментарів людей немає |
| Instagram (Mapstr, Sofa), Facebook (Mapstr) | сторінки профілів | коментарів без входу не видно |
| Reddit, Threads | — | **відмовляють** автоматичному доступу |

**Застереження.** Нових відгуків майже немає: відповідь дають уже зібрані голоси, прочитані під іншим кутом. Це фільми, книжки, ресторани й настільні ігри, а не хобі. Українських голосів про спільне дозвілля немає.

#### Що знайшли

**А. Одна людина вибирає і для себе, і для «нас» (П1 + П3).** *Підтверджено, сила середня:* 6 відгуків у 2 продуктах і 2 голоси на Reddit.

> «I keep track of all my movie watching for myself, with my spouse, and with the kids. All with different tags and lists so when we're ready to watch something it's easy to find something!»
> — `Sofa · us · 2024-07-08 · ★5 · id11471187334`

> «I then makes lists of what I want to watch, with separate lists for my wife and for us both together.»
> — `Sofa · us · 2024-02-24 · ★5 · id10974787313`

Ще:
- список для побачень поруч зі списками своїх платівок і застосунків — `Sofa · id10111028854`;
- окремий список на кожного друга — `Sofa · id9567357206`;
- теги на кожного друга поруч зі своїми прогулянками й музикою — `Mapstr · id1313910302`;
- «cheap food» і «date night» в одному каталозі — `Mapstr · id1791459206`;
- timtamjimmyjam дивиться зі свого списку, «unless I'm watching something with family or friends» ([коментар](https://www.reddit.com/r/Letterboxd/comments/1w4jzok/are_you_taking_care_of_your_watchlist/p78ozky/));
- disccollector: див. **Б**.

**Б. Одна людина тримає і знайоме, і нове (П1 + П4).** *Підтверджено, сила середня:* 5 відгуків Mapstr і 1 голос на Reddit.
- «places I love and the places I want to try» — `Mapstr · gb · 2018-07-24 · ★5 · id2961484664`. Те саме: `id1923428348`, `id1396890842`, `id5558187656`, `id2710112673`.
- disccollector вибирає разом з дружиною з великої колекції, а нове має перевагу: «games we've not played before should be chosen over played games» ([пост гілки](https://www.reddit.com/r/boardgames/comments/1crfx7w/a_fun_technique_for_picking_what_game_to_play/), ▲35). Це П3 і П4 в одній людині.

**В. Одна людина в різному стані (П1 + П2).** *Частково, слабка:* 2 голоси.
- «quickly find the perfect thing to complement my mood or situation» — `Sofa · us · 2022-07-03 · ★5 · id8837973061`. Та сама людина записує поради інших.
- Akam1 ділить один список на важке й те, що годиться «to enjoy time after work», і думає, чи не завести два ([коментар](https://www.reddit.com/r/Letterboxd/comments/1wizbec/are_your_watchlist_actual_watch_list_or_just_a/paes69p/)).

Тегом «мало сил» не користується ніхто: [?]. Голосу, в якому були б усі чотири ситуації, теж немає.

**Г. Теги «з ким» допомагають вибрати.** *Підтверджено частково, сила середня:* 3 голоси у 2 продуктах. Раніше в П-2 (**Ж**, **И**) стояло, що підтверджено лише кількість людей, а за тим, **хто** поруч, не вибирає ніхто. **Це спростовано.**
- `id11471187334` (див. **А**): теги й списки «з ким», щоб було легко знайти, «when we're ready to watch something».
- «I'll make separate tags for each of my friends so I can remember where they like to eat» — `Mapstr · us · 2016-01-09 · ★5 · id1313910302`.
- «My wife and I would get so annoyed looking at all the lists to pick a spot»; розв'язанням стали теги: «You can tag as many places as you want with as many tags as you want and search em all with one tap» — `Mapstr · us · 2017-09-15 · ★5 · id1791459206`.

Поруч — прохання тегу з кількістю гравців (`Choice Maker · id7058752135`). Межі: теги тут допомагають **знайти**, а не фільтрують випадковий вибір. Частина людей для цього веде окремі списки, а не теги. Чи це швидше, ніхто не міряв.

**Ґ. Коли каталог спільний, тегів не вистачає: люди хочуть вести його вдвох.** *Сила сильна:* 12 відгуків у 3 продуктах (Sofa — 5, Mapstr — 6, Choice Maker — 1).

> «some way to collaboratively make lists with another person would make this even better imo»
> — `Sofa · ca · 2024-11-20 · ★5 · id11972855447`

> «I'm rarely doing that alone. I really wish there was a way for my travel partner and I to add both of our destinations to one map.»
> — `Mapstr · us · 2019-04-15 · ★3 · id4018689152`

> «when my spouse and other family members are home alone to cook, they're not able to access the lists we've made since it was started on my phone»
> — `Choice Maker · us · 2021-05-06 · ★4 · id7306268915`

- Для декого це причина піти: «i will have to get something else because i can't share my apps contents with anyone else» — `Sofa · us · 2025-01-03 · ★2 · id12141986424`.
- Решта прохань: Sofa `id7110974759`, `id7530787531`, `id12011178865`; Mapstr `id1229823146`, `id1776188961`, `id2710112673`, `id8629486183`, `id11643129110`.
- Де спільний каталог є, його хвалять: «mettre en commun nos cartes, en famille, est très pratique» («об'єднувати наші карти в родині дуже зручно») — `Mapstr · fr · 2024-06-23 · ★5 · id11414537613`.
- Українською спільні списки ведуть у Google Keep, але для покупок і справ (4 голоси): «Зручний додаток для спільного ведення різних списків справ/покупок всією родиною» — `87a9074b`. Про дозвілля: [?].
- Контрсигнал: люди з **А** ведуть каталог для «нас» самі й задоволені. Тобто для частини П3 досить одного телефона. Яка це частка: [?].

#### Висновок для персон і моделі

| Твердження | Було | Стало |
|---|---|---|
| П3 — та сама людина, що й П1 | гіпотеза | **Підтверджено, середня** (**А**) |
| П4 — та сама людина, що й П1 | гіпотеза | **Підтверджено, середня** (**Б**), але відгуки з одного продукту, Mapstr |
| П2 — та сама людина, що й П1 | гіпотеза | **[?], слабка:** 2 голоси (**В**) |
| Теги «з ким» допомагають П3 вибрати | [?] | **Частково підтверджено, середня** (**Г**). Чи швидше і чи як фільтр випадкового вибору: [?] |
| П3 вистачає тегів, окремої функції не треба | дизайнерське рішення, подане як факт | **Спростовано для спільного каталогу** (**Ґ**): теги допомагають вибрати, коли каталог веде одна людина, але не дають вести його вдвох |
| П2 вистачає тегів («мало сил») | гіпотеза | **[?]:** тегом стан не позначає ніхто |
| П4 вистачає груп «перевірене» / «хочу спробувати» | гіпотеза | **Частково, середня:** такий поділ люди роблять самі (**Б**, Л9). Чи переносять дії після спроби: [?] |

**Що це змінює.** Теги отримали підтримку саме для «з ким». Для П3 MVP закриває вибір разом з одного телефона, але не спільне ведення каталогу. Обсяг MVP не змінюю: обміну в ньому немає за брифом §6. Чи додати спільний каталог у «Після MVP», вирішує PM.

## 6. ТЕХНІЧНІ МЕЖІ PWA

Дата: 22.12.2026. Повний розбір із цитатами — у [notes/11-pwa-limits.md](notes/11-pwa-limits.md). Розділ стоїть наприкінці, щоб не зсунути посилання `R:NNN`. Джерела 🌐: MDN і його дані сумісності, WebKit, Chrome, Apple, Microsoft. CORS перевірено запитами curl.

| Можливість | iPhone | Android |
|---|---|---|
| Приймати «Поділитись» | **ні** (задача WebKit відкрита з 2019) | **так**, Chrome 76+, якщо встановлено |
| Ярлики на іконці | **ні** | **так**, до 3 |
| Віджет | **ні** | **ні** (є лише у Windows 11) |
| Кнопка «Вставити» з буфера | так, але 2 дотики (наш і системний) | так, з дозволом |
| Клавіатура одразу після запуску | [?] | [?] |
| Назва з посилання | YouTube, Vimeo, Spotify — так; Instagram — ні | те саме |
| Дані не зникають | так, якщо застосунок встановлено на початковий екран | так |

**Висновок.** Бриф §10 підтверджено: на iPhone запис з Instagram — лише через перемикання й вставлення. Нове: на Android «Поділитись» і ярлик доступні, а бриф їх поки не використовує. Можливий обхід на iPhone через «Команди» не перевірено (**[?]**: чи відкриється встановлений застосунок, а не Safari). Питання до PM і перевірки на пристрої — у нотатці.

## 7. ПРОГАЛИНИ, ЗНАЙДЕНІ ПІД ЧАС РОБОТИ НАД IA

Дата: 23.12.2026. Їх виявили [sitemap.md](../sitemap.md) і [flows.md](../flows.md). Розділ стоїть наприкінці, щоб не зсунути посилання `R:NNN`.

### Закрито: чи бачить встановлений застосунок дошку із Safari

**Ні, на iPhone це окремі сховища.** Коли людина додає сайт на початковий екран, iOS 17.2+ копіює лише cookies: «No other kind of local storage is copied over», «no other website data is shared» (🌐 [WebKit, Safari 17.2](https://webkit.org/blog/14787/webkit-features-in-safari-17-2/)). Наші дані лежать в IndexedDB. Що вона теж не копіюється — висновок із цих цитат, на пристрої не перевіряли.

**Що це змінює.** Розділ 6 каже, що дані не зникають у встановленому застосунку. Доповнення: дошка, заповнена до встановлення, в ньому не з'явиться. Тому підказка про встановлення просить спершу встановити, а якщо дії вже є, радить перенести їх резервною копією (sitemap.md, стани Дошки; flows.md, E3).

### Відкрито: даних немає

| Питання | Де виникло | Що є зараз | Як перевірити |
|---|---|---|---|
| Чи шукають люди виконане | Екран «Виконано» тримається лише на R3 | Л19, сила середня; прив'язку підтвердив PM | Інтерв'ю |
| Чи впізнає людина запис, у якому є лише посилання з Instagram | R1, R2: посилання стає назвою | [?]. Назву з Instagram не отримати (розділ 6) | Тест прототипу |
| Чи не крутять люди «Інші три» замість вибору | Main job: трійки не закінчуються | [?] | Тест прототипу |
| Чи має тег, вибраний над діями, діяти й над трійкою | R4: у брифі це два окремі фільтри | [?] | Рішення PM, потім тест |
| Як конкуренти роблять експорт та імпорт копії | E3, сутність «Резервна копія» | [?]. У п'яти конкурентів не розбирали. Є лише голоси людей про страх втрати (Л12) | Доресерч: Someday, FritterPop, mymind |
