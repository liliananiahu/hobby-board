# Відгуки з App Store про конкурентів

Дата: 21.12.2026. Крок 07. Джерело — публічні відгуки App Store, зібрані через RSS-стрічку відгуків Apple (`itunes.apple.com/<країна>/rss/customerreviews`). Імена авторів не збирались.

- Сирі дані: [research/reviews/appstore-2026-12-21.csv](../reviews/appstore-2026-12-21.csv). У файлі 1843 відгуки, один рядок — один відгук.
- Посилання на відгук: `Застосунок · країна · дата · ★ · id`. За `id` відгук легко знайти в CSV.
- **[?]** — у відгуках даних немає.
- Поглиблення про задачу «зберегти на потім» — [08-save-for-later.md](08-save-for-later.md).

## Що зібрано

**Застосунки.** Усі конкуренти з App Store-посиланням у [03-competitors.md](03-competitors.md). **Країни:** us, gb, ca, au, ua, de, fr, pl, nl, ie, nz, dk, se. Стрічка Apple віддає не більше ~500 останніх відгуків на країну.

| Застосунок | Група (крок 03) | Відгуків | Період | Придатність |
|---|---|---|---|---|
| Sofa: Downtime Organizer | аспіраційний | 377 | 2017–2026 | **висока**: каталог дозвілля «на потім» |
| mymind | аспіраційний | 317 | 2020–2026 | **висока**: «збережи й не впорядковуй» |
| Mapstr | аспіраційний | 1052 | 2014–2026 | середня: лише місця. 500 відгуків французькою, прочитано вибірково (87 англомовних за ключовими словами) |
| Check Marks | антипатерн | 49 | 2020–2025 | середня |
| Choice Maker | аспіраційний | 30 | 2018–2026 | середня: випадковий вибір зі своїх списків |
| Imbored. | хард | 9 | 2015–2025 | низька: 7 з 9 — «не відкривається» |
| Bucket | антипатерн | 4 | 2020–2023 | низька |
| Someday | хард | **3** | 2021–2023 | низька: найближчий аналог майже без відгуків |
| FritterPop | хард | **1** | 2024 | низька |
| Buckist | антипатерн | 1 | 2026 | низька |
| Mapkeepr | аспіраційний | 0 | — | — |

**Не збирали:** Instagram, Нотатки, Telegram, Notion, Google Maps. Це великі продукти, і їхні відгуки не про нашу задачу. Pick the Hobby! і EatAWhale не мають застосунку в App Store з відгуками (крок 03).

## Головні застереження

- **Хто пише відгуки — не наша аудиторія напряму.** Відгуки пишуть ті, хто вже встановив застосунок і має сильну емоцію. Ті, хто пішов мовчки, сюди не потрапляють.
- **Майже всі відгуки — англійською з США.** Україномовних відгуків — кілька, і жоден не про нашу задачу напряму.
- **Найближчих аналогів майже не чути.** Someday має 3 відгуки, FritterPop — 1. Основний масив даних про людей дають Sofa і mymind: вони про сусідню задачу «зберегти на потім», а не про вибір.
- **Цифри «скільки відгуків про X» — орієнтовні**, пошук за ключовими словами без ручної перевірки кожного. Використовувати лише як «тема часта / рідкісна».

---

## Спостереження

### Хто користується

**В1. Каталог дозвілля ведуть для себе і для «нас»: партнер, діти, друзі.**
- «I have one for movies I plan to watch with my spouse, another list for kids movies» — `Sofa · us · 2025-07-02 · ★5 · id12843658626`
- «I create a list for each of my friends… all of the movies and shows we want to watch together» — `Sofa · au · 2023-01-31 · ★5 · id9567357206`
- «my partner and I… so many we couldn't keep track… we use the app to help decide what to watch next» — `Choice Maker · us · 2023-09-22 · ★5 · id10396773262`
- «My girlfriend and I… we realized that we had completed no more than 10% of what can be done in life» — `Check Marks · us · 2021-03-23 · ★5 · id7134827221`
- Звідси прохання про спільні списки: `Sofa · ca · 2024-11-20 · id11972855447`, `Sofa · us · 2024-11-14 · id11947452726`, `Choice Maker · us · 2021-05-06 · id7306268915`.

