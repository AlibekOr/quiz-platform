// 9-sinf, UX/UI dizayn va Advanced Front-end: I–IV boblar
import { q, type ContentTest } from "./types";

export const grade9A: ContentTest[] = [
  {
    key: "g9-uxui-basics",
    grade: 9,
    title: {
      uz: "9-sinf. UX/UI dizayn asoslari va wireframe",
      ru: "9 класс. Основы UX/UI-дизайна и вайрфрейм",
    },
    description: {
      uz: "UX va UI, foydalanuvchi tadqiqoti, ssenariy, wireframe, Axure RP va Balsamiq",
      ru: "UX и UI, исследование пользователей, сценарий, вайрфрейм, Axure RP и Balsamiq",
    },
    durationMin: 15,
    questions: [
      q(
        "UX qisqartmasi nimani anglatadi?",
        "Что означает аббревиатура UX?",
        [
          [
            "User Experience (foydalanuvchi tajribasi)",
            "User Experience (пользовательский опыт)",
          ],
          ["User Extension", "User Extension"],
          ["Universal Exchange", "Universal Exchange"],
          ["User Export", "User Export"],
        ],
        0,
      ),
      q(
        "UI qisqartmasi nimani anglatadi?",
        "Что означает аббревиатура UI?",
        [
          ["Unique Idea", "Unique Idea"],
          [
            "User Interface (foydalanuvchi interfeysi)",
            "User Interface (пользовательский интерфейс)",
          ],
          ["Universal Input", "Universal Input"],
          ["User Internet", "User Internet"],
        ],
        1,
      ),
      q(
        "UX va UI farqi to'g'ri ko'rsatilgan javobni tanlang.",
        "Выберите ответ, где верно показана разница между UX и UI.",
        [
          [
            "UX — foydalanuvchi maqsadga qanchalik oson erishishi; UI — interfeysning ko'rinishi",
            "UX — насколько легко пользователь достигает цели; UI — внешний вид интерфейса",
          ],
          [
            "UX — faqat ranglar; UI — faqat server",
            "UX — только цвета; UI — только сервер",
          ],
          ["Ular bir xil narsa", "Это одно и то же"],
          [
            "UX — dasturlash tili; UI — brauzer",
            "UX — язык программирования; UI — браузер",
          ],
        ],
        0,
      ),
      q(
        "Wireframe nima?",
        "Что такое вайрфрейм (wireframe)?",
        [
          [
            "Sahifa tuzilmasining tez chizilgan kontur ko'rinishi (skeleti)",
            "Быстро нарисованный контурный набросок (скелет) структуры страницы",
          ],
          ["Tayyor sayt kodi", "Готовый код сайта"],
          ["Logotip", "Логотип"],
          ["Serverning turi", "Тип сервера"],
        ],
        0,
      ),
      q(
        "Prototip nima?",
        "Что такое прототип?",
        [
          [
            "Tugmalarni bosib, sahifalar orasida o'tish mumkin bo'lgan interfeysning interaktiv modeli",
            "Интерактивная модель интерфейса, где можно нажимать кнопки и переходить между экранами",
          ],
          ["Faqat qog'ozdagi rasm", "Только рисунок на бумаге"],
          ["Sayt joylashgan server", "Сервер, на котором размещён сайт"],
          ["Ranglar palitrasi", "Цветовая палитра"],
        ],
        0,
      ),
      q(
        "Mockup nima?",
        "Что такое макет (mockup)?",
        [
          [
            "Dizaynning real ko'rinishga yaqin vizual varianti",
            "Визуальный вариант дизайна, близкий к реальному виду",
          ],
          ["Sahifaning qora-oq skeleti", "Чёрно-белый скелет страницы"],
          ["Ma'lumotlar bazasi", "База данных"],
          ["Dastur xatosi", "Ошибка программы"],
        ],
        0,
      ),
      q(
        "Dizayn bosqichlarining odatiy tartibi qaysi?",
        "Какой порядок этапов дизайна типичен?",
        [
          [
            "Tadqiqot → Wireframe → Mockup → Prototip",
            "Исследование → Вайрфрейм → Макет → Прототип",
          ],
          [
            "Prototip → Tadqiqot → Mockup → Wireframe",
            "Прототип → Исследование → Макет → Вайрфрейм",
          ],
          [
            "Mockup → Prototip → Wireframe → Tadqiqot",
            "Макет → Прототип → Вайрфрейм → Исследование",
          ],
          [
            "Wireframe → Prototip → Tadqiqot → Mockup",
            "Вайрфрейм → Прототип → Исследование → Макет",
          ],
        ],
        0,
      ),
      q(
        "Qo'lda chizilganga o'xshash wireframe yaratish vositasi qaysi?",
        "Какой инструмент создаёт вайрфреймы, похожие на нарисованные от руки?",
        [
          ["Balsamiq", "Balsamiq"],
          ["Adobe Illustrator", "Adobe Illustrator"],
          ["Bootstrap", "Bootstrap"],
          ["Redux", "Redux"],
        ],
        0,
      ),
      q(
        "Axure RP qanday vosita?",
        "Что такое Axure RP?",
        [
          [
            "Interfeyslarning professional (murakkab, interaktiv) prototiplarini yaratish platformasi",
            "Платформа для создания профессиональных (сложных, интерактивных) прототипов интерфейсов",
          ],
          ["CSS freymvork", "CSS-фреймворк"],
          ["Operatsion tizim", "Операционная система"],
          ["JavaScript kutubxonasi", "Библиотека JavaScript"],
        ],
        0,
      ),
      q(
        "Persona nima?",
        "Что такое персона?",
        [
          [
            "Tadqiqot asosida yaratilgan maqsadli foydalanuvchining umumlashgan obrazi",
            "Обобщённый образ целевого пользователя, созданный на основе исследования",
          ],
          ["Dizaynerning surati", "Фотография дизайнера"],
          ["Saytning domeni", "Домен сайта"],
          ["Tugma shakli", "Форма кнопки"],
        ],
        0,
      ),
      q(
        "UX ssenariy (scenario) nima?",
        "Что такое UX-сценарий?",
        [
          [
            "Foydalanuvchining maqsadga erishish jarayoni tasviri",
            "Описание процесса достижения пользователем своей цели",
          ],
          ["Kino ssenariysi", "Сценарий фильма"],
          ["CSS fayli", "CSS-файл"],
          ["Ranglar ro'yxati", "Список цветов"],
        ],
        0,
      ),
      q(
        "Foydalanuvchi tadqiqoti usullarini belgilang.",
        "Отметьте методы исследования пользователей.",
        [
          ["Intervyu", "Интервью"],
          ["So'rovnoma", "Анкетирование (опрос)"],
          ["Foydalanuvchini kuzatish", "Наблюдение за пользователем"],
          ["Logotip chizish", "Рисование логотипа"],
        ],
        [0, 1, 2],
      ),
      q(
        "Foydalanuvchi oqimi (user flow) nimani ko'rsatadi?",
        "Что показывает пользовательский поток (user flow)?",
        [
          [
            "Foydalanuvchi maqsadga yetguncha o'tadigan ekranlar va qadamlar ketma-ketligini",
            "Последовательность экранов и шагов, которые проходит пользователь до цели",
          ],
          ["Server tezligini", "Скорость сервера"],
          ["Shrift o'lchamini", "Размер шрифта"],
          ["Kod satrlari sonini", "Количество строк кода"],
        ],
        0,
      ),
      q(
        "Yaxshi UX ga xos belgilar qaysilar?",
        "Какие признаки характерны для хорошего UX?",
        [
          ["Tushunarli navigatsiya", "Понятная навигация"],
          [
            "Maqsadga kam qadamda erishish",
            "Достижение цели за малое число шагов",
          ],
          ["Yashirin va chalkash tugmalar", "Скрытые и запутанные кнопки"],
          ["Xatolar haqida aniq xabar", "Понятные сообщения об ошибках"],
        ],
        [0, 1, 3],
      ),
      q(
        "Google Maps ochilganda ko'rinadigan xarita, tugmalar va menyular nimaga kiradi?",
        "К чему относятся карта, кнопки и меню, которые вы видите, открыв Google Maps?",
        [
          ["UI dizayn", "UI-дизайн"],
          ["Backend", "Бэкенд"],
          ["Ma'lumotlar bazasi", "База данных"],
          ["Operatsion tizim", "Операционная система"],
        ],
        0,
      ),
    ],
  },
  {
    key: "g9-ui-tools",
    grade: 9,
    title: {
      uz: "9-sinf. UI elementlari, dizayn vositalari va prototiplash",
      ru: "9 класс. UI-элементы, инструменты дизайна и прототипирование",
    },
    description: {
      uz: "Rang, tipografiya, kompozitsiya, UI kit, Figma, Sketch, InVision, Illustrator",
      ru: "Цвет, типографика, композиция, UI kit, Figma, Sketch, InVision, Illustrator",
    },
    durationMin: 15,
    questions: [
      q(
        "Tipografiya nima?",
        "Что такое типографика?",
        [
          [
            "Matnni o'qilishi oson va chiroyli qilib joylashtirish: shrift, o'lcham, qalinlik, oraliq",
            "Оформление текста для удобного чтения и красоты: шрифт, размер, насыщенность, интервалы",
          ],
          ["Rasm chizish usuli", "Способ рисования"],
          ["Ranglar nazariyasi", "Теория цвета"],
          ["Server sozlamasi", "Настройка сервера"],
        ],
        0,
      ),
      q(
        "Kompozitsiya (UI dizaynda) nima?",
        "Что такое композиция в UI-дизайне?",
        [
          [
            "Elementlarni tartib, muvozanat va vizual ierarxiya bo'yicha joylashtirish",
            "Расположение элементов с учётом порядка, баланса и визуальной иерархии",
          ],
          ["Musiqa yozish", "Написание музыки"],
          ["Kod yozish", "Написание кода"],
          ["Fayl siqish", "Сжатие файлов"],
        ],
        0,
      ),
      q(
        "UI Kit nima?",
        "Что такое UI Kit?",
        [
          [
            "Tayyor va qayta ishlatiladigan interfeys komponentlari to'plami",
            "Набор готовых переиспользуемых компонентов интерфейса",
          ],
          ["Kompyuter qurilmasi", "Устройство компьютера"],
          ["Dasturlash tili", "Язык программирования"],
          ["Antivirus", "Антивирус"],
        ],
        0,
      ),
      q(
        "Dizayn tizimi (Design System) nimani o'z ichiga oladi?",
        "Что входит в дизайн-систему (Design System)?",
        [
          [
            "UI elementlar, ranglar, komponentlar va ulardan foydalanish qoidalari",
            "UI-элементы, цвета, компоненты и правила их использования",
          ],
          ["Faqat logotip", "Только логотип"],
          ["Faqat server kodi", "Только серверный код"],
          ["Faqat fotosuratlar", "Только фотографии"],
        ],
        0,
      ),
      q(
        "Matn va fon o'rtasida yetarli kontrast nima uchun kerak?",
        "Зачем нужен достаточный контраст между текстом и фоном?",
        [
          [
            "Matn oson o'qilishi uchun (ayniqsa ko'rishi zaif foydalanuvchilarga)",
            "Чтобы текст легко читался (особенно людьми со слабым зрением)",
          ],
          ["Sayt tez yuklanishi uchun", "Чтобы сайт быстрее загружался"],
          ["Kod qisqa bo'lishi uchun", "Чтобы код был короче"],
          ["Hech qanday ahamiyati yo'q", "Это неважно"],
        ],
        0,
      ),
      q(
        "Figma nima?",
        "Что такое Figma?",
        [
          [
            "Interfeys dizayni, prototiplash va jamoaviy ishlash uchun bulutli platforma",
            "Облачная платформа для дизайна интерфейсов, прототипирования и совместной работы",
          ],
          ["Matn muharriri", "Текстовый редактор"],
          ["Ma'lumotlar bazasi", "База данных"],
          ["Brauzer", "Браузер"],
        ],
        0,
      ),
      q(
        "Figmada ekran (sahifa) maketi qaysi element ichida yaratiladi?",
        "Внутри какого элемента в Figma создаётся макет экрана (страницы)?",
        [
          ["Frame", "Frame"],
          ["Layer style", "Layer style"],
          ["Plugin", "Plugin"],
          ["Comment", "Comment"],
        ],
        0,
      ),
      q(
        "Figmadagi Auto Layout nima qiladi?",
        "Что делает Auto Layout в Figma?",
        [
          [
            "Elementlarni avtomatik tartiblaydi va kontent o'zgarsa o'lchamni moslaydi",
            "Автоматически выстраивает элементы и подстраивает размер при изменении контента",
          ],
          ["Rasmni o'chiradi", "Удаляет изображение"],
          ["Faylni PDF ga aylantiradi", "Превращает файл в PDF"],
          ["Shriftni o'rnatadi", "Устанавливает шрифт"],
        ],
        0,
      ),
      q(
        "Figmada prototip yaratish uchun ekranlar qanday bog'lanadi?",
        "Как в Figma связываются экраны при создании прототипа?",
        [
          [
            "Prototype rejimida elementdan boshqa Frame ga bog'lanish (interaction) qo'shiladi",
            "В режиме Prototype от элемента к другому Frame добавляется связь (interaction)",
          ],
          [
            "Ekranlarni bitta rasmga birlashtirib",
            "Объединив экраны в одну картинку",
          ],
          ["HTML kod yozib", "Написав HTML-код"],
          ["Hech qanday usul yo'q", "Никак"],
        ],
        0,
      ),
      q(
        "Sketch dasturi qaysi operatsion tizim uchun mo'ljallangan?",
        "Для какой операционной системы предназначена программа Sketch?",
        [
          ["macOS", "macOS"],
          ["Windows", "Windows"],
          ["Android", "Android"],
          ["Linux", "Linux"],
        ],
        0,
      ),
      q(
        "InVision asosan nima uchun ishlatiladi?",
        "Для чего в основном используется InVision?",
        [
          [
            "Interaktiv prototip yaratish va uni foydalanuvchilarda test qilish",
            "Создание интерактивных прототипов и их тестирование на пользователях",
          ],
          ["Video montaj", "Видеомонтаж"],
          ["Server boshqarish", "Управление сервером"],
          ["Ma'lumotlar bazasi yaratish", "Создание базы данных"],
        ],
        0,
      ),
      q(
        "Adobe Illustrator qanday grafika bilan ishlaydi?",
        "С какой графикой работает Adobe Illustrator?",
        [
          ["Vektor grafika", "Векторная графика"],
          ["Faqat fotosuratlar (rastr)", "Только фотографии (растр)"],
          ["3D video", "3D-видео"],
          ["Audio", "Аудио"],
        ],
        0,
      ),
      q(
        "Vektor grafikaning rastr grafikadan afzalligi nima?",
        "В чём преимущество векторной графики перед растровой?",
        [
          [
            "Kattalashtirilganda sifat yo'qolmaydi",
            "При увеличении качество не теряется",
          ],
          ["Har doim ko'proq ranglar bor", "Всегда больше цветов"],
          ["Faqat fotosuratlar uchun", "Только для фотографий"],
          ["Brauzerda ochilmaydi", "Не открывается в браузере"],
        ],
        0,
      ),
      q(
        "Logotip uchun qaysi fayl formati eng mos (sifat yo'qolmasdan kattalashadi)?",
        "Какой формат файла лучше всего подходит для логотипа (масштабируется без потери качества)?",
        [
          ["SVG", "SVG"],
          ["JPG", "JPG"],
          ["MP3", "MP3"],
          ["TXT", "TXT"],
        ],
        0,
      ),
      q(
        "UI Kit ishlatishning afzalliklarini belgilang.",
        "Отметьте преимущества использования UI Kit.",
        [
          ["Dizayn jarayoni tezlashadi", "Ускоряется процесс дизайна"],
          [
            "Interfeys bir xil uslubda bo'ladi",
            "Интерфейс получается в едином стиле",
          ],
          [
            "Brendning vizual tili saqlanadi",
            "Сохраняется визуальный язык бренда",
          ],
          ["Sayt internetsiz ishlaydi", "Сайт работает без интернета"],
        ],
        [0, 1, 2],
      ),
    ],
  },
  {
    key: "g9-html",
    grade: 9,
    title: {
      uz: "9-sinf. HTML va HTML5 asoslari",
      ru: "9 класс. Основы HTML и HTML5",
    },
    description: {
      uz: "Hujjat tuzilmasi, teglar, atributlar, rasm, jadval, ro'yxat, forma va semantik teglar",
      ru: "Структура документа, теги, атрибуты, изображения, таблицы, списки, формы и семантические теги",
    },
    durationMin: 20,
    questions: [
      q(
        "HTML nima?",
        "Что такое HTML?",
        [
          [
            "Veb-sahifa tuzilishini belgilovchi belgilash (markup) tili",
            "Язык разметки, задающий структуру веб-страницы",
          ],
          ["Dasturlash tili", "Язык программирования"],
          ["Ma'lumotlar bazasi", "База данных"],
          ["Brauzer", "Браузер"],
        ],
        0,
      ),
      q(
        "HTML5 hujjati qaysi qator bilan boshlanadi?",
        "С какой строки начинается HTML5-документ?",
        [
          ["<!DOCTYPE html>", "<!DOCTYPE html>"],
          ["<html5>", "<html5>"],
          ["<?xml?>", "<?xml?>"],
          ["<start>", "<start>"],
        ],
        0,
      ),
      q(
        "Sahifada ko'rinadigan barcha kontent qaysi teg ichida yoziladi?",
        "Внутри какого тега пишется весь видимый контент страницы?",
        [
          ["<head>", "<head>"],
          ["<body>", "<body>"],
          ["<title>", "<title>"],
          ["<meta>", "<meta>"],
        ],
        1,
      ),
      q(
        "Brauzer vkladkasidagi sahifa nomi qaysi teg bilan beriladi?",
        "Каким тегом задаётся название страницы на вкладке браузера?",
        [
          ["<h1>", "<h1>"],
          ["<title>", "<title>"],
          ["<header>", "<header>"],
          ["<name>", "<name>"],
        ],
        1,
      ),
      q(
        "Eng katta (birinchi darajali) sarlavha tegi qaysi?",
        "Какой тег задаёт самый крупный заголовок (первого уровня)?",
        [
          ["<h6>", "<h6>"],
          ["<head>", "<head>"],
          ["<h1>", "<h1>"],
          ["<title>", "<title>"],
        ],
        2,
      ),
      q(
        "Havola (link) yaratish uchun qaysi teg ishlatiladi?",
        "Какой тег используется для создания ссылки?",
        [
          ["<link>", "<link>"],
          ["<a>", "<a>"],
          ["<href>", "<href>"],
          ["<url>", "<url>"],
        ],
        1,
      ),
      q(
        "<a> tegida havola manzili qaysi atributda yoziladi?",
        "В каком атрибуте тега <a> указывается адрес ссылки?",
        [
          ["src", "src"],
          ["href", "href"],
          ["alt", "alt"],
          ["link", "link"],
        ],
        1,
      ),
      q(
        "Rasm qo'yish uchun qaysi teg va atribut ishlatiladi?",
        "Какой тег и атрибут используются для вставки изображения?",
        [
          ['<img src="...">', '<img src="...">'],
          ['<image href="...">', '<image href="...">'],
          ['<pic src="...">', '<pic src="...">'],
          ['<img link="...">', '<img link="...">'],
        ],
        0,
      ),
      q(
        "<img> tegidagi alt atributi nima uchun kerak?",
        "Зачем нужен атрибут alt у тега <img>?",
        [
          [
            "Rasm ochilmasa yoki ekran o'quvchi uchun muqobil matn beradi",
            "Даёт альтернативный текст, если картинка не загрузилась, и для экранных чтецов",
          ],
          ["Rasm o'lchamini belgilaydi", "Задаёт размер картинки"],
          ["Rasmni aylantiradi", "Поворачивает картинку"],
          ["Rasmga havola qo'yadi", "Делает картинку ссылкой"],
        ],
        0,
      ),
      q(
        "Raqamlangan (tartiblangan) ro'yxat qaysi teg bilan yaratiladi?",
        "Каким тегом создаётся нумерованный (упорядоченный) список?",
        [
          ["<ul>", "<ul>"],
          ["<ol>", "<ol>"],
          ["<li>", "<li>"],
          ["<dl>", "<dl>"],
        ],
        1,
      ),
      q(
        "Jadvalda bitta qator qaysi teg bilan beriladi?",
        "Каким тегом задаётся строка таблицы?",
        [
          ["<td>", "<td>"],
          ["<th>", "<th>"],
          ["<tr>", "<tr>"],
          ["<table>", "<table>"],
        ],
        2,
      ),
      q(
        "Jadvalda ikki ustunni birlashtirish uchun qaysi atribut ishlatiladi?",
        "Какой атрибут объединяет два столбца в таблице?",
        [
          ["rowspan", "rowspan"],
          ["colspan", "colspan"],
          ["merge", "merge"],
          ["span", "span"],
        ],
        1,
      ),
      q(
        "Parol kiritish maydoni qanday yoziladi?",
        "Как задаётся поле для ввода пароля?",
        [
          ['<input type="password">', '<input type="password">'],
          ['<input type="text" hidden>', '<input type="text" hidden>'],
          ["<password>", "<password>"],
          ['<input type="secret">', '<input type="secret">'],
        ],
        0,
      ),
      q(
        "Bir nechta variantdan faqat bittasini tanlash uchun qaysi input turi ishlatiladi?",
        "Какой тип input позволяет выбрать только один вариант из нескольких?",
        [
          ["checkbox", "checkbox"],
          ["radio", "radio"],
          ["text", "text"],
          ["range", "range"],
        ],
        1,
      ),
      q(
        "Maydonni to'ldirishni majburiy qiladigan atribut qaysi?",
        "Какой атрибут делает поле обязательным для заполнения?",
        [
          ["required", "required"],
          ["readonly", "readonly"],
          ["disabled", "disabled"],
          ["placeholder", "placeholder"],
        ],
        0,
      ),
      q(
        "Qaysilar HTML5 semantik teglari?",
        "Что из перечисленного — семантические теги HTML5?",
        [
          ["<header>", "<header>"],
          ["<nav>", "<nav>"],
          ["<article>", "<article>"],
          ["<footer>", "<footer>"],
          ["<font>", "<font>"],
        ],
        [0, 1, 2, 3],
      ),
      q(
        "Sahifaga video qo'yish uchun HTML5 da qaysi teg bor?",
        "Какой тег HTML5 используется для вставки видео?",
        [
          ["<movie>", "<movie>"],
          ["<video>", "<video>"],
          ["<media>", "<media>"],
          ["<embed-video>", "<embed-video>"],
        ],
        1,
      ),
      q(
        "Navigatsiya menyusi uchun mo'ljallangan semantik teg qaysi?",
        "Какой семантический тег предназначен для навигационного меню?",
        [
          ["<menu-bar>", "<menu-bar>"],
          ["<nav>", "<nav>"],
          ["<section>", "<section>"],
          ["<aside>", "<aside>"],
        ],
        1,
      ),
      q(
        'Inputdagi kulrang yordamchi matn (masalan, "Ismingiz") qaysi atribut bilan beriladi?',
        "Каким атрибутом задаётся серый текст-подсказка в input (например, «Ваше имя»)?",
        [
          ["value", "value"],
          ["title", "title"],
          ["placeholder", "placeholder"],
          ["label", "label"],
        ],
        2,
      ),
      q(
        "Qatorni majburan yangi qatorga o'tkazadigan teg qaysi?",
        "Какой тег принудительно переносит строку?",
        [
          ["<br>", "<br>"],
          ["<hr>", "<hr>"],
          ["<p>", "<p>"],
          ["<lb>", "<lb>"],
        ],
        0,
      ),
    ],
  },
  {
    key: "g9-css",
    grade: 9,
    title: {
      uz: "9-sinf. CSS: selektorlar, Box model, Flexbox, Grid va responsiv dizayn",
      ru: "9 класс. CSS: селекторы, блочная модель, Flexbox, Grid и адаптивный дизайн",
    },
    description: {
      uz: "Selektorlar, rang va shrift, Box model, Flexbox, Grid, media so'rovlar, animatsiya",
      ru: "Селекторы, цвет и шрифт, блочная модель, Flexbox, Grid, медиазапросы, анимация",
    },
    durationMin: 20,
    questions: [
      q(
        "CSS qisqartmasi nimani anglatadi?",
        "Что означает аббревиатура CSS?",
        [
          ["Cascading Style Sheets", "Cascading Style Sheets"],
          ["Computer Style System", "Computer Style System"],
          ["Creative Sheet Script", "Creative Sheet Script"],
          ["Color Style Syntax", "Color Style Syntax"],
        ],
        0,
      ),
      q(
        'class="card" bo\'lgan elementlarni tanlaydigan selektor qaysi?',
        'Какой селектор выбирает элементы с class="card"?',
        [
          ["#card", "#card"],
          [".card", ".card"],
          ["card", "card"],
          ["*card", "*card"],
        ],
        1,
      ),
      q(
        'id="menu" bo\'lgan elementni tanlaydigan selektor qaysi?',
        'Какой селектор выбирает элемент с id="menu"?',
        [
          [".menu", ".menu"],
          ["#menu", "#menu"],
          ["menu", "menu"],
          ["@menu", "@menu"],
        ],
        1,
      ),
      q(
        "Matn rangini qaysi xususiyat o'zgartiradi?",
        "Какое свойство меняет цвет текста?",
        [
          ["background-color", "background-color"],
          ["font-color", "font-color"],
          ["color", "color"],
          ["text-color", "text-color"],
        ],
        2,
      ),
      q(
        "Box model qismlarini ichkaridan tashqariga to'g'ri tartibda ko'rsating.",
        "Укажите части блочной модели в правильном порядке изнутри наружу.",
        [
          [
            "content → padding → border → margin",
            "content → padding → border → margin",
          ],
          [
            "margin → border → padding → content",
            "margin → border → padding → content",
          ],
          [
            "content → margin → border → padding",
            "content → margin → border → padding",
          ],
          [
            "padding → content → margin → border",
            "padding → content → margin → border",
          ],
        ],
        0,
      ),
      q(
        "Element chegarasi (border) bilan kontent orasidagi ichki bo'shliq qanday ataladi?",
        "Как называется внутренний отступ между рамкой (border) и содержимым?",
        [
          ["margin", "margin"],
          ["padding", "padding"],
          ["gap", "gap"],
          ["outline", "outline"],
        ],
        1,
      ),
      q(
        "box-sizing: border-box nima qiladi?",
        "Что делает box-sizing: border-box?",
        [
          [
            "width ga padding va border ham kiradi",
            "В width входят также padding и border",
          ],
          ["Elementni yashiradi", "Скрывает элемент"],
          ["Ramkani o'chiradi", "Убирает рамку"],
          ["Elementni markazlaydi", "Центрирует элемент"],
        ],
        0,
      ),
      q(
        "Flexbox konteynerini qaysi qiymat yaratadi?",
        "Какое значение создаёт flex-контейнер?",
        [
          ["display: block", "display: block"],
          ["display: flex", "display: flex"],
          ["position: flex", "position: flex"],
          ["float: flex", "float: flex"],
        ],
        1,
      ),
      q(
        "Flexboxda elementlarni asosiy o'q bo'ylab markazga qo'yadigan xususiyat qaysi?",
        "Какое свойство Flexbox центрирует элементы по главной оси?",
        [
          ["align-items: center", "align-items: center"],
          ["justify-content: center", "justify-content: center"],
          ["text-align: center", "text-align: center"],
          ["vertical-align: middle", "vertical-align: middle"],
        ],
        1,
      ),
      q(
        "Flexbox va Grid farqi to'g'ri ko'rsatilgan javob qaysi?",
        "В каком ответе верно указана разница между Flexbox и Grid?",
        [
          [
            "Flexbox — bir o'lchamli (qator yoki ustun), Grid — ikki o'lchamli (qator va ustun)",
            "Flexbox — одномерный (строка или столбец), Grid — двумерный (строки и столбцы)",
          ],
          [
            "Flexbox — faqat rasmlar uchun, Grid — faqat matn uchun",
            "Flexbox — только для картинок, Grid — только для текста",
          ],
          ["Hech qanday farq yo'q", "Никакой разницы нет"],
          [
            "Grid eskirgan, Flexbox esa HTML tegi",
            "Grid устарел, а Flexbox — это HTML-тег",
          ],
        ],
        0,
      ),
      q(
        "grid-template-columns: repeat(3, 1fr) nima qiladi?",
        "Что делает grid-template-columns: repeat(3, 1fr)?",
        [
          [
            "3 ta teng kenglikdagi ustun yaratadi",
            "Создаёт 3 колонки одинаковой ширины",
          ],
          ["3 ta qator yaratadi", "Создаёт 3 строки"],
          ["Elementni 3 marta takrorlaydi", "Повторяет элемент 3 раза"],
          ["3px chegara beradi", "Задаёт рамку 3px"],
        ],
        0,
      ),
      q(
        "Ekran kengligiga qarab turli uslub berish uchun nima ishlatiladi?",
        "Что используется, чтобы задавать разные стили в зависимости от ширины экрана?",
        [
          ["@media so'rovlari", "Медиазапросы @media"],
          ["@import", "@import"],
          ["<meta charset>", "<meta charset>"],
          ["z-index", "z-index"],
        ],
        0,
      ),
      q(
        "@media (max-width: 600px) { ... } ichidagi uslublar qachon ishlaydi?",
        "Когда применяются стили внутри @media (max-width: 600px) { ... }?",
        [
          [
            "Ekran kengligi 600px yoki undan kichik bo'lganda",
            "Когда ширина экрана 600px или меньше",
          ],
          ["Faqat 600px dan katta ekranda", "Только на экранах шире 600px"],
          ["Har doim", "Всегда"],
          ["Faqat chop etishda", "Только при печати"],
        ],
        0,
      ),
      q(
        "Responsiv sahifa uchun <head> ichiga qaysi meta teg qo'shiladi?",
        "Какой meta-тег добавляют в <head> для адаптивной страницы?",
        [
          [
            '<meta name="viewport" content="width=device-width, initial-scale=1">',
            '<meta name="viewport" content="width=device-width, initial-scale=1">',
          ],
          ['<meta charset="UTF-8">', '<meta charset="UTF-8">'],
          ['<meta name="author">', '<meta name="author">'],
          ['<meta http-equiv="refresh">', '<meta http-equiv="refresh">'],
        ],
        0,
      ),
      q(
        "Qaysi birlik ildiz (html) elementning shrift o'lchamiga nisbatan hisoblanadi?",
        "Какая единица измеряется относительно размера шрифта корневого элемента (html)?",
        [
          ["px", "px"],
          ["rem", "rem"],
          ["%", "%"],
          ["vh", "vh"],
        ],
        1,
      ),
      q(
        "Elementni 45 gradusga aylantirish uchun nima yoziladi?",
        "Что нужно написать, чтобы повернуть элемент на 45 градусов?",
        [
          ["transform: rotate(45deg)", "transform: rotate(45deg)"],
          ["rotate: 45px", "rotate: 45px"],
          ["transition: 45deg", "transition: 45deg"],
          ["animation: rotate", "animation: rotate"],
        ],
        0,
      ),
      q(
        "Xususiyat o'zgarganda (masalan, :hover da) silliq o'tishni qaysi xususiyat beradi?",
        "Какое свойство даёт плавный переход при изменении свойства (например, при :hover)?",
        [
          ["transition", "transition"],
          ["transform", "transform"],
          ["display", "display"],
          ["position", "position"],
        ],
        0,
      ),
      q(
        "CSS animatsiyaning kadrlari qaysi qoida bilan yoziladi?",
        "Каким правилом описываются кадры CSS-анимации?",
        [
          ["@keyframes", "@keyframes"],
          ["@frames", "@frames"],
          ["@animate", "@animate"],
          ["@media", "@media"],
        ],
        0,
      ),
      q(
        "Sichqoncha element ustiga kelganda uslub berish uchun qaysi psevdoklass ishlatiladi?",
        "Какой псевдокласс задаёт стиль при наведении мыши на элемент?",
        [
          [":active", ":active"],
          [":hover", ":hover"],
          [":focus", ":focus"],
          [":visited", ":visited"],
        ],
        1,
      ),
      q(
        "CSS ni HTML ga ulash usullarini belgilang.",
        "Отметьте способы подключения CSS к HTML.",
        [
          [
            'Tashqi fayl: <link rel="stylesheet" href="style.css">',
            'Внешний файл: <link rel="stylesheet" href="style.css">',
          ],
          ["<style> tegi ichida", "Внутри тега <style>"],
          ["style atributi orqali (inline)", "Через атрибут style (inline)"],
          ['<script src="style.css">', '<script src="style.css">'],
        ],
        [0, 1, 2],
      ),
    ],
  },
];
