# 11. Технічні межі PWA для запису й зберігання

Дата: 22.12.2026. Відповідає на питання з [jtbd.md](../../jtbd.md) (R1, «Ризик для MVP») і ризику 3 з [personas-review.md](personas-review.md): що iOS і Android дозволяють встановленому вебзастосунку, коли людина хоче швидко записати ідею з Instagram чи Safari.

Бриф не змінюю. Де результат розходиться з брифом або потребує рішення, це винесено в «Питання до PM».

## Як читати

- 🌐 — публічна документація: MDN, WebKit, Chrome, Apple, Microsoft.
- **BCD** — [mdn/browser-compat-data](https://github.com/mdn/browser-compat-data), сирі дані таблиць сумісності MDN, завантажено 22.12.2026. `safari_ios: mirror` означає, що iOS має ту саму підтримку, що й Safari.
- **curl** — запит, який я зробив сам 22.12.2026, щоб перевірити заголовок `Access-Control-Allow-Origin`. Без нього браузер не дасть застосунку прочитати відповідь.
- **[?]** — у джерелах відповіді немає. Перевірити на пристрої.

## Коротко

| Можливість | iPhone (Safari, з початкового екрана) | Android (Chrome, Samsung Internet) | Джерело |
|---|---|---|---|
| Приймати «Поділитись» з інших застосунків (Web Share Target) | **Ні.** Задачу в WebKit відкрито з 2019, статус NEW, відповіді від Apple немає | **Так**, Chrome 76+, якщо застосунок встановлено | BCD `share_target`; [WebKit 194593](https://bugs.webkit.org/show_bug.cgi?id=194593); [Chrome](https://developer.chrome.com/docs/capabilities/web-apis/web-share-target) |
| Меню ярликів на іконці (довге натискання) | **Ні** (`safari_ios: false`; лише Safari 17.4+ на macOS) | **Так**, Chrome 84+, до 3 ярликів | BCD `shortcuts`; [web.dev](https://web.dev/articles/app-shortcuts) |
| Віджет на початковому екрані | **Ні**: підтримки для вебзастосунків не знайшли | **Ні**: підтримки не знайшли | Віджети PWA є лише у Windows 11 ([Microsoft](https://learn.microsoft.com/en-us/microsoft-edge/progressive-web-apps/how-to/widgets)) |
| Прочитати буфер обміну кнопкою «Вставити» (`clipboard.readText`) | **Так, але** лише після дотику, і Safari показує ще одну кнопку «Вставити» | **Так, але** потрібен дозвіл `clipboard-read` | BCD; [WebKit](https://webkit.org/blog/10855/async-clipboard-api/) |
| Звичайне вставлення в поле (довге натискання → «Вставити») | Так, без API | Так | Системна поведінка |
| Відкрити клавіатуру одразу після запуску (`autofocus`) | **[?]**: у джерелах про iOS нічого | **[?]** | [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/autofocus) |
| Назва з посилання (YouTube, Vimeo, Spotify) | Так, через oEmbed, лише онлайн | Так | curl |
| Назва з посилання (Instagram, інші сайти) | **Ні** | **Ні** | curl, [MDN CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS) |
| Дані в IndexedDB не зникають | **Так, для застосунку з початкового екрана** | Так | [WebKit](https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/), [WebKit](https://webkit.org/blog/14403/updates-to-storage-policy/) |

**Головне.** На iPhone жодного шляху «з Instagram у HobbyBoard без перемикання» немає: ні «Поділитись», ні ярлика, ні віджета. На Android «Поділитись» і ярлик працюють, і бриф цього поки не використовує.

## 1. «Поділитись» (Web Share Target)

- **Android:** працює. «Using either Chrome 76 or later for Android, or Chrome 89 or later on desktop» ([Chrome](https://developer.chrome.com/docs/capabilities/web-apis/web-share-target)). Samsung Internet за BCD має ту саму підтримку, що Chrome для Android. Firefox для Android: «The property parses, but has no effect» (BCD).
- **Умови:**
  - застосунок має бути встановлений: «Your PWA can only act as a web share target if it has been installed» ([MDN](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Manifest/Reference/share_target));
  - один `share_target` на маніфест;
  - текст і посилання можна приймати GET-запитом, без service worker;
  - на Android посилання часто приходить не в `url`, а в `text`: «on Android, the url field will be empty» (Chrome).
- **iOS:** не працює. У BCD `safari: false`, а iOS дзеркалить Safari. Задача [WebKit 194593](https://bugs.webkit.org/show_bug.cgi?id=194593) «Add support for Web Share Target API» має статус NEW. Останній коментар 04.12.2026, і він від користувача, а не від Apple. Бриф §10 це вже враховує.

## 2. Ярлики й віджети

- **Ярлики** (довге натискання на іконку): Android Chrome 84+. Меню «shown only for Progressive Web Apps that are installed», Chrome для Android показує до 3 ярликів ([web.dev](https://web.dev/articles/app-shortcuts)). На iOS немає (BCD `safari_ios: false`). Ярлик «Записати» відкривав би одразу екран запису.
- **Віджети:** для PWA описано лише Windows 11: «In Windows 11, Progressive Web Apps (PWAs) can define widgets» ([Microsoft](https://learn.microsoft.com/en-us/microsoft-edge/progressive-web-apps/how-to/widgets)). Для iOS і Android підтримки не знайшли. Сторінка WidgetKit у Apple не завантажилась. Що віджет на iOS потребує нативного застосунку — мій висновок, а не цитата.

## 3. Обхід на iPhone: команда в «Командах» (Shortcuts)

Застосунок «Команди» може стояти в меню «Поділитись» і отримувати звідти посилання чи текст:
- «When run from other apps, the shortcut receives input—such as a URL or an image—from the app» ([Apple](https://support.apple.com/guide/shortcuts/input-types-apd7644168e1/ios));
- команда вміє відкривати URL: «use the Open URL or Open X-Callback URL action» ([Apple](https://support.apple.com/guide/shortcuts/use-url-schemes-apd621a1ad7a/ios));
- команду можна винести на початковий екран як іконку ([Apple](https://support.apple.com/guide/shortcuts/add-a-shortcut-to-the-home-screen-apd735880972/ios)).

Тобто можна було б дати людині готову команду «Додати в HobbyBoard»: «Поділитись» → команда → відкривається HobbyBoard з уже вставленим посиланням.

**Але є два ризики, обидва [?], і обидва треба перевірити на iPhone:**
1. **Чи відкриється встановлений застосунок, а не Safari.** WebKit пише, що застосунки з початкового екрана «are not part of Safari». Якщо команда відкриє адресу в Safari, запис може потрапити не в ту базу, що в застосунку з початкового екрана, і людина його не побачить. Для нас це критично: дані лише на пристрої (бриф §10).
2. **Чи вийде зібрати адресу з текстом** (`…?text=<посилання>`). Що команда отримує вхід і відкриває URL, Apple підтверджує, а склеювання адреси в джерелах не описано.

Навіть якщо все спрацює, людині треба самій поставити команду. Це крок налаштування, якого бриф не передбачає.

## 4. Вставлення з буфера

- **Кнопка «Вставити» через API:**
  - на iOS читання працює лише після дотику: «If a page attempts to programmatically read from the pasteboard outside of a user gesture, the promise will immediately reject»;
  - після дотику Safari показує ще одну кнопку: «On iOS, this takes the form of a callout bar with a single option to paste» ([WebKit](https://webkit.org/blog/10855/async-clipboard-api/));
  - отже, на iPhone це два дотики: наша кнопка й системна «Вставити»;
  - у Chrome «The user must grant the `clipboard-read` permission» (BCD).
- **Звичайне поле:** довге натискання → «Вставити» працює без API і без дозволів.
- **Відкрити клавіатуру одразу:** [?]. У джерелах лише загальне «The focus can also cause dynamic keyboards to display on some touch devices» (MDN). Чи відкриє iPhone клавіатуру без дотику, коли застосунок запускається, треба перевірити на пристрої. Від цього залежить, чи буде запис «2 тапи й ~3 секунди», як у Нотатках ([R:59](../research.md#L59)).

## 5. Назва з посилання

Браузер не дає застосунку прочитати сторінку іншого сайту, якщо той не дозволив це заголовком CORS: «can only request resources from the same origin … unless the response from other origins includes the right CORS headers» ([MDN](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS)). Власного сервера в нас немає (бриф §10), тож лишаються лише сервіси, які самі віддають назву з дозволом CORS (oEmbed, [oembed.com](https://oembed.com/)).

Перевірено curl, 22.12.2026:

| Сервіс | Дозвіл CORS | Назва у відповіді |
|---|---|---|
| YouTube oEmbed | так | так |
| Vimeo oEmbed | так (`*`) | так |
| Spotify oEmbed | так (`*`) | так |
| TikTok oEmbed | так (`*`) | у тестовій відповіді назви немає |
| Instagram oEmbed (graph.facebook.com) | **ні** у вдалій відповіді | **ні**: лише `html` для вбудовування |
| Сторінка Instagram напряму | **ні** | — |

- **Instagram:** назву з посилання не отримати. До того ж умови Meta забороняють використовувати метадані «for any purpose other than providing a front-end view of the page, post, or video» ([Meta](https://developers.facebook.com/docs/instagram-platform/oembed)).
- **Офлайн:** саме посилання зберігається без мережі. Назву можна дотягнути пізніше, коли з'явиться мережа. `navigator.onLine` «is inherently unreliable» ([MDN](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/onLine)), тож треба просто пробувати запит.
- **Приватність:** запит до oEmbed передає посилання YouTube, Vimeo чи Spotify. Вміст дошки лишається на пристрої, але сервіс бачить, яке посилання людина зберегла. Політика приватності зараз каже лише про аналітику (бриф §6).

## 6. Чи не зникнуть дані

- Safari видаляє дані сайту після 7 днів без взаємодії, але застосунки з початкового екрана мають свій лічильник: «Web applications added to the home screen are not part of Safari and thus have their own counter of days of use». WebKit пише: «We do not expect the first-party in such a web application to have its website data deleted» ([WebKit](https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/)).
- `navigator.storage.persist()`: Safari 15.2+ і Chrome 55+ (BCD). Safari вирішує сам, без вікна: «grants a request based on heuristics like whether the website is opened as a Home Screen Web App» ([WebKit](https://webkit.org/blog/14403/updates-to-storage-policy/)).
- Квота великого каталогу не загрожує: до 60% диска для браузера, і застосунок з початкового екрана має ту саму квоту ([WebKit](https://webkit.org/blog/14403/updates-to-storage-policy/)). Але «there is no guarantee that a site can store that much».
- Висновок: для iPhone важливо, щоб людина **встановила** застосунок, а не лише відкрила сайт у Safari. Тоді дані захищені. Експорт резервної копії (бриф §6) лишається потрібним.

## Що це означає для запису (R1)

1. **iPhone:** найкоротший шлях — іконка на початковому екрані → поле запису → довге натискання → «Вставити». Скільки дотиків вийде, залежить від того, чи відкриється клавіатура сама ([?], перевірити на пристрої).
2. **Android:** можна зробити те, що люди хвалять у Sofa й mymind: «Поділитись» → HobbyBoard. Плюс ярлик «Записати» на іконці.
3. **Назва з посилання** працює для відео й музики, але не для Instagram, а саме Instagram — головне джерело в П1. Для Instagram людина пише назву сама або лишає посилання без назви.

## Питання до PM

1. **Android.** Бриф §10: проєктуємо під iPhone, перевіряємо на Android. Чи вмикаємо на Android «Поділитись» і ярлик «Записати»? Це дешево (поля маніфесту), але дає двом платформам різний шлях запису.
2. **Команда для iPhone.** Чи варто перевіряти на пристрої обхід через «Команди»? Якщо він працює, це крок налаштування, якого бриф не передбачає.
3. **Назва з посилання.** Чи робимо автозаповнення через oEmbed (YouTube, Vimeo, Spotify), знаючи, що сервіс бачить посилання? Якщо так, це треба додати в політику приватності.

## Що перевірити на пристрої

- Чи відкривається клавіатура в полі запису одразу після запуску з початкового екрана (iPhone, Android).
- Скільки дотиків і секунд займає «Instagram → скопіювати посилання → HobbyBoard → вставити».
- Обхід через «Команди»: чи відкривається встановлений застосунок, а не Safari, і чи доходить посилання.
- Чи `persist()` повертає `true` у застосунку з початкового екрана.

## Чого не перевіряли

- Регіональні правила ЄС для вебзастосунків на iOS: Україна не в ЄС, тож для нашої аудиторії це не важить.
- Нові можливості iOS 26 і пізніших: у джерелах змін для «Поділитись» чи ярликів немає, але й окремо не шукали.