**В2. Люди з СДУГ і нейровідмінністю самі називають себе в відгуках, і їх видно.**
- Sofa — 11 відгуків зі словами ADHD / OCD / neurodivergent / burnout, mymind — 4, Choice Maker — 2 (орієнтовно).
- «I have adhd, and I can't stand having to "make a note"… It'll literally never be seen again» — `Sofa · us · 2026-12-14 · ★5 · id14914017631`
- «As someone with ADHD… I've tried… written notes or the notepad app but always manage to lose or forget about them» — `Sofa · us · 2021-10-10 · ★5 · id7901417041`
- «It's the only knowledge app that doesn't make me feel like I'm failing productivity… no folders, no rules, no guilt» — `mymind · gb · 2025-11-28 · ★5 · id13453206689`
- «Has help make choices when my adhd wants to do more than I can do at one moment» — `Choice Maker · us · 2022-08-16 · ★5 · id8984910750`
- «as someone who is going through life and sometimes I go through burnout… this app will help me keep a piece of myself» — `Sofa · us · 2024-09-19 · ★5 · id11743295764`
- **Межі.** Скільки їх серед усіх користувачів: [?]. Видно лише, що вони пишуть і що пишуть тепло.

**В3. Люди з «системним» мисленням теж там — і хочуть протилежного.**
- «I'm someone who thinks in systems… The progress tracking was HUGE!» — `Sofa · us · 2026-04-07 · ★5 · id13934412806`
- «Especially like the stats in the premium option» — `Sofa · gb · 2025-07-01 · ★4 · id12838688576`
- «If you are a checklist guy, this app is for you» — `Check Marks · us · 2021-09-05 · ★5 · id7776292792`
- Це «не наша аудиторія» за брифом §3. Але вони в тих самих продуктах, і продукти під них ростуть (див. В9).

### Що ними рухає

**В4. Головний мотив — «не забути». Найчастіше — те, що порадили.**
- Sofa — 24 відгуки зі словами forget / remember / memory, Mapstr — 48, mymind — 16 (орієнтовно).
- «I don't have to hope I remember when someone gives me a movie or book suggestion. I just add it to the pile and go on with my day» — `Sofa · us · 2023-11-21 · ★5 · id10610414131`
- «I have been longing for a way to organize all of the recommendations given to me… And then forgetting about it» — `Sofa · us · 2021-04-18 · ★5 · id7236439686`
- «I always hear of restaurants and brunch places, and never remember when the time comes to choose a place» — `Mapstr · us · 2017-09-12 · ★5 · id1786322733`
- «I always forget the places I go to and then have a hard time coming up with plans» — `Mapstr · us · 2015-08-10 · ★5 · id1241057421`
- Це прямо підтримує «нічого не спадає на думку» з брифу §4, але в чужих аудиторіях.

**В5. До застосунку все лежало в нотатках, скріншотах, Excel і папірцях — і губилось.**
- «I can delete the hundreds (yes, hundreds) of screenshots of albums, movie titles, and books» — `Sofa · us · 2021-08-26 · ★5 · id7738373362`
- «I used to take screenshots to try to remember the local gems» (з Instagram і Facebook) — `Mapstr · ca · 2026-09-19 · ★5 · id14568210455`
- «I used Trello and Notes before» — `Mapstr · gb · 2019-05-07 · id4112739041`; «I had… an Excel spreadsheet» — `Sofa · us · 2021-06-05 · id7428831135`; «I used the notes app from apple. It looked ugly, there wasn't a structure» — `Sofa · de · 2022-12-21 · id9420607402`
- «I randomly write ADHD lists of things I want to do… on random pieces of paper» — `Sofa · us · 2023-11-28 · ★3 · id10636214233`
- «I use it to keep lists of movies and books for when I just want something random to do» — `Choice Maker · us · 2022-05-07 · ★4 · id8648324991`

**В6. Друга задача — вибрати, коли є вільний час. Про неї пишуть рідше, ніж про запис.**
- «perfect for situations: (a) when somebody says, "have you seen…?"… and (b) when you're bored and don't know what to do» — `Sofa · us · 2021-06-29 · ★5 · id7519136492`
- «Before, I would spend so much time going over everything I could do that I would lose the opportunity to actually do anything» — `Sofa · us · 2022-07-03 · ★5 · id8837973061`
- «for those days when you know you have a nice chunk of free time, but aren't sure what to do with it» — `Sofa · us · 2021-07-02 · ★5 · id7531611806`
- «use the app to pick random 3 choices for me to play because I was tending to replay the same few games over and over» — `Choice Maker · us · 2021-03-02 · ★2 · id7058752135`. Той самий автор просить теги, щоб фільтрувати вибір за часом і кількістю гравців.
- «Honestly making decisions makes my anxious. This has helped remove that anxiety» — `Choice Maker · us · 2020-02-17 · ★5 · id5545578861`
- «Almost makes you love being indecisive!» — `FritterPop · us · 2024-07-31 · ★5 · id11558003472`

