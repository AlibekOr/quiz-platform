// 8-sinf, Computer Science Foundation: II–III boblar va yakuniy nazorat
import { q, type ContentTest } from "./types";

export const grade8B: ContentTest[] = [
  {
    key: "g8-digital-cloud",
    grade: 8,
    title: {
      uz: "8-sinf. Raqamli savodxonlik, bulutli xizmatlar va IT yo'nalishlari",
      ru: "8 класс. Цифровая грамотность, облачные сервисы и IT-направления",
    },
    description: {
      uz: "Raqamli madaniyat, raqamli transformatsiya, bulut, touch typing, IT kasblari",
      ru: "Цифровая культура, цифровая трансформация, облако, слепая печать, IT-профессии",
    },
    durationMin: 15,
    questions: [
      q(
        "Bulutli xizmat (cloud) nima?",
        "Что такое облачный сервис (cloud)?",
        [
          [
            "Fayllar va dasturlar internetdagi serverlarda saqlanadigan va ishlaydigan xizmat",
            "Сервис, где файлы и программы хранятся и работают на серверах в интернете",
          ],
          ["Ob-havo ma'lumoti", "Прогноз погоды"],
          ["Kompyuterdagi Savat", "Корзина на компьютере"],
          ["Fleshkaning turi", "Вид флешки"],
        ],
        0,
      ),
      q(
        "Qaysilar bulutli saqlash xizmatlari?",
        "Что из перечисленного — облачные хранилища?",
        [
          ["Google Drive", "Google Drive"],
          ["OneDrive", "OneDrive"],
          ["Dropbox", "Dropbox"],
          ["Paint", "Paint"],
          ["Notepad", "Блокнот (Notepad)"],
        ],
        [0, 1, 2],
      ),
      q(
        "Google Docs da bir hujjat ustida bir nechta odam bir vaqtda ishlay oladimi?",
        "Могут ли в Google Docs несколько человек одновременно работать над одним документом?",
        [
          [
            "Ha, ruxsat berilsa, birgalikda real vaqtda ishlash mumkin",
            "Да, при наличии доступа можно работать вместе в реальном времени",
          ],
          ["Yo'q, faqat bitta odam", "Нет, только один человек"],
          ["Faqat internetsiz", "Только без интернета"],
          ["Faqat telefonda", "Только с телефона"],
        ],
        0,
      ),
      q(
        "Google Sheets qanday hujjatlar bilan ishlash uchun mo'ljallangan?",
        "Для работы с какими документами предназначен Google Sheets?",
        [
          ["Elektron jadvallar", "Электронные таблицы"],
          ["Taqdimotlar", "Презентации"],
          ["Videomontaj", "Видеомонтаж"],
          ["Elektron pochta", "Электронная почта"],
        ],
        0,
      ),
      q(
        "Vazifalarni kartochkalar va ustunlarda boshqarish uchun qaysi xizmat ishlatiladi?",
        "Какой сервис используют для управления задачами в виде карточек и колонок?",
        [
          ["Trello", "Trello"],
          ["Photoshop", "Photoshop"],
          ["Calculator", "Калькулятор"],
          ["BIOS", "BIOS"],
        ],
        0,
      ),
      q(
        "Touch typing usuli nima?",
        "Что такое метод слепой печати (touch typing)?",
        [
          [
            "Klaviaturaga qaramasdan 10 barmoq bilan yozish",
            "Печать десятью пальцами, не глядя на клавиатуру",
          ],
          ["Faqat bitta barmoq bilan yozish", "Печать одним пальцем"],
          ["Sensorli ekranda chizish", "Рисование на сенсорном экране"],
          ["Ovoz bilan yozish", "Голосовой ввод"],
        ],
        0,
      ),
      q(
        "10 barmoq usulida ko'rsatkich barmoqlar qaysi tugmalarda turadi?",
        "На каких клавишах лежат указательные пальцы при печати десятью пальцами?",
        [
          ["Q va P", "Q и P"],
          ["F va J", "F и J"],
          ["A va L", "A и L"],
          ["Z va M", "Z и M"],
        ],
        1,
      ),
      q(
        "Raqamli transformatsiya nima?",
        "Что такое цифровая трансформация?",
        [
          [
            "Xizmat va jarayonlarni raqamli texnologiyalar asosida qayta qurish",
            "Перестройка услуг и процессов на основе цифровых технологий",
          ],
          ["Kompyuterni qayta yig'ish", "Пересборка компьютера"],
          ["Rasmni qora-oq qilish", "Перевод фото в чёрно-белое"],
          ["Faylni boshqa papkaga ko'chirish", "Перенос файла в другую папку"],
        ],
        0,
      ),
      q(
        "Qaysi biri raqamli transformatsiyaga misol?",
        "Что является примером цифровой трансформации?",
        [
          [
            "Davlat xizmatlarini onlayn portal orqali olish",
            "Получение госуслуг через онлайн-портал",
          ],
          ["Daftarga qo'lda yozish", "Записи от руки в тетради"],
          [
            "Pochta orqali qog'oz xat yuborish",
            "Отправка бумажного письма по почте",
          ],
          [
            "Navbatda turib ariza topshirish",
            "Подача заявления в живой очереди",
          ],
        ],
        0,
      ),
      q(
        "Internetdagi ma'lumot ishonchli ekanini qanday tekshirish mumkin?",
        "Как проверить, что информация в интернете достоверна?",
        [
          [
            "Bir nechta rasmiy va ishonchli manbalar bilan solishtirish",
            "Сравнить с несколькими официальными и надёжными источниками",
          ],
          ["Ko'p layk olganiga qarash", "Смотреть на количество лайков"],
          [
            "Sarlavhasi qiziqarli bo'lsa, ishonish",
            "Верить, если заголовок интересный",
          ],
          ["Do'stlarga darhol tarqatish", "Сразу переслать друзьям"],
        ],
        0,
      ),
      q(
        "Ma'lumotlarni tahlil qilib, ulardan xulosa va bashorat chiqaradigan IT yo'nalishi qaysi?",
        "Какое IT-направление анализирует данные и делает по ним выводы и прогнозы?",
        [
          ["Data Science", "Data Science"],
          ["DevOps", "DevOps"],
          ["Web dizayn", "Веб-дизайн"],
          ["Kompyuter yig'ish", "Сборка компьютеров"],
        ],
        0,
      ),
      q(
        "Tizim va ma'lumotlarni hujumlardan himoya qiluvchi IT yo'nalishi qaysi?",
        "Какое IT-направление защищает системы и данные от атак?",
        [
          ["Mobile", "Mobile"],
          ["Cybersecurity", "Cybersecurity"],
          ["UI dizayn", "UI-дизайн"],
          ["Data Science", "Data Science"],
        ],
        1,
      ),
      q(
        "DevOps mutaxassisi asosan nima bilan shug'ullanadi?",
        "Чем в основном занимается DevOps-специалист?",
        [
          [
            "Dasturni serverga chiqarish, avtomatlashtirish va infratuzilmani boshqarish",
            "Выкладкой программ на серверы, автоматизацией и управлением инфраструктурой",
          ],
          ["Logotip chizish", "Рисованием логотипов"],
          ["Matn tarjima qilish", "Переводом текстов"],
          ["Kompyuterni bo'yash", "Покраской компьютеров"],
        ],
        0,
      ),
      q(
        "Machine Learning (mashinani o'qitish) nima?",
        "Что такое машинное обучение (Machine Learning)?",
        [
          [
            "Kompyuterning ma'lumotlardan o'rganib, qaror qabul qilishi",
            "Обучение компьютера на данных для принятия решений",
          ],
          ["Robotni yig'ish", "Сборка робота"],
          ["Klaviaturada tez yozish", "Быстрая печать"],
          ["Kompyuterni tozalash", "Чистка компьютера"],
        ],
        0,
      ),
      q(
        "Internetda muloqot odobiga mos keladiganlarni belgilang.",
        "Отметьте то, что соответствует правилам общения в интернете.",
        [
          ["Boshqalarni hurmat qilish", "Уважать других"],
          [
            "Birovning shaxsiy ma'lumotini ruxsatsiz tarqatmaslik",
            "Не распространять чужие личные данные без разрешения",
          ],
          ["Haqoratli izoh yozish", "Писать оскорбительные комментарии"],
          [
            "Tekshirilmagan ma'lumotni tarqatmaslik",
            "Не распространять непроверенную информацию",
          ],
        ],
        [0, 1, 3],
      ),
    ],
  },
  {
    key: "g8-git",
    grade: 8,
    title: {
      uz: "8-sinf. Git va GitHub bilan tanishuv",
      ru: "8 класс. Знакомство с Git и GitHub",
    },
    description: {
      uz: "Versiyalarni boshqarish, repository, commit, branch va asosiy buyruqlar",
      ru: "Контроль версий, репозиторий, коммит, ветка и основные команды",
    },
    durationMin: 15,
    questions: [
      q(
        "Git nima?",
        "Что такое Git?",
        [
          [
            "Versiyalarni boshqarish tizimi (version control system)",
            "Система контроля версий (version control system)",
          ],
          ["Brauzer", "Браузер"],
          ["Antivirus", "Антивирус"],
          ["Grafik muharrir", "Графический редактор"],
        ],
        0,
      ),
      q(
        "GitHub nima?",
        "Что такое GitHub?",
        [
          [
            "Git repositorylarini internetda saqlash va birgalikda ishlash platformasi",
            "Платформа для хранения Git-репозиториев в интернете и совместной работы",
          ],
          ["Operatsion tizim", "Операционная система"],
          ["Dasturlash tili", "Язык программирования"],
          ["Kompyuter qurilmasi", "Устройство компьютера"],
        ],
        0,
      ),
      q(
        "Repository (repo) nima?",
        "Что такое репозиторий (repo)?",
        [
          [
            "Loyiha fayllari va ularning o'zgarishlar tarixi saqlanadigan joy",
            "Место, где хранятся файлы проекта и история их изменений",
          ],
          ["Bitta rasm fayli", "Один файл изображения"],
          ["Elektron pochta qutisi", "Почтовый ящик"],
          ["Parol", "Пароль"],
        ],
        0,
      ),
      q(
        "Yangi Git repositoryni yaratish (boshlash) buyrug'i qaysi?",
        "Какая команда создаёт (инициализирует) новый Git-репозиторий?",
        [
          ["git init", "git init"],
          ["git push", "git push"],
          ["git log", "git log"],
          ["git clone", "git clone"],
        ],
        0,
      ),
      q(
        "Commit nima?",
        "Что такое коммит (commit)?",
        [
          [
            'O\'zgarishlarning izoh bilan saqlangan "surati" (versiyasi)',
            "Сохранённый «снимок» (версия) изменений с описанием",
          ],
          ["Faylni o'chirish", "Удаление файла"],
          ["Loyihani yopish", "Закрытие проекта"],
          ["Internetga ulanish", "Подключение к интернету"],
        ],
        0,
      ),
      q(
        "Fayllarni keyingi commitga tayyorlash (staging) uchun qaysi buyruq ishlatiladi?",
        "Какая команда добавляет файлы в следующий коммит (staging)?",
        [
          ["git add", "git add"],
          ["git pull", "git pull"],
          ["git status", "git status"],
          ["git init", "git init"],
        ],
        0,
      ),
      q(
        "Lokal commitlarni GitHubga yuborish buyrug'i qaysi?",
        "Какая команда отправляет локальные коммиты на GitHub?",
        [
          ["git pull", "git pull"],
          ["git push", "git push"],
          ["git add", "git add"],
          ["git clone", "git clone"],
        ],
        1,
      ),
      q(
        "GitHubdagi o'zgarishlarni o'z kompyuteringizga olib kelish buyrug'i qaysi?",
        "Какая команда забирает изменения с GitHub на ваш компьютер?",
        [
          ["git push", "git push"],
          ["git commit", "git commit"],
          ["git pull", "git pull"],
          ["git init", "git init"],
        ],
        2,
      ),
      q(
        "Mavjud repositoryni GitHubdan to'liq nusxalab olish buyrug'i qaysi?",
        "Какая команда полностью копирует существующий репозиторий с GitHub?",
        [
          ["git clone", "git clone"],
          ["git add", "git add"],
          ["git status", "git status"],
          ["git log", "git log"],
        ],
        0,
      ),
      q(
        "Qaysi fayllar o'zgargani va commitga tayyorligini ko'rsatadigan buyruq qaysi?",
        "Какая команда показывает, какие файлы изменены и готовы к коммиту?",
        [
          ["git status", "git status"],
          ["git push", "git push"],
          ["git clone", "git clone"],
          ["git init", "git init"],
        ],
        0,
      ),
      q(
        "Commitlar tarixini ko'rsatadigan buyruq qaysi?",
        "Какая команда показывает историю коммитов?",
        [
          ["git add", "git add"],
          ["git log", "git log"],
          ["git pull", "git pull"],
          ["git init", "git init"],
        ],
        1,
      ),
      q(
        "Branch (tarmoq) nima uchun kerak?",
        "Зачем нужна ветка (branch)?",
        [
          [
            "Asosiy kodga tegmasdan alohida o'zgarishlar ustida ishlash uchun",
            "Чтобы работать над изменениями отдельно, не трогая основной код",
          ],
          ["Repositoryni o'chirish uchun", "Чтобы удалить репозиторий"],
          ["Internet tezligini oshirish uchun", "Чтобы ускорить интернет"],
          ["Parolni o'zgartirish uchun", "Чтобы сменить пароль"],
        ],
        0,
      ),
      q(
        "README.md fayli odatda nimani o'z ichiga oladi?",
        "Что обычно содержит файл README.md?",
        [
          [
            "Loyiha tavsifi va undan foydalanish yo'riqnomasi",
            "Описание проекта и инструкцию по использованию",
          ],
          ["Kompyuter paroli", "Пароль от компьютера"],
          ["Faqat rasmlar", "Только изображения"],
          ["Viruslar ro'yxati", "Список вирусов"],
        ],
        0,
      ),
      q(
        "Git bilan ishlashning to'g'ri tartibi qaysi?",
        "Какой порядок работы с Git правильный?",
        [
          [
            "git add → git commit → git push",
            "git add → git commit → git push",
          ],
          [
            "git push → git add → git commit",
            "git push → git add → git commit",
          ],
          [
            "git commit → git push → git add",
            "git commit → git push → git add",
          ],
          ["git log → git init → git add", "git log → git init → git add"],
        ],
        0,
      ),
      q(
        "Versiyalarni boshqarish tizimining afzalliklarini belgilang.",
        "Отметьте преимущества системы контроля версий.",
        [
          [
            "Oldingi versiyaga qaytish mumkin",
            "Можно вернуться к предыдущей версии",
          ],
          [
            "Kim, qachon, nimani o'zgartirgani ko'rinadi",
            "Видно, кто, когда и что изменил",
          ],
          [
            "Jamoa bilan bir loyihada ishlash qulay",
            "Удобно работать над одним проектом командой",
          ],
          [
            "Kompyuter viruslardan himoyalanadi",
            "Компьютер защищается от вирусов",
          ],
        ],
        [0, 1, 2],
      ),
    ],
  },
  {
    key: "g8-algorithms",
    grade: 8,
    title: {
      uz: "8-sinf. Algoritmlar va Flowgorithm",
      ru: "8 класс. Алгоритмы и Flowgorithm",
    },
    description: {
      uz: "Blok-sxema, o'zgaruvchilar, chiziqli, tarmoqlanuvchi va takrorlanuvchi algoritmlar",
      ru: "Блок-схемы, переменные, линейные, разветвляющиеся и циклические алгоритмы",
    },
    durationMin: 25,
    questions: [
      q(
        "Algoritm nima?",
        "Что такое алгоритм?",
        [
          [
            "Maqsadga erishish uchun bajariladigan amallarning aniq va tartibli ketma-ketligi",
            "Точная и упорядоченная последовательность действий для достижения цели",
          ],
          ["Kompyuterning bir qismi", "Часть компьютера"],
          ["Dasturning nomi", "Название программы"],
          ["Tasodifiy harakatlar", "Случайные действия"],
        ],
        0,
      ),
      q(
        "Algoritmning asosiy xossalarini belgilang.",
        "Отметьте основные свойства алгоритма.",
        [
          ["Aniqlik", "Точность (определённость)"],
          ["Ketma-ketlik (diskretlik)", "Последовательность (дискретность)"],
          ["Natijaviylik", "Результативность"],
          ["Tasodifiylik", "Случайность"],
        ],
        [0, 1, 2],
      ),
      q(
        "Flowgorithm nima?",
        "Что такое Flowgorithm?",
        [
          [
            "Algoritmlarni blok-sxema ko'rinishida tuzish va ishga tushirish dasturi",
            "Программа для построения и запуска алгоритмов в виде блок-схем",
          ],
          ["Antivirus", "Антивирус"],
          ["Brauzer", "Браузер"],
          ["Operatsion tizim", "Операционная система"],
        ],
        0,
      ),
      q(
        "Blok-sxemada shart (Decision) qaysi shakl bilan tasvirlanadi?",
        "Какой фигурой обозначается условие (Decision) на блок-схеме?",
        [
          ["To'g'ri to'rtburchak", "Прямоугольник"],
          ["Romb", "Ромб"],
          ["Oval", "Овал"],
          ["Doira", "Круг"],
        ],
        1,
      ),
      q(
        "Blok-sxemada ma'lumot kiritish va chiqarish (Input/Output) qaysi shakl bilan tasvirlanadi?",
        "Какой фигурой на блок-схеме обозначается ввод и вывод (Input/Output)?",
        [
          ["Parallelogramm", "Параллелограмм"],
          ["Romb", "Ромб"],
          ["Uchburchak", "Треугольник"],
          ["Yulduzcha", "Звёздочка"],
        ],
        0,
      ),
      q(
        "Algoritmning boshlanishi va tugashi (Start/End) qaysi shaklda ko'rsatiladi?",
        "Какой фигурой показываются начало и конец алгоритма (Start/End)?",
        [
          ["Romb", "Ромб"],
          ["Parallelogramm", "Параллелограмм"],
          ["Oval (yumaloq burchakli)", "Овал (скруглённая фигура)"],
          ["Uchburchak", "Треугольник"],
        ],
        2,
      ),
      q(
        "O'zgaruvchi nima?",
        "Что такое переменная?",
        [
          [
            "Dasturda qiymat saqlanadigan nomlangan joy",
            "Именованное место в программе, где хранится значение",
          ],
          ["Har doim o'zgarmas son", "Всегда постоянное число"],
          ["Blok-sxemaning shakli", "Фигура блок-схемы"],
          ["Dasturning nomi", "Название программы"],
        ],
        0,
      ),
      q(
        "Flowgorithmda 3.75 kabi kasr sonlar qaysi turda saqlanadi?",
        "В каком типе Flowgorithm хранятся дробные числа, например 3.75?",
        [
          ["Integer", "Integer"],
          ["Real", "Real"],
          ["String", "String"],
          ["Boolean", "Boolean"],
        ],
        1,
      ),
      q(
        "Faqat true yoki false qiymat oladigan ma'lumot turi qaysi?",
        "Какой тип данных принимает только значения true или false?",
        [
          ["Integer", "Integer"],
          ["String", "String"],
          ["Boolean", "Boolean"],
          ["Real", "Real"],
        ],
        2,
      ),
      q(
        "x = 5 bo'lsa, x = x * 2 + 1 amalidan keyin x nechaga teng?",
        "Если x = 5, чему равно x после x = x * 2 + 1?",
        [
          ["10", "10"],
          ["11", "11"],
          ["12", "12"],
          ["7", "7"],
        ],
        1,
      ),
      q(
        "Buyruqlar ketma-ket, hech qanday shartsiz bajariladigan algoritm qanday ataladi?",
        "Как называется алгоритм, в котором команды выполняются по порядку без условий?",
        [
          ["Chiziqli", "Линейный"],
          ["Tarmoqlanuvchi", "Разветвляющийся"],
          ["Takrorlanuvchi", "Циклический"],
          ["Tasodifiy", "Случайный"],
        ],
        0,
      ),
      q(
        "Shartga qarab turli yo'ldan boradigan algoritm qanday ataladi?",
        "Как называется алгоритм, который идёт разными путями в зависимости от условия?",
        [
          ["Chiziqli", "Линейный"],
          ["Tarmoqlanuvchi", "Разветвляющийся"],
          ["Takrorlanuvchi", "Циклический"],
          ["Yopiq", "Закрытый"],
        ],
        1,
      ),
      q(
        "n sonining juft ekanini tekshirish uchun qaysi shart to'g'ri?",
        "Какое условие верно проверяет, что число n чётное?",
        [
          ["n % 2 == 0", "n % 2 == 0"],
          ["n / 2 == 1", "n / 2 == 1"],
          ["n % 2 == 1", "n % 2 == 1"],
          ["n * 2 == 0", "n * 2 == 0"],
        ],
        0,
      ),
      q(
        "a = 7, b = 3 bo'lsa, (a > 5 AND b > 5) shartining qiymati qanday?",
        "Если a = 7, b = 3, каково значение условия (a > 5 AND b > 5)?",
        [
          ["true", "true"],
          ["false", "false"],
          ["7", "7"],
          ["Xato beradi", "Будет ошибка"],
        ],
        1,
      ),
      q(
        "a = 7, b = 3 bo'lsa, (a > 5 OR b > 5) shartining qiymati qanday?",
        "Если a = 7, b = 3, каково значение условия (a > 5 OR b > 5)?",
        [
          ["true", "true"],
          ["false", "false"],
          ["3", "3"],
          ["Xato beradi", "Будет ошибка"],
        ],
        0,
      ),
      q(
        '"Teng emas" taqqoslash operatori qaysi?',
        "Какой оператор сравнения означает «не равно»?",
        [
          ["==", "=="],
          [">=", ">="],
          ["!=", "!="],
          ["<=", "<="],
        ],
        2,
      ),
      q(
        "sum = 0; i = 1 dan 5 gacha: sum = sum + i. Sikldan keyin sum nechaga teng?",
        "sum = 0; для i от 1 до 5: sum = sum + i. Чему равно sum после цикла?",
        [
          ["5", "5"],
          ["10", "10"],
          ["15", "15"],
          ["25", "25"],
        ],
        2,
      ),
      q(
        "While sikli qachongacha takrorlanadi?",
        "До каких пор повторяется цикл While?",
        [
          ["Shart rost (true) bo'lib turguncha", "Пока условие истинно (true)"],
          ["Doim aniq 10 marta", "Всегда ровно 10 раз"],
          ["Faqat bir marta", "Только один раз"],
          ["Kompyuter o'chguncha", "Пока не выключится компьютер"],
        ],
        0,
      ),
      q(
        "Kalkulyator loyihasida bo'lish amalidan oldin nimani tekshirish kerak?",
        "Что нужно проверить в проекте «Калькулятор» перед делением?",
        [
          ["Bo'luvchi 0 ga teng emasligini", "Что делитель не равен 0"],
          ["Bo'linuvchi musbatligini", "Что делимое положительное"],
          ["Natija juftligini", "Что результат чётный"],
          ["Hech narsani", "Ничего"],
        ],
        0,
      ),
      q(
        "Mini bankomat loyihasida pul yechishdan oldin qanday shart tekshiriladi?",
        "Какое условие проверяется в проекте «Мини-банкомат» перед снятием денег?",
        [
          [
            "So'ralgan summa balansdan oshmasligi (summa <= balans)",
            "Что запрошенная сумма не больше баланса (сумма <= баланс)",
          ],
          ["Balans 0 ga tengligi", "Что баланс равен 0"],
          ["Summa juft son ekanligi", "Что сумма — чётное число"],
          ["Hech qanday shart kerak emas", "Никакое условие не нужно"],
        ],
        0,
      ),
    ],
  },
  {
    key: "g8-final",
    grade: 8,
    title: {
      uz: "8-sinf. Computer Science Foundation — yakuniy nazorat",
      ru: "8 класс. Computer Science Foundation — итоговый контроль",
    },
    description: {
      uz: "Chorak yakuniy nazorati: 25 ta yopiq test, har biri 3 ball (jami 75 ball)",
      ru: "Итоговый контроль четверти: 25 закрытых вопросов по 3 балла (всего 75 баллов)",
    },
    durationMin: 40,
    questions: [
      q(
        "Ma'lumotlarni doimiy saqlaydigan qurilma qaysi?",
        "Какое устройство хранит данные постоянно?",
        [
          ["RAM", "ОЗУ (RAM)"],
          ["SSD", "SSD"],
          ["Protsessor", "Процессор"],
          ["Monitor", "Монитор"],
        ],
        1,
        3,
      ),
      q(
        "Printer qanday qurilma?",
        "К какому типу устройств относится принтер?",
        [
          ["Kiritish", "Ввода"],
          ["Chiqarish", "Вывода"],
          ["Saqlash", "Хранения"],
          ["Hisoblash", "Вычисления"],
        ],
        1,
        3,
      ),
      q(
        "1 MB necha KB ga teng?",
        "Сколько КБ в 1 МБ?",
        [
          ["100", "100"],
          ["512", "512"],
          ["1024", "1024"],
          ["8", "8"],
        ],
        2,
        3,
      ),
      q(
        "Qaysi biri operatsion tizim emas?",
        "Что из перечисленного НЕ является операционной системой?",
        [
          ["macOS", "macOS"],
          ["iOS", "iOS"],
          ["Linux", "Linux"],
          ["Microsoft Word", "Microsoft Word"],
        ],
        3,
        3,
      ),
      q(
        "Nusxa olingan narsani qo'yish uchun qaysi tugmalar ishlatiladi?",
        "Какое сочетание клавиш вставляет скопированное?",
        [
          ["Ctrl+V", "Ctrl+V"],
          ["Ctrl+C", "Ctrl+C"],
          ["Ctrl+Z", "Ctrl+Z"],
          ["Ctrl+F", "Ctrl+F"],
        ],
        0,
        3,
      ),
      q(
        ".pdf kengaytmali fayl odatda nima?",
        "Что обычно представляет собой файл с расширением .pdf?",
        [
          ["Hujjat", "Документ"],
          ["Musiqa", "Музыка"],
          ["Dastur o'rnatuvchisi", "Установщик программы"],
          ["Video", "Видео"],
        ],
        0,
        3,
      ),
      q(
        "Domen nomini IP-manzilga aylantiradigan tizim qaysi?",
        "Какая система преобразует доменное имя в IP-адрес?",
        [
          ["HTTP", "HTTP"],
          ["DNS", "DNS"],
          ["USB", "USB"],
          ["BIOS", "BIOS"],
        ],
        1,
        3,
      ),
      q(
        "Xavfsiz (shifrlangan) veb-ulanish protokoli qaysi?",
        "Какой протокол обеспечивает защищённое (шифрованное) веб-соединение?",
        [
          ["HTTP", "HTTP"],
          ["FTP", "FTP"],
          ["HTTPS", "HTTPS"],
          ["DNS", "DNS"],
        ],
        2,
        3,
      ),
      q(
        "Qaysi biri brauzer?",
        "Что из перечисленного — браузер?",
        [
          ["Safari", "Safari"],
          ["Excel", "Excel"],
          ["Windows", "Windows"],
          ["Telegram", "Telegram"],
        ],
        0,
        3,
      ),
      q(
        "Fayllarni shifrlab, pul talab qiladigan zararli dastur qaysi?",
        "Какая вредоносная программа шифрует файлы и требует выкуп?",
        [
          ["Spyware", "Spyware"],
          ["Ransomware", "Ransomware"],
          ["Antivirus", "Антивирус"],
          ["Firewall", "Firewall"],
        ],
        1,
        3,
      ),
      q(
        "Akkauntni himoyalash uchun paroldan tashqari SMS-kod so'rash qanday ataladi?",
        "Как называется запрос SMS-кода в дополнение к паролю для защиты аккаунта?",
        [
          ["Phishing", "Фишинг"],
          [
            "Ikki bosqichli autentifikatsiya (2FA)",
            "Двухфакторная аутентификация (2FA)",
          ],
          ["Backup", "Резервное копирование"],
          ["Hosting", "Хостинг"],
        ],
        1,
        3,
      ),
      q(
        "Soxta sayt orqali login va parolni o'g'irlash qanday ataladi?",
        "Как называется кража логина и пароля через поддельный сайт?",
        [
          ["Phishing", "Фишинг"],
          ["Streaming", "Стриминг"],
          ["Hosting", "Хостинг"],
          ["Commit", "Коммит"],
        ],
        0,
        3,
      ),
      q(
        "Qaysi xizmat bulutli saqlash xizmati?",
        "Какой сервис является облачным хранилищем?",
        [
          ["Google Drive", "Google Drive"],
          ["Paint", "Paint"],
          ["Calculator", "Калькулятор"],
          ["BIOS", "BIOS"],
        ],
        0,
        3,
      ),
      q(
        "Klaviaturaga qaramasdan 10 barmoq bilan yozish usuli qanday ataladi?",
        "Как называется печать десятью пальцами, не глядя на клавиатуру?",
        [
          ["Touch typing", "Слепая печать (touch typing)"],
          ["Copy-paste", "Copy-paste"],
          ["Drag and drop", "Drag and drop"],
          ["Scrolling", "Прокрутка"],
        ],
        0,
        3,
      ),
      q(
        "Mobil ilovalar yaratadigan IT yo'nalishi qaysi?",
        "Какое IT-направление занимается созданием мобильных приложений?",
        [
          ["Mobile development", "Mobile-разработка"],
          ["Data Science", "Data Science"],
          ["DevOps", "DevOps"],
          ["Cybersecurity", "Cybersecurity"],
        ],
        0,
        3,
      ),
      q(
        "O'zgarishlarni izoh bilan saqlash uchun qaysi Git buyrug'i ishlatiladi?",
        "Какая команда Git сохраняет изменения с описанием?",
        [
          ["git commit", "git commit"],
          ["git clone", "git clone"],
          ["git status", "git status"],
          ["git pull", "git pull"],
        ],
        0,
        3,
      ),
      q(
        "Lokal o'zgarishlarni GitHubga yuborish buyrug'i qaysi?",
        "Какая команда отправляет локальные изменения на GitHub?",
        [
          ["git log", "git log"],
          ["git push", "git push"],
          ["git init", "git init"],
          ["git add", "git add"],
        ],
        1,
        3,
      ),
      q(
        "Blok-sxemada romb shakli nimani bildiradi?",
        "Что обозначает ромб на блок-схеме?",
        [
          ["Boshlanish", "Начало"],
          ["Shart (tekshirish)", "Условие (проверку)"],
          ["Ma'lumot chiqarish", "Вывод данных"],
          ["Tugash", "Конец"],
        ],
        1,
        3,
      ),
      q(
        '"Ali" kabi matnli qiymat qaysi ma\'lumot turida saqlanadi?',
        "В каком типе данных хранится текстовое значение, например «Ali»?",
        [
          ["Integer", "Integer"],
          ["Real", "Real"],
          ["String", "String"],
          ["Boolean", "Boolean"],
        ],
        2,
        3,
      ),
      q(
        "a = 4, b = 6 bo'lsa, c = (a + b) / 2 amalidan keyin c nechaga teng?",
        "Если a = 4, b = 6, чему равно c после c = (a + b) / 2?",
        [
          ["4", "4"],
          ["5", "5"],
          ["10", "10"],
          ["7", "7"],
        ],
        1,
        3,
      ),
      q(
        "n = 15 bo'lsa, n % 4 ning qiymati qanday?",
        "Если n = 15, чему равно n % 4?",
        [
          ["3", "3"],
          ["4", "4"],
          ["1", "1"],
          ["0", "0"],
        ],
        0,
        3,
      ),
      q(
        "x = 10 bo'lsa, \"if x > 5 then chiqar 'Katta' else chiqar 'Kichik'\" nimani chiqaradi?",
        "Если x = 10, что выведет «if x > 5 then вывести 'Большое' else вывести 'Маленькое'»?",
        [
          ["Katta", "Большое"],
          ["Kichik", "Маленькое"],
          ["10", "10"],
          ["Hech narsa", "Ничего"],
        ],
        0,
        3,
      ),
      q(
        "i = 1 dan 4 gacha sikl tanasi necha marta bajariladi?",
        "Сколько раз выполнится тело цикла для i от 1 до 4?",
        [
          ["3", "3"],
          ["4", "4"],
          ["5", "5"],
          ["1", "1"],
        ],
        1,
        3,
      ),
      q(
        "p = 1; i = 1 dan 4 gacha: p = p * i. Sikldan keyin p nechaga teng?",
        "p = 1; для i от 1 до 4: p = p * i. Чему равно p после цикла?",
        [
          ["10", "10"],
          ["16", "16"],
          ["24", "24"],
          ["4", "4"],
        ],
        2,
        3,
      ),
      q(
        "Login va parol tekshirish tizimida qaysi shart to'g'ri?",
        "Какое условие правильное в системе проверки логина и пароля?",
        [
          [
            "login == to'g'ri_login AND parol == to'g'ri_parol",
            "логин == верный_логин AND пароль == верный_пароль",
          ],
          [
            "login == to'g'ri_login OR parol == to'g'ri_parol",
            "логин == верный_логин OR пароль == верный_пароль",
          ],
          ["NOT login", "NOT логин"],
          ["parol > 0", "пароль > 0"],
        ],
        0,
        3,
      ),
    ],
  },
];
