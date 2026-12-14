// 9-sinf, UX/UI dizayn va Advanced Front-end: V–VIII boblar
import { q, type ContentTest } from "./types";

export const grade9B: ContentTest[] = [
  {
    key: "g9-javascript",
    grade: 9,
    title: {
      uz: "9-sinf. JavaScript asoslari, DOM va eventlar",
      ru: "9 класс. Основы JavaScript, DOM и события",
    },
    description: {
      uz: "O'zgaruvchilar, ma'lumot turlari, shartlar, sikllar, funksiyalar, DOM, BOM va eventlar",
      ru: "Переменные, типы данных, условия, циклы, функции, DOM, BOM и события",
    },
    durationMin: 20,
    questions: [
      q(
        "JavaScript asosan nima uchun ishlatiladi?",
        "Для чего в основном используется JavaScript?",
        [
          [
            "Veb-sahifaga interaktivlik qo'shish uchun",
            "Чтобы добавлять интерактивность на веб-страницу",
          ],
          ["Faqat sahifa ranglari uchun", "Только для цветов страницы"],
          ["Faqat rasm chizish uchun", "Только для рисования картинок"],
          ["Kompyuterni yig'ish uchun", "Для сборки компьютера"],
        ],
        0,
      ),
      q(
        "Qiymatini qayta o'zgartirib bo'lmaydigan o'zgaruvchi qaysi kalit so'z bilan e'lon qilinadi?",
        "Каким ключевым словом объявляется переменная, которую нельзя переприсвоить?",
        [
          ["let", "let"],
          ["var", "var"],
          ["const", "const"],
          ["static", "static"],
        ],
        2,
      ),
      q(
        'typeof "salom" natijasi qanday?',
        'Каков результат typeof "salom"?',
        [
          ['"string"', '"string"'],
          ['"text"', '"text"'],
          ['"object"', '"object"'],
          ['"char"', '"char"'],
        ],
        0,
      ),
      q(
        '"5" + 3 ifodasining natijasi qanday?',
        'Каков результат выражения "5" + 3?',
        [
          ["8", "8"],
          ['"53"', '"53"'],
          ["2", "2"],
          ["Xato", "Ошибка"],
        ],
        1,
      ),
      q(
        '2 === "2" ifodasining natijasi qanday?',
        'Каков результат выражения 2 === "2"?',
        [
          ["true", "true"],
          ["false", "false"],
          ["undefined", "undefined"],
          ["Xato", "Ошибка"],
        ],
        1,
      ),
      q(
        "JavaScriptdagi primitiv ma'lumot turlarini belgilang.",
        "Отметьте примитивные типы данных в JavaScript.",
        [
          ["number", "number"],
          ["string", "string"],
          ["boolean", "boolean"],
          ["div", "div"],
        ],
        [0, 1, 2],
      ),
      q(
        "for (let i = 0; i < 3; i++) { ... } sikli necha marta bajariladi?",
        "Сколько раз выполнится цикл for (let i = 0; i < 3; i++) { ... }?",
        [
          ["2", "2"],
          ["3", "3"],
          ["4", "4"],
          ["Cheksiz", "Бесконечно"],
        ],
        1,
      ),
      q(
        "let x = 10; if (x > 5) { x = x - 3 } else { x = 0 }. Natijada x nechaga teng?",
        "let x = 10; if (x > 5) { x = x - 3 } else { x = 0 }. Чему будет равно x?",
        [
          ["10", "10"],
          ["7", "7"],
          ["0", "0"],
          ["13", "13"],
        ],
        1,
      ),
      q(
        "function sum(a, b) { return a + b } bo'lsa, sum(2, 3) nimani qaytaradi?",
        "Если function sum(a, b) { return a + b }, что вернёт sum(2, 3)?",
        [
          ["5", "5"],
          ['"23"', '"23"'],
          ["6", "6"],
          ["undefined", "undefined"],
        ],
        0,
      ),
      q(
        "Arrow (strelkali) funksiya to'g'ri yozilgan variant qaysi?",
        "Какой вариант — правильно записанная стрелочная функция?",
        [
          ["const f = (a) => a * 2;", "const f = (a) => a * 2;"],
          ["const f = function => a * 2;", "const f = function => a * 2;"],
          ["const f = a -> a * 2;", "const f = a -> a * 2;"],
          ["arrow f(a) { a * 2 }", "arrow f(a) { a * 2 }"],
        ],
        0,
      ),
      q(
        "[1, 2, 3].map(n => n * 2) natijasi qanday?",
        "Каков результат [1, 2, 3].map(n => n * 2)?",
        [
          ["[2, 4, 6]", "[2, 4, 6]"],
          ["[1, 2, 3]", "[1, 2, 3]"],
          ["12", "12"],
          ["6", "6"],
        ],
        0,
      ),
      q(
        "DOM nima?",
        "Что такое DOM?",
        [
          [
            "HTML sahifaning JavaScript orqali boshqariladigan obyektlar daraxti",
            "Дерево объектов HTML-страницы, которым управляет JavaScript",
          ],
          ["Ma'lumotlar bazasi", "База данных"],
          ["CSS freymvork", "CSS-фреймворк"],
          ["Brauzerning nomi", "Название браузера"],
        ],
        0,
      ),
      q(
        'id="title" bo\'lgan elementni topish uchun qaysi metod ishlatiladi?',
        'Какой метод находит элемент с id="title"?',
        [
          [
            'document.getElementById("title")',
            'document.getElementById("title")',
          ],
          ['document.getElement("#title")', 'document.getElement("#title")'],
          ['window.find("title")', 'window.find("title")'],
          ['document.id("title")', 'document.id("title")'],
        ],
        0,
      ),
      q(
        'document.querySelector(".btn") nimani qaytaradi?',
        'Что возвращает document.querySelector(".btn")?',
        [
          ["btn klassli birinchi elementni", "Первый элемент с классом btn"],
          ["btn klassli barcha elementlarni", "Все элементы с классом btn"],
          ["Har doim null", "Всегда null"],
          ["Sahifaning sarlavhasini", "Заголовок страницы"],
        ],
        0,
      ),
      q(
        "Element ichidagi matnni o'zgartirish uchun qaysi xususiyat ishlatiladi?",
        "Какое свойство меняет текст внутри элемента?",
        [
          ["textContent", "textContent"],
          ["style", "style"],
          ["value()", "value()"],
          ["src", "src"],
        ],
        0,
      ),
      q(
        "Tugmani bosish hodisasiga funksiya qanday ulanadi?",
        "Как привязать функцию к событию нажатия на кнопку?",
        [
          [
            'button.addEventListener("click", handler)',
            'button.addEventListener("click", handler)',
          ],
          ['button.on("press", handler)', 'button.on("press", handler)'],
          ['button.click = "handler"', 'button.click = "handler"'],
          ["addClick(button, handler)", "addClick(button, handler)"],
        ],
        0,
      ),
      q(
        "Forma yuborilganda sahifa qayta yuklanishini qaysi metod to'xtatadi?",
        "Какой метод отменяет перезагрузку страницы при отправке формы?",
        [
          ["event.preventDefault()", "event.preventDefault()"],
          ["event.stop()", "event.stop()"],
          ["form.reload(false)", "form.reload(false)"],
          ["return true", "return true"],
        ],
        0,
      ),
      q(
        "Input maydonidagi har bir o'zgarishda ishlaydigan event qaysi?",
        "Какое событие срабатывает при каждом изменении поля ввода?",
        [
          ["input", "input"],
          ["load", "load"],
          ["scroll", "scroll"],
          ["resize", "resize"],
        ],
        0,
      ),
      q(
        "BOM (Browser Object Model) ga tegishli obyektlarni belgilang.",
        "Отметьте объекты, относящиеся к BOM (Browser Object Model).",
        [
          ["window", "window"],
          ["location", "location"],
          ["history", "history"],
          ["<div> elementi", "Элемент <div>"],
        ],
        [0, 1, 2],
      ),
      q(
        "Ma'lumotni brauzerda sahifa yopilgandan keyin ham saqlash uchun nima ishlatiladi?",
        "Что используется, чтобы данные в браузере сохранялись и после закрытия страницы?",
        [
          ["localStorage", "localStorage"],
          ["console.log", "console.log"],
          ["alert", "alert"],
          ["let", "let"],
        ],
        0,
      ),
    ],
  },
  {
    key: "g9-ts-frameworks",
    grade: 9,
    title: {
      uz: "9-sinf. TypeScript, Bootstrap va Tailwind CSS",
      ru: "9 класс. TypeScript, Bootstrap и Tailwind CSS",
    },
    description: {
      uz: "Tiplar va interfeyslar, Bootstrap grid va komponentlari, Tailwind utility klasslari",
      ru: "Типы и интерфейсы, сетка и компоненты Bootstrap, утилитарные классы Tailwind",
    },
    durationMin: 15,
    questions: [
      q(
        "TypeScript nima?",
        "Что такое TypeScript?",
        [
          [
            "Tiplar qo'shilgan JavaScript (JavaScriptning tiplangan versiyasi)",
            "JavaScript с типами (типизированная версия JavaScript)",
          ],
          ["CSS freymvork", "CSS-фреймворк"],
          ["Ma'lumotlar bazasi", "База данных"],
          ["Dizayn dasturi", "Программа для дизайна"],
        ],
        0,
      ),
      q(
        "TypeScriptda son tipidagi o'zgaruvchi qanday e'lon qilinadi?",
        "Как в TypeScript объявить переменную числового типа?",
        [
          ["let age: number = 15;", "let age: number = 15;"],
          ["let age = number(15);", "let age = number(15);"],
          ["number age = 15;", "number age = 15;"],
          ["let age: int = 15;", "let age: int = 15;"],
        ],
        0,
      ),
      q(
        "TypeScriptda obyekt shaklini (maydonlari va tiplarini) tavsiflash uchun nima ishlatiladi?",
        "Что используется в TypeScript для описания формы объекта (полей и их типов)?",
        [
          ["interface", "interface"],
          ['class="..."', 'class="..."'],
          ["@media", "@media"],
          ["<div>", "<div>"],
        ],
        0,
      ),
      q(
        "let id: string | number; yozuvi nimani bildiradi?",
        "Что означает запись let id: string | number;?",
        [
          [
            "id matn yoki son bo'lishi mumkin",
            "id может быть строкой или числом",
          ],
          ["id faqat matn", "id — только строка"],
          ["id ikkita qiymatga ega massiv", "id — массив из двух значений"],
          ["Bu xato yozuv", "Это ошибочная запись"],
        ],
        0,
      ),
      q(
        "Brauzer TypeScript kodini qanday bajaradi?",
        "Как браузер выполняет код на TypeScript?",
        [
          [
            "TypeScript avval JavaScriptga kompilyatsiya qilinadi",
            "Сначала TypeScript компилируется в JavaScript",
          ],
          [
            "Brauzer uni to'g'ridan-to'g'ri o'qiydi",
            "Браузер читает его напрямую",
          ],
          ["Uni CSS ga aylantirish kerak", "Его нужно превратить в CSS"],
          ["Brauzerda ishlamaydi", "Он не работает в браузере"],
        ],
        0,
      ),
      q(
        "Bootstrap nima?",
        "Что такое Bootstrap?",
        [
          [
            "Tayyor UI komponentlari va grid tizimiga ega front-end freymvork",
            "Front-end-фреймворк с готовыми UI-компонентами и сеточной системой",
          ],
          ["Dasturlash tili", "Язык программирования"],
          ["Operatsion tizim", "Операционная система"],
          ["Ma'lumotlar bazasi", "База данных"],
        ],
        0,
      ),
      q(
        "Bootstrap grid tizimida bir qator necha ustunga bo'lingan?",
        "На сколько колонок делится строка в сетке Bootstrap?",
        [
          ["6", "6"],
          ["10", "10"],
          ["12", "12"],
          ["16", "16"],
        ],
        2,
      ),
      q(
        "Bootstrapda col-md-6 klassi nimani bildiradi?",
        "Что означает класс col-md-6 в Bootstrap?",
        [
          [
            "md va undan katta ekranlarda element qator kengligining yarmini egallaydi",
            "На экранах md и шире элемент занимает половину ширины строки",
          ],
          ["Element 6px kenglikda", "Ширина элемента 6px"],
          ["6 ta element yaratadi", "Создаёт 6 элементов"],
          ["Faqat telefonda yashiriladi", "Скрывается только на телефоне"],
        ],
        0,
      ),
      q(
        "Bootstrapda asosiy (ko'k) tugma qaysi klasslar bilan yaratiladi?",
        "Какими классами в Bootstrap создаётся основная (синяя) кнопка?",
        [
          ["btn btn-primary", "btn btn-primary"],
          ["button-blue", "button-blue"],
          ["btn-main", "btn-main"],
          ["bg-button", "bg-button"],
        ],
        0,
      ),
      q(
        "Bootstrapni loyihaga tez ulash usuli qaysi?",
        "Какой способ позволяет быстро подключить Bootstrap к проекту?",
        [
          [
            "CDN orqali <link> (CSS) va <script> (JS) teglarini qo'shish",
            "Добавить теги <link> (CSS) и <script> (JS) через CDN",
          ],
          ["Brauzerni qayta o'rnatish", "Переустановить браузер"],
          ["Figmada eksport qilish", "Экспортировать из Figma"],
          ["Hech qanday ulash kerak emas", "Подключать ничего не нужно"],
        ],
        0,
      ),
      q(
        "Tailwind CSS qanday yondashuvga asoslangan?",
        "На каком подходе основан Tailwind CSS?",
        [
          [
            "Utility-first: har bir kichik uslub uchun alohida klass",
            "Utility-first: отдельный класс для каждого небольшого стиля",
          ],
          ["Faqat tayyor shablonlar", "Только готовые шаблоны"],
          ["Faqat inline style", "Только inline-стили"],
          ["JavaScript animatsiyalari", "Анимации на JavaScript"],
        ],
        0,
      ),
      q(
        "Tailwindda p-4 klassi nima qiladi?",
        "Что делает класс p-4 в Tailwind?",
        [
          [
            "Har tomondan ichki bo'shliq (padding) beradi",
            "Задаёт внутренний отступ (padding) со всех сторон",
          ],
          ["Matnni 4 marta kattalashtiradi", "Увеличивает текст в 4 раза"],
          ["4 ta ustun yaratadi", "Создаёт 4 колонки"],
          ["Paragraf qo'shadi", "Добавляет абзац"],
        ],
        0,
      ),
      q(
        "Tailwindda md:flex klassi qachon ishlaydi?",
        "Когда срабатывает класс md:flex в Tailwind?",
        [
          ["md va undan katta ekranlarda", "На экранах md и шире"],
          ["Faqat telefonda", "Только на телефоне"],
          ["Sichqoncha ustiga kelganda", "При наведении мыши"],
          ["Hech qachon", "Никогда"],
        ],
        0,
      ),
      q(
        "Tailwindda sichqoncha ustiga kelganda fon rangini o'zgartirish qanday yoziladi?",
        "Как в Tailwind изменить цвет фона при наведении мыши?",
        [
          ["hover:bg-blue-700", "hover:bg-blue-700"],
          ["bg-hover-blue", "bg-hover-blue"],
          ["on-hover:blue", "on-hover:blue"],
          [":hover-bg-700", ":hover-bg-700"],
        ],
        0,
      ),
      q(
        "Tailwindda matnni markazlash va qalin qilish uchun qaysi klasslar kerak?",
        "Какие классы Tailwind выравнивают текст по центру и делают его жирным?",
        [
          ["text-center font-bold", "text-center font-bold"],
          ["center bold", "center bold"],
          ["align-middle text-strong", "align-middle text-strong"],
          ["text-mid weight-700", "text-mid weight-700"],
        ],
        0,
      ),
    ],
  },
  {
    key: "g9-react",
    grade: 9,
    title: {
      uz: "9-sinf. React.js, React Router va Redux",
      ru: "9 класс. React.js, React Router и Redux",
    },
    description: {
      uz: "Komponentlar, JSX, props va state, eventlar, routing, Redux va testlash",
      ru: "Компоненты, JSX, props и state, события, маршрутизация, Redux и тестирование",
    },
    durationMin: 20,
    questions: [
      q(
        "React nima?",
        "Что такое React?",
        [
          [
            "Komponentlar asosida foydalanuvchi interfeysi yaratish uchun JavaScript kutubxonasi",
            "JavaScript-библиотека для создания пользовательских интерфейсов из компонентов",
          ],
          ["Ma'lumotlar bazasi", "База данных"],
          ["CSS freymvork", "CSS-фреймворк"],
          ["Operatsion tizim", "Операционная система"],
        ],
        0,
      ),
      q(
        "React komponenti nima?",
        "Что такое компонент React?",
        [
          [
            "Interfeysning qayta ishlatiladigan mustaqil qismi",
            "Переиспользуемая самостоятельная часть интерфейса",
          ],
          ["CSS fayli", "CSS-файл"],
          ["Server", "Сервер"],
          ["Brauzer kengaytmasi", "Расширение браузера"],
        ],
        0,
      ),
      q(
        "JSX nima?",
        "Что такое JSX?",
        [
          [
            "JavaScript ichida HTMLga o'xshash sintaksisda UI yozish imkonini beruvchi kengaytma",
            "Расширение, позволяющее писать UI внутри JavaScript в HTML-подобном синтаксисе",
          ],
          ["Yangi dasturlash tili", "Новый язык программирования"],
          ["Rasm formati", "Формат изображений"],
          ["Ma'lumotlar bazasi so'rovi", "Запрос к базе данных"],
        ],
        0,
      ),
      q(
        "JSX da CSS klassi qaysi atribut bilan beriladi?",
        "Каким атрибутом в JSX задаётся CSS-класс?",
        [
          ["class", "class"],
          ["className", "className"],
          ["cssClass", "cssClass"],
          ["style", "style"],
        ],
        1,
      ),
      q(
        "React komponent nomi qanday harf bilan boshlanishi kerak?",
        "С какой буквы должно начинаться имя компонента React?",
        [
          ["Bosh (katta) harf bilan", "С заглавной буквы"],
          ["Kichik harf bilan", "Со строчной буквы"],
          ["Raqam bilan", "С цифры"],
          ["$ belgisi bilan", "Со знака $"],
        ],
        0,
      ),
      q(
        "Props haqida qaysi gap to'g'ri?",
        "Какое утверждение о props верно?",
        [
          [
            "Komponentga ota komponentdan uzatiladi va uning ichida o'zgartirilmaydi",
            "Передаются компоненту от родителя и внутри него не изменяются",
          ],
          [
            "Komponent ularni xohlagancha o'zgartiradi",
            "Компонент может менять их как угодно",
          ],
          ["Ular faqat CSS uchun", "Они только для CSS"],
          ["Ular serverda saqlanadi", "Они хранятся на сервере"],
        ],
        0,
      ),
      q(
        "State nima?",
        "Что такое state?",
        [
          [
            "Komponentning o'zi boshqaradigan, o'zgarganda qayta chiziladigan ma'lumot",
            "Данные, которыми управляет сам компонент; при их изменении он перерисовывается",
          ],
          ["Global CSS o'zgaruvchisi", "Глобальная CSS-переменная"],
          ["HTML tegi", "HTML-тег"],
          ["Brauzer tarixi", "История браузера"],
        ],
        0,
      ),
      q(
        "const [count, setCount] = useState(0); qatorida setCount nima?",
        "Что такое setCount в строке const [count, setCount] = useState(0);?",
        [
          [
            "count qiymatini yangilaydigan funksiya",
            "Функция, обновляющая значение count",
          ],
          ["Boshlang'ich qiymat", "Начальное значение"],
          ["Komponent nomi", "Имя компонента"],
          ["CSS klassi", "CSS-класс"],
        ],
        0,
      ),
      q(
        "React tugmasiga bosish hodisasi qanday ulanadi?",
        "Как в React привязать обработчик нажатия к кнопке?",
        [
          ["<button onClick={handleClick}>", "<button onClick={handleClick}>"],
          [
            '<button onclick="handleClick()">',
            '<button onclick="handleClick()">',
          ],
          ["<button click={handleClick}>", "<button click={handleClick}>"],
          [
            "<button on-click={handleClick}>",
            "<button on-click={handleClick}>",
          ],
        ],
        0,
      ),
      q(
        "Ro'yxatni map() bilan chizganda har bir elementga nima berish kerak?",
        "Что нужно передать каждому элементу при выводе списка через map()?",
        [
          ["Noyob key prop", "Уникальный проп key"],
          ["id CSS selektori", "CSS-селектор id"],
          ["style atributi", "Атрибут style"],
          ["Hech narsa", "Ничего"],
        ],
        0,
      ),
      q(
        "Komponent ekranga chiqqandan keyin ma'lumot yuklash kabi qo'shimcha amallar uchun qaysi hook ishlatiladi?",
        "Какой хук используют для побочных действий, например загрузки данных после отрисовки компонента?",
        [
          ["useEffect", "useEffect"],
          ["useState", "useState"],
          ["useClass", "useClass"],
          ["useStyle", "useStyle"],
        ],
        0,
      ),
      q(
        "React Router nima uchun kerak?",
        "Для чего нужен React Router?",
        [
          [
            "URL bo'yicha sahifalar (komponentlar) o'rtasida o'tish uchun",
            "Для перехода между страницами (компонентами) по URL",
          ],
          [
            "Internet routerini sozlash uchun",
            "Для настройки интернет-роутера",
          ],
          ["CSS yozish uchun", "Для написания CSS"],
          ["Ma'lumotlar bazasi uchun", "Для базы данных"],
        ],
        0,
      ),
      q(
        "React Routerda sahifani qayta yuklamasdan boshqa sahifaga o'tish havolasi qaysi?",
        "Какая ссылка в React Router переходит на другую страницу без перезагрузки?",
        [
          ['<Link to="/about">', '<Link to="/about">'],
          ['<a href="/about" reload>', '<a href="/about" reload>'],
          ['<Go page="/about">', '<Go page="/about">'],
          ['<Route link="/about">', '<Route link="/about">'],
        ],
        0,
      ),
      q(
        "/users/:id manzilidagi id qiymatini qaysi hook bilan olish mumkin?",
        "Каким хуком можно получить значение id из маршрута /users/:id?",
        [
          ["useParams", "useParams"],
          ["useState", "useState"],
          ["useEffect", "useEffect"],
          ["useId", "useId"],
        ],
        0,
      ),
      q(
        "Redux da butun ilova holati qayerda saqlanadi?",
        "Где в Redux хранится состояние всего приложения?",
        [
          ["Store da", "В store"],
          ["Har bir tugmada", "В каждой кнопке"],
          ["CSS faylida", "В CSS-файле"],
          ["URL da", "В URL"],
        ],
        0,
      ),
      q(
        "Redux da action nima?",
        "Что такое action в Redux?",
        [
          [
            "Nima sodir bo'lganini bildiradigan, type maydoniga ega obyekt",
            "Объект с полем type, описывающий, что произошло",
          ],
          ["CSS animatsiyasi", "CSS-анимация"],
          ["HTML formasi", "HTML-форма"],
          ["Server manzili", "Адрес сервера"],
        ],
        0,
      ),
      q(
        "Reducer nima?",
        "Что такое reducer?",
        [
          [
            "(state, action) ni olib, yangi state qaytaradigan sof funksiya",
            "Чистая функция, которая принимает (state, action) и возвращает новый state",
          ],
          [
            "Rasmni kichraytiruvchi dastur",
            "Программа для уменьшения картинок",
          ],
          ["Server", "Сервер"],
          ["Brauzer kengaytmasi", "Расширение браузера"],
        ],
        0,
      ),
      q(
        "Redux da ma'lumot oqimi qanday?",
        "Каков поток данных в Redux?",
        [
          [
            "Bir yo'nalishli: dispatch(action) → reducer → store → UI",
            "Однонаправленный: dispatch(action) → reducer → store → UI",
          ],
          ["Tasodifiy", "Случайный"],
          ["Faqat UI dan serverga", "Только от UI к серверу"],
          [
            "Ikki tomonlama bog'lanish (two-way binding)",
            "Двусторонняя привязка (two-way binding)",
          ],
        ],
        0,
      ),
      q(
        "Redux Toolkit da state, reducerlar va actionlarni birga yaratadigan funksiya qaysi?",
        "Какая функция Redux Toolkit создаёт state, редьюсеры и экшены вместе?",
        [
          ["createSlice", "createSlice"],
          ["createElement", "createElement"],
          ["useEffect", "useEffect"],
          ["querySelector", "querySelector"],
        ],
        0,
      ),
      q(
        "React Testing Library da komponentni testda chizish va matnni topish uchun nimalar ishlatiladi?",
        "Что используется в React Testing Library, чтобы отрисовать компонент в тесте и найти текст?",
        [
          ["render va screen.getByText", "render и screen.getByText"],
          ["console.log va alert", "console.log и alert"],
          ["git add va git commit", "git add и git commit"],
          ["@media va @keyframes", "@media и @keyframes"],
        ],
        0,
      ),
    ],
  },
];