**В7. Цінують спокій і відсутність тиску — і прямо про це пишуть.**
- «no folders, no rules, no guilt» — `mymind · gb · 2025-11-28 · id13453206689`
- «without the social [waves hands] pressure of feeling like I'm… idk being "too much"» — `mymind · us · 2025-11-05 · ★4 · id13361507877`
- «It satisfies my desire to scroll, but I leave mymind feeling happy and inspired, rather than drained» — `mymind · us · 2024-11-04 · ★5 · id11912310611`
- «Organizing downtime is a mockery of downtime» — `Sofa · us · 2026-10-28 · ★2 · id14723331466`
- «When I start using a downtime organizer to keep track of productivity, it begins to lose its purpose» — `Sofa · us · 2026-04-17 · ★3 · id13968897133`
- «most apps made for those all follow a specific format and timeline that I personally don't vibe with, and can't seem to follow through… for more than a week. This whole "pile" idea is absolutely what works for me» — `Sofa · us · 2021-11-24 · ★5 · id8053091257`

**В8. Частина людей, навпаки, хоче нагадувань і «підштовхування».**
- «If it has been a long time since the last recurrence, it's a good reminder to do the thing again» — `Someday · us · 2023-04-02 · ★5 · id9778937052`
- «This is a fun app that pushes you to do things» — `Check Marks · us · 2020-12-21 · ★5 · id6779705103`
- «macht echt süchtig alles versuchen zu erledigen und dann abzuhaken» («справді затягує все виконати й відмітити») — `Check Marks · de · 2023-05-14 · ★5 · id9926059921`
- Просять сповіщення: `Sofa · us · 2024-07-22 · id11523613846`, `Sofa · us · 2020-06-07 · id6046541635`.
- Для нас це межа аудиторії, а не вимога (бриф §3, §5).

### Чого бояться і що їх відштовхує

**В9. Бояться, що простий інструмент обросте функціями. Для довгих користувачів це причина піти.**
- «It stayed out of the way and acted like a lightweight companion rather than a system I had to manage. Sofa 5 completely abandons that philosophy» — `Sofa · us · 2026-04-18 · ★1 · id13972834762`
- «The simplicity and ease of use that made me recommend this app to EVERYONE is gone» — `Sofa · us · 2026-06-07 · ★1 · id14156279416`
- Ще: `Sofa · us · 2026-05-20 · id14088161929`, `Sofa · us · 2026-05-18 · id14078657167`, `Sofa · gb · 2026-07-25 · id14347828031`, `Sofa · us · 2026-04-08 · id13937950112`.

**В10. Бояться втратити зібране. Втрата даних — найболючіша скарга.**
- Sofa — 15 відгуків про зниклі дані, mymind — 11, Mapstr — 11 (орієнтовно).
- «I logged in today… literally everything I had saved has disappeared» — `Sofa · us · 2026-01-12 · ★1 · id13625685156`
- «Все було чудово, поки в мене самі собою не видалилися всі збережені фільми та книжки» — `Sofa · ua · 2025-07-26 · ★5 · id12939122924`
- «Its kind of ironic for an app that's supposed to help you remember things» — `mymind · us · 2022-09-15 · ★3 · id9088861845`
- «Would happily pay… if I wasn't afraid it was going to delete all my entries» — `Sofa · us · 2022-10-09 · ★2 · id9167832685`
- «My first toughest was "oh but what do I do if the app would delete from store?"… but you just can safe them» (про резервні копії) — `Sofa · de · 2022-12-21 · ★5 · id9420607402`
- «Please add a function to export notes, it feels too risky to have all notes siloed in one app» — `mymind · ca · 2022-07-27 · ★5 · id8918051202`

**В11. Бояться, що зібране візьмуть у заручники paywall'ом.**
- «They make you upload your photos… and after a while they block your access… Extortion» — `mymind · gb · 2025-09-20 · ★1 · id14572875453`
- «you should not lose your data and account if you stop paying» — `mymind · us · 2023-05-22 · ★2 · id9955696750`
- Mapstr у жовтні 2024 обмежив безкоштовну версію 300 місцями. Десятки відгуків ★1 від багаторічних користувачів: «Spent years manually building a record… now… all that time is wasted» — `Mapstr · gb · 2024-10-21 · id11859930510`; «I got at least 20 friends to sign up… Yet today you lost one of your most affectionate users» — `Mapstr · gb · 2024-10-18 · id11847433357`.

**В12. Дратують запити оцінки й нав'язливі вікна.**
- «Literally any time you do ANYTHING in the app it asks for a review» — `Sofa · us · 2024-12-24 · ★1 · id12101425098`
- «every item you added prompted you to upgrade… and every pane change prompted you to rate it» — `Sofa · us · 2025-10-31 · ★1 · id13338554633`
- Ще: `Sofa · us · 2024-11-11 · id11939879711`, `Sofa · us · 2023-12-06 · id10665055054`, `Sofa · us · 2022-08-18 · id8993595916`.
- «you will get a lot, and I do mean a lot, of emails» — `mymind · us · 2024-03-19 · id11063510439`
- Someday теж просить оцінку після галочки (наш кадр `someday/done-03`, research.md `[R:54]`).

**В13. Хвилюються за приватність, коли в продукті є AI і хмара.**
- «I am a bit hesitant… because of all the AI… I worry that my thoughts won't stay private» — `mymind · de · 2024-03-12 · ★3 · id11035873242`
- «This app says it doesn't collect any user data, but… All of your data is synced to the cloud» — `mymind · us · 2025-09-10 · ★1 · id14532207558`
- Позитивний бік: «Love that it is algorithm-free» — `mymind · us · 2026-03-21 · id13871962472`; «Totally private» — `mymind · nz · 2026-09-10 · id14534974820`.

### Хто платить і за що

**В14. Платять за «моє місце для всього», але ціну обговорюють найбільше.**
- Скарг на ціну чи підписку орієнтовно: Sofa — 109 з 377, mymind — 77 з 317, Mapstr — 301 з 1052. Це найчастіша тема негативу.
- Платять і пишуть, чому: «one of the few subscription services… I don't feel bitter about… I probably use it at least once a week» — `Sofa · us · 2025-05-12 · ★5 · id12648805601`; «I've kept my subscription… since 2021» — `mymind · us · 2026-12-09 · ★5 · id14892803333`; «to put some money behind a product with integrity» — `Sofa · us · 2026-05-30 · id14122434352`.
- Не платять, бо: «A subscription to track my purchases and subscriptions at $50 a year?» — `Sofa · us · 2026-10-22 · ★2 · id14697914149`; «Another subscription?» там само; «at the price point… I'll just use my free notes app» — `mymind · us · 2026-05-26 · id14107529233`.

**В15. Багато хто готовий заплатити раз, але не підписку.**
- «In my case I would be ready to pay in the 5-10€ range without problem… but not more» — `Sofa · fr · 2023-12-29 · ★4 · id10760762889`
- «I'd definitely pay £6.99 for it… But every month?» — `mymind · gb · 2025-04-16 · ★3 · id12552688917`
- «Would be a no brainer in the $2-3 range or $20/year» — `Sofa · ca · 2022-02-06 · id8326100253`
- «there are no monthly payments for premium, it is just 2$» (як плюс) — `Choice Maker · us · 2023-01-12 · ★5 · id9500724356`
- «I'd gladly support the app by purchasing it, but refuse to pay as much monthly as I am paying for Apple TV» — `Sofa · ca · 2021-12-23 · id8161651593`

**В16. Порівнюють не з конкурентами, а з безкоштовними «Нотатками».**
- «Fancy notes… I personally don't really see the advantage vs just putting this stuff in a note» — `Sofa · us · 2025-01-06 · ★2 · id12152316659`
- «Just use the built-in reminders app on your phone» — `Sofa · ca · 2023-08-02 · id10213451141`
- «I'll just use my notes app to keep track of places» — `Mapstr · us · 2024-11-03 · id11909063385`
- «make your own list and use the money… to cross off an item off your list» — `Check Marks · us · 2021-03-20 · ★1 · id7124327664`

**В17. Студенти й люди з малим бюджетом просять знижку.** `mymind · nl · 2024-11-26 · id11995394938`, `mymind · us · 2024-10-06 · id11805370608`, `Check Marks · us · 2022-07-18 · id8888163430`.

### Де помиляються

**В18. Губляться без онбордингу, особливо нейровідмінні.**
- «As someone who's neurodivergent, I instantly found this app confusing and overwhelming. It absolutely needs an involved tutorial» — `Sofa · us · 2026-12-18 · ★2 · id14931011981`
- «After three days of trying, have only been able up add two items… The big plus sign is misleading» — `Sofa · ca · 2024-04-24 · ★1 · id11197295203`
- «I cannot figure out how to use this» — `mymind · us · 2024-09-03 · ★1 · id11686039263`
- «every time I write things down… I do not know how to save» — `Check Marks · us · 2022-02-01 · id8308576515`
- «By the time I answered like 5 questions, I almost forgot what I downloaded this for» (про опитувальник на старті) — `Mapstr · us · 2025-06-05 · ★1 · id12740821607`

**В19. Плутають, що відбувається з річчю після «виконано».**
- «you can't tell from your list what was been played, watched, or listened to. There's an activity list but you can not see it in your actual list» — `Sofa · us · 2020-11-25 · id6686678743`
- «When something is checked off as done, it looks like it gets moved to Activity, and possibly like the list of content it came from loses that context?» — `Sofa · us · 2019-03-11 · id3869559906`
- «Otherwise it lets you confused why nothing is completed when you actually completed things» — `Check Marks · gb · 2022-04-15 · ★1 · id8569888213`
- Протилежне прохання: «Would suggest an auto-archive when items are marked as logged» — `Sofa · us · 2025-01-30 · id12250608138`

**В20. Випадково втрачають дані самі.**
- «before I knew it, my whole previous list was gone. I can't even tell you how that happened. I'm a fairly skilled iOS user» — `Sofa · us · 2026-02-21 · ★3 · id13775915648`
- «it completely deletes the bookmark… Maybe have it archived instead?» (про Serendipity) — `mymind · us · 2024-05-25 · ★3 · id11305269288`

**В21. Запис буксує, коли треба вибирати категорію чи шукати в базі.**
- «When adding to pile — shouldn't ask for category, it's called pile for a reason» — `Sofa · gb · 2021-04-10 · id7207531206`
- «if I have to select what type of media I'm adding then I may as well just sort it in real time» — `Sofa · us · 2025-04-07 · id12516338333`
- «there is too much friction in capturing an idea… I sometimes get too lazy and omit jotting something down» — `mymind · us · 2024-06-16 · ★4 · id11387854892`
- Пошук у базі не знаходить книжку чи фільм, і запис зривається: `Sofa · gb · 2026-10-30 · id14730143024`, `Sofa · us · 2023-06-16 · id10040821109`, `Sofa · fr · 2022-07-19 · id8891411579` («ridiculously English centered»).

### Що просять і чому звертаються в підтримку

**В22. Найчастіші прохання.**
- **Нотатка до запису: хто порадив і чому.** «I wish we could write a small note… like "recommended by X"» — `Sofa · gb · 2021-07-05 · id7542973812`; «somebody recommends you a great book… later… you don't remember about it anymore» — `Sofa · de · 2020-06-21 · id6105923460`; ще `Sofa · au · 2021-03-16 · id7111074884`, `Sofa · ua · 2021-01-12 · id6860136731`, `Sofa · us · 2021-05-23 · id7380754073`.
- **Свої категорії поза медіа:** місця, хобі, ремесла. «I would love to make lists for my hobbies (projects I want to do/make)» — `Sofa · us · 2020-02-02 · id5480078097`; «Need arts and crafts categories!» — `Sofa · us · 2023-11-28 · id10636214233`; «places I'd like to eat, YouTube videos… makeup… products» — `Sofa · us · 2022-02-26 · id8400006387`.
- **Запис через «Поділитись».** `Sofa · ca · 2022-12-01 · id9350969358`, `Sofa · ca · 2021-03-21 · id7127356437`, `Sofa · us · 2021-08-19 · id7711741654`. Для iOS PWA це недоступно (бриф §10).
- **Теги й фільтри для вибору.** `Choice Maker · us · 2021-03-02 · id7058752135`, `Choice Maker · us · 2021-03-08 · id7079833372` (вмикати й вимикати пункти).
- **Ручний порядок і закріплення списків.** 5 відгуків у Choice Maker, кілька в Sofa (`id7055098611`, `id6661485424`).
- **Перемішування збереженого.** «All it's missing is a shuffle option» — `mymind · gb · 2026-02-28 · ★4 · id13800213542`.
- **Офлайн.** `mymind · gb · 2024-08-10 · id11594535608` («I do some of my best thinking when out and about often without reliable internet»), `mymind · ua · 2024-07-16 · id11500318506`, `mymind · us · 2022-06-21 · id8797017305`.
- **Локалізація.** «it is not really natural to run my brain in full speed to figure out what it says. It's not relaxing» — `Sofa · us · 2025-02-08 · id12286772299`; французькою — `Sofa · fr · 2025-07-15`, `Check Marks · fr · 2022-08-29`; шведською — `mymind · dk · 2023-01-29`.

**В23. У підтримку пишуть через втрату даних, оплату й неможливість скасувати.**
- Втрата даних і синхронізація — див. В10. Розробник Sofa відновив списки з бекапу: `Sofa · us · 2026-01-14 · id13634728470`.
- Оплата: «Ich wollte eine Free Subscription für 3 Tage… dennoch wurden mir direkt 29,99€ abgezogen» — `Check Marks · de · 2022-10-17 · id9194662201`; «не дает оплатить… телефон и карты НЕ русские» — `Check Marks · ua · 2024-01-24 · id10861298488`.
- Скасування: «You need a computer just to cancel» — `mymind · de · 2026-12-20 · ★1 · id14936138905`; «Still charged even after canceling» — `mymind · us · 2023-06-16 · id10041652689`.
- Підтримка не відповідає або немає куди писати: `mymind · us · 2025-12-28 · id13566020758`, `Sofa · ca · 2025-02-28 · id12367284642`, `Mapstr · us · 2026-06-27 · id14232723504`, `Bucket · us · 2021-04-21 · id7247058440`.
- Живий розробник, який відповідає, сам стає причиною 5 зірок: у Sofa розробника згадують 54 відгуки з 377 (орієнтовно).

**В24. Someday: зміни 2.0 вибили людину, яка ним користувалась регулярно.**
- «it seems to prevent you… from completing tasks when the app hasn't featured them in the current week… now less applicable for my own needs, whereas I regularly used it before. It also introduced a pay wall, without advance notice» — `Someday · gb · 2023-11-22 · ★3 · id10613977110`
- Це єдиний відгук про обмеження «трійка лише раз на тиждень». Один голос, не тенденція.

---

## Що це дає нам (зв'язок з брифом)

Не висновки, а місця, де відгуки підтримують або ставлять під питання бриф. Усе ще перевіряємо на інтерв'ю.

| Бриф | Що кажуть відгуки | Сила |
|---|---|---|
| §4 «нічого не спадає на думку», запис за секунди | Мотив «не забути порадене» — найчастіший позитив (В4, В5); тертя на записі змушує не записувати (В21) | сильна, але в сусідніх продуктах |
| §5 «полиця, а не тренер» | Є голоси «no guilt», «mockery of downtime» (В7). Є й протилежні — «pushes you», «reminder» (В8) | середня: аудиторія розколота |
| §3 вигорання, СДУГ, тривожність | Такі люди самі себе називають і цінують спокій (В2); вони ж губляться без онбордингу (В18) | середня |
| §6 експорт і резервна копія | Страх втратити зібране — найболючіша тема (В10, В11) | сильна |
| §11 нотатка й теги необов'язкові | Нотатку «хто порадив» просять часто (В22); примусова категорія на записі дратує (В21) | сильна |
| §11 «Виконано» | Люди плутаються, куди йде виконане (В19) | середня |
| §10 офлайн, українська | Офлайн просять (В22); локалізацію називають «relaxing» питанням (В22). Україномовних відгуків майже немає | слабка для України |
| §7 монетизація | Підписка на «список» викликає опір; разова оплата 2–10 $/€ звучить прийнятно (В14–В17) | середня |
| §1 вибір на вимогу з 3 варіантів | Про вибір пишуть рідше, ніж про запис (В6). Прямо про трійку — один відгук (Choice Maker) | слабка |

## Чого відгуки НЕ дають

- Вік, стать, побут, країна авторів: [?]. Видно лише, що вони згадують партнерів, дітей, друзів (В1).
- Українські користувачі конкурентів і їхні потреби: [?]. Україномовних відгуків 2–3, жоден не про задачу.
- Скільки людей кидає застосунок мовчки й чому: [?].
- Як часто люди реально відкривають каталог, щоб вибрати: [?]. Є лише поодинокі «use it daily» / «once a week».
- Чи допомагають 3 варіанти вибрати швидше: [?].
- Як люди реагують на «never completed» і частоту в Someday: [?]. У Someday 3 відгуки.
- Чи заплатили б за HobbyBoard і скільки: [?]. Є лише цифри для чужих продуктів (В15).
- Звідки люди дізнаються про такі застосунки: [?]. Є згадки YouTube, блогів, друзів, Instagram-рілс, але поодинокі.
