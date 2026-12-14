// 8-sinf, Computer Science Foundation: I bob (kompyuter savodxonligi va arxitekturasi)
import { q, type ContentTest } from "./types";

export const grade8A: ContentTest[] = [
  {
    key: "g8-hardware",
    grade: 8,
    title: {
      uz: "8-sinf. Kompyuter arxitekturasi va qurilmalari",
      ru: "8 класс. Архитектура компьютера и устройства",
    },
    description: {
      uz: "Protsessor, xotira, kiritish-chiqarish va qo'shimcha qurilmalar",
      ru: "Процессор, память, устройства ввода-вывода и периферия",
    },
    durationMin: 15,
    questions: [
      q(
        'Kompyuterning "miyasi" deb qaysi qurilma ataladi?',
        "Какое устройство называют «мозгом» компьютера?",
        [
          ["Monitor", "Монитор"],
          ["Protsessor (CPU)", "Процессор (CPU)"],
          ["Klaviatura", "Клавиатура"],
          ["Quvvat bloki", "Блок питания"],
        ],
        1,
      ),
      q(
        "RAM (tezkor xotira) haqida qaysi gap to'g'ri?",
        "Какое утверждение об ОЗУ (RAM) верно?",
        [
          [
            "Kompyuter o'chirilganda undagi ma'lumotlar o'chib ketadi",
            "При выключении компьютера данные в ней стираются",
          ],
          ["Ma'lumotlarni yillar davomida saqlaydi", "Хранит данные годами"],
          ["U faqat chiqarish qurilmasi", "Это только устройство вывода"],
          ["U monitor ichida joylashgan", "Она находится внутри монитора"],
        ],
        0,
      ),
      q(
        "Qaysi qurilmalar kiritish qurilmalari hisoblanadi?",
        "Какие устройства являются устройствами ввода?",
        [
          ["Klaviatura", "Клавиатура"],
          ["Sichqoncha", "Мышь"],
          ["Printer", "Принтер"],
          ["Skaner", "Сканер"],
          ["Kolonka", "Колонки"],
        ],
        [0, 1, 3],
      ),
      q(
        "Qaysi qurilma chiqarish qurilmasi?",
        "Какое устройство является устройством вывода?",
        [
          ["Mikrofon", "Микрофон"],
          ["Veb-kamera", "Веб-камера"],
          ["Monitor", "Монитор"],
          ["Skaner", "Сканер"],
        ],
        2,
      ),
      q(
        "Kompyuterning barcha qismlari ulanadigan asosiy plata qanday ataladi?",
        "Как называется основная плата, к которой подключаются все части компьютера?",
        [
          ["Ona plata (motherboard)", "Материнская плата (motherboard)"],
          ["Videokarta", "Видеокарта"],
          ["Tarmoq kartasi", "Сетевая карта"],
          ["Ovoz kartasi", "Звуковая карта"],
        ],
        0,
      ),
      q(
        "SSD ning HDD dan asosiy afzalligi nima?",
        "В чём главное преимущество SSD перед HDD?",
        [
          ["Har doim arzonroq", "Всегда дешевле"],
          [
            "Ancha tez ishlaydi va harakatlanuvchi qismlari yo'q",
            "Работает намного быстрее и не имеет движущихся частей",
          ],
          [
            "Ma'lumotni faqat tok bo'lganda saqlaydi",
            "Хранит данные только при наличии питания",
          ],
          ["U chiqarish qurilmasi", "Это устройство вывода"],
        ],
        1,
      ),
      q(
        "Kompyuter yoqilganda qurilmalarni tekshiradigan POST dasturini nima ishga tushiradi?",
        "Что запускает программу POST, проверяющую устройства при включении компьютера?",
        [
          ["Brauzer", "Браузер"],
          ["Antivirus", "Антивирус"],
          ["BIOS", "BIOS"],
          ["Microsoft Word", "Microsoft Word"],
        ],
        2,
      ),
      q(
        "Protsessorning takt chastotasi qaysi birlikda o'lchanadi?",
        "В каких единицах измеряется тактовая частота процессора?",
        [
          ["Gigabayt (GB)", "Гигабайт (ГБ)"],
          ["Gigagers (GHz)", "Гигагерц (ГГц)"],
          ["Dyuym", "Дюйм"],
          ["Vatt", "Ватт"],
        ],
        1,
      ),
      q(
        "Monitor diagonali qaysi birlikda o'lchanadi?",
        "В каких единицах измеряется диагональ монитора?",
        [
          ["Santimetr", "Сантиметр"],
          ["Piksel", "Пиксель"],
          ["Dyuym", "Дюйм"],
          ["Megabayt", "Мегабайт"],
        ],
        2,
      ),
      q(
        "Flesh-xotira (fleshka) haqida qaysi gap to'g'ri?",
        "Какое утверждение о флеш-памяти (флешке) верно?",
        [
          [
            "Tok o'chganda ham ma'lumotni saqlaydi",
            "Сохраняет данные и без питания",
          ],
          [
            "Tok o'chganda ma'lumot yo'qoladi",
            "При отключении питания данные теряются",
          ],
          [
            "Faqat o'qish mumkin, yozib bo'lmaydi",
            "Можно только читать, записывать нельзя",
          ],
          ["U protsessorning bir qismi", "Это часть процессора"],
        ],
        0,
      ),
      q(
        "Tasvirni ekranga chiqarishga javob beradigan qurilma qaysi?",
        "Какое устройство отвечает за вывод изображения на экран?",
        [
          ["Videokarta", "Видеокарта"],
          ["Ovoz kartasi", "Звуковая карта"],
          ["Quvvat bloki", "Блок питания"],
          ["Sovutgich (kuler)", "Кулер"],
        ],
        0,
      ),
      q(
        "11–13 dyuym diagonalli, standartdan kichikroq noutbuklar qanday ataladi?",
        "Как называются ноутбуки с диагональю 11–13 дюймов, меньше стандартных?",
        [
          ["Netbuk", "Нетбук"],
          ["Subnoutbuk", "Субноутбук"],
          ["Monoblok", "Моноблок"],
          ["Server", "Сервер"],
        ],
        1,
      ),
      q(
        "Tizim blokining ichki qismlarini belgilang.",
        "Отметьте внутренние компоненты системного блока.",
        [
          ["Protsessor", "Процессор"],
          ["Ona plata", "Материнская плата"],
          ["Monitor", "Монитор"],
          ["RAM", "ОЗУ (RAM)"],
          ["Sichqoncha", "Мышь"],
        ],
        [0, 1, 3],
      ),
      q(
        "Qog'ozdagi rasm yoki hujjatni kompyuterga raqamli ko'rinishda kiritadigan qurilma qaysi?",
        "Какое устройство переводит бумажный документ или фото в цифровой вид?",
        [
          ["Printer", "Принтер"],
          ["Proyektor", "Проектор"],
          ["Skaner", "Сканер"],
          ["Kolonka", "Колонки"],
        ],
        2,
      ),
      q(
        "Qaysi qurilma ham kiritish, ham chiqarish vazifasini bajaradi?",
        "Какое устройство выполняет и ввод, и вывод?",
        [
          ["Sensorli ekran", "Сенсорный экран"],
          ["Klaviatura", "Клавиатура"],
          ["Printer", "Принтер"],
          ["Mikrofon", "Микрофон"],
        ],
        0,
      ),
    ],
  },
  {
    key: "g8-os-files",
    grade: 8,
    title: {
      uz: "8-sinf. Operatsion tizim, fayllar va axborot birliklari",
      ru: "8 класс. Операционная система, файлы и единицы информации",
    },
    description: {
      uz: "Windows, fayl turlari, bit/bayt va tezkor tugmalar",
      ru: "Windows, типы файлов, бит/байт и горячие клавиши",
    },
    durationMin: 15,
    questions: [
      q(
        "Operatsion tizim nima?",
        "Что такое операционная система?",
        [
          [
            "Kompyuter qurilmalari va boshqa dasturlarni boshqaradigan asosiy dastur",
            "Основная программа, управляющая устройствами компьютера и другими программами",
          ],
          ["Matn muharriri", "Текстовый редактор"],
          ["Kompyuterning qattiq diski", "Жёсткий диск компьютера"],
          ["Internet brauzeri", "Интернет-браузер"],
        ],
        0,
      ),
      q(
        "Qaysilar operatsion tizimlar?",
        "Что из перечисленного является операционными системами?",
        [
          ["Windows", "Windows"],
          ["Linux", "Linux"],
          ["Google Chrome", "Google Chrome"],
          ["Android", "Android"],
          ["Microsoft Excel", "Microsoft Excel"],
        ],
        [0, 1, 3],
      ),
      q(
        "1 bayt necha bitga teng?",
        "Сколько бит в 1 байте?",
        [
          ["2", "2"],
          ["8", "8"],
          ["10", "10"],
          ["1024", "1024"],
        ],
        1,
      ),
      q(
        "1 KB (kilobayt) necha baytga teng?",
        "Сколько байт в 1 КБ (килобайте)?",
        [
          ["100", "100"],
          ["1000", "1000"],
          ["1024", "1024"],
          ["8", "8"],
        ],
        2,
      ),
      q(
        "Axborot o'lchov birliklarini kichigidan kattasiga to'g'ri tartibda ko'rsating.",
        "Укажите единицы информации в правильном порядке от меньшей к большей.",
        [
          ["KB, MB, GB, TB", "КБ, МБ, ГБ, ТБ"],
          ["MB, KB, TB, GB", "МБ, КБ, ТБ, ГБ"],
          ["GB, MB, KB, TB", "ГБ, МБ, КБ, ТБ"],
          ["TB, GB, MB, KB", "ТБ, ГБ, МБ, КБ"],
        ],
        0,
      ),
      q(
        "Ctrl+C tugmalari nima qiladi?",
        "Что делает сочетание клавиш Ctrl+C?",
        [
          ["Qo'yadi", "Вставляет"],
          ["Nusxa oladi", "Копирует"],
          ["Qirqib oladi", "Вырезает"],
          ["Oxirgi amalni bekor qiladi", "Отменяет последнее действие"],
        ],
        1,
      ),
      q(
        "Oxirgi amalni bekor qilish uchun qaysi tugmalar ishlatiladi?",
        "Какое сочетание клавиш отменяет последнее действие?",
        [
          ["Ctrl+V", "Ctrl+V"],
          ["Ctrl+X", "Ctrl+X"],
          ["Ctrl+Z", "Ctrl+Z"],
          ["Ctrl+A", "Ctrl+A"],
        ],
        2,
      ),
      q(
        "Windowsda fayl yoki papka nomini o'zgartirish uchun qaysi tugma bosiladi?",
        "Какую клавишу нажать в Windows, чтобы переименовать файл или папку?",
        [
          ["F1", "F1"],
          ["F2", "F2"],
          ["F5", "F5"],
          ["Esc", "Esc"],
        ],
        1,
      ),
      q(
        "Ctrl+X dan keyin Ctrl+V bosilsa, fayl bilan nima sodir bo'ladi?",
        "Что произойдёт с файлом, если нажать Ctrl+X, а затем Ctrl+V?",
        [
          ["U nusxalanadi", "Он скопируется"],
          ["U yangi joyga ko'chiriladi", "Он переместится в новое место"],
          ["U butunlay o'chadi", "Он удалится навсегда"],
          ["Nomi o'zgaradi", "Изменится его имя"],
        ],
        1,
      ),
      q(
        '"referat.docx" faylida ".docx" qismi nima deb ataladi?',
        "Как называется часть «.docx» в имени файла «referat.docx»?",
        [
          ["Papka", "Папка"],
          ["Fayl kengaytmasi", "Расширение файла"],
          ["Fayl hajmi", "Размер файла"],
          ["Disk nomi", "Имя диска"],
        ],
        1,
      ),
      q(
        "Qaysi kengaytmalar rasm fayllariga tegishli?",
        "Какие расширения относятся к файлам изображений?",
        [
          [".jpg", ".jpg"],
          [".png", ".png"],
          [".mp3", ".mp3"],
          [".gif", ".gif"],
          [".txt", ".txt"],
        ],
        [0, 1, 3],
      ),
      q(
        ".mp4 kengaytmali fayl odatda nima?",
        "Что обычно представляет собой файл с расширением .mp4?",
        [
          ["Video", "Видео"],
          ["Matnli hujjat", "Текстовый документ"],
          ["Jadval", "Таблица"],
          ["Arxiv", "Архив"],
        ],
        0,
      ),
      q(
        "Delete tugmasi bilan o'chirilgan fayl Windowsda odatda qayerga tushadi?",
        "Куда обычно попадает файл в Windows после удаления клавишей Delete?",
        [
          ["Ish stoliga", "На рабочий стол"],
          ["Savatga (Recycle Bin)", "В корзину"],
          ["Fleshkaga", "На флешку"],
          ["Darhol butunlay o'chadi", "Сразу удаляется навсегда"],
        ],
        1,
      ),
      q(
        "Windowsda dasturlarni ochish va sozlamalarga kirish uchun asosiy menyu qanday ataladi?",
        "Как называется главное меню Windows для запуска программ и доступа к настройкам?",
        [
          ["Start menyusi", "Меню «Пуск»"],
          ["Savat", "Корзина"],
          ["Vazifalar panelidagi soat", "Часы на панели задач"],
          ["Brauzer", "Браузер"],
        ],
        0,
      ),
      q(
        "Papkadagi barcha fayllarni belgilash uchun qaysi tugmalar ishlatiladi?",
        "Какое сочетание клавиш выделяет все файлы в папке?",
        [
          ["Ctrl+S", "Ctrl+S"],
          ["Ctrl+P", "Ctrl+P"],
          ["Ctrl+A", "Ctrl+A"],
          ["Ctrl+N", "Ctrl+N"],
        ],
        2,
      ),
    ],
  },
  {
    key: "g8-internet",
    grade: 8,
    title: {
      uz: "8-sinf. Internet qanday ishlaydi: IP, DNS, HTTP/HTTPS",
      ru: "8 класс. Как работает интернет: IP, DNS, HTTP/HTTPS",
    },
    description: {
      uz: "IP-manzil, domen, hosting, DNS, brauzer va elektron pochta",
      ru: "IP-адрес, домен, хостинг, DNS, браузер и электронная почта",
    },
    durationMin: 15,
    questions: [
      q(
        "Internet nima?",
        "Что такое интернет?",
        [
          [
            "Butun dunyodagi kompyuter tarmoqlarini birlashtiruvchi global tarmoq",
            "Глобальная сеть, объединяющая компьютерные сети всего мира",
          ],
          ["Bitta katta kompyuter", "Один большой компьютер"],
          ["Faqat elektron pochta xizmati", "Только служба электронной почты"],
          ["Brauzerning nomi", "Название браузера"],
        ],
        0,
      ),
      q(
        "IP-manzil nima?",
        "Что такое IP-адрес?",
        [
          ["Saytning chiroyli nomi", "Красивое имя сайта"],
          [
            "Tarmoqdagi qurilmaning raqamli manzili",
            "Числовой адрес устройства в сети",
          ],
          ["Elektron pochta paroli", "Пароль от электронной почты"],
          ["Brauzer versiyasi", "Версия браузера"],
        ],
        1,
      ),
      q(
        "DNS ning vazifasi nima?",
        "Какова задача DNS?",
        [
          ["Viruslarni o'chirish", "Удалять вирусы"],
          ["Fayllarni siqish", "Сжимать файлы"],
          [
            "Domen nomini IP-manzilga aylantirish",
            "Преобразовывать доменное имя в IP-адрес",
          ],
          ["Saytni chiroyli qilish", "Делать сайт красивым"],
        ],
        2,
      ),
      q(
        '"google.com" — bu nima?',
        "Что такое «google.com»?",
        [
          ["Domen nomi", "Доменное имя"],
          ["IP-manzil", "IP-адрес"],
          ["Brauzer", "Браузер"],
          ["Operatsion tizim", "Операционная система"],
        ],
        0,
      ),
      q(
        "Hosting nima?",
        "Что такое хостинг?",
        [
          [
            "Sayt fayllari saqlanadigan va internetga doim ulangan server xizmati",
            "Услуга сервера, на котором хранятся файлы сайта и который всегда подключён к интернету",
          ],
          ["Saytning logotipi", "Логотип сайта"],
          ["Brauzerdagi tarix", "История в браузере"],
          ["Kompyuterdagi papka", "Папка на компьютере"],
        ],
        0,
      ),
      q(
        "HTTPS ning HTTP dan farqi nima?",
        "Чем HTTPS отличается от HTTP?",
        [
          ["HTTPS faqat rasmlar uchun", "HTTPS только для картинок"],
          [
            "HTTPS da ma'lumotlar shifrlangan holda uzatiladi",
            "В HTTPS данные передаются в зашифрованном виде",
          ],
          ["HTTPS internetsiz ishlaydi", "HTTPS работает без интернета"],
          ["Hech qanday farqi yo'q", "Никакой разницы нет"],
        ],
        1,
      ),
      q(
        "Qaysilar brauzerlar?",
        "Что из перечисленного — браузеры?",
        [
          ["Google Chrome", "Google Chrome"],
          ["Mozilla Firefox", "Mozilla Firefox"],
          ["Microsoft Edge", "Microsoft Edge"],
          ["Windows 11", "Windows 11"],
          ["Gmail", "Gmail"],
        ],
        [0, 1, 2],
      ),
      q(
        "Brauzer manzil satriga sayt nomini yozganda birinchi navbatda nima sodir bo'ladi?",
        "Что происходит в первую очередь, когда вы вводите адрес сайта в браузере?",
        [
          [
            "DNS orqali saytning IP-manzili aniqlanadi",
            "Через DNS определяется IP-адрес сайта",
          ],
          ["Kompyuter qayta yuklanadi", "Компьютер перезагружается"],
          ["Antivirus ishga tushadi", "Запускается антивирус"],
          ["Sayt kompyuterga o'rnatiladi", "Сайт устанавливается на компьютер"],
        ],
        0,
      ),
      q(
        "Elektron pochta manzilida albatta qaysi belgi bo'ladi?",
        "Какой символ обязательно есть в адресе электронной почты?",
        [
          ["#", "#"],
          ["@", "@"],
          ["&", "&"],
          ["%", "%"],
        ],
        1,
      ),
      q(
        "Elektron xatga fayl biriktirish qanday ataladi?",
        "Как называется прикрепление файла к электронному письму?",
        [
          ["Spam", "Спам"],
          ["Ilova (attachment)", "Вложение (attachment)"],
          ["Domen", "Домен"],
          ["Brauzer", "Браузер"],
        ],
        1,
      ),
      q(
        "Qaysi biri qidiruv tizimi?",
        "Что из перечисленного является поисковой системой?",
        [
          ["Google", "Google"],
          ["Microsoft Word", "Microsoft Word"],
          ["Windows Explorer", "Проводник Windows"],
          ["Paint", "Paint"],
        ],
        0,
      ),
      q(
        "URL nima?",
        "Что такое URL?",
        [
          [
            "Internetdagi sahifa yoki faylning to'liq manzili",
            "Полный адрес страницы или файла в интернете",
          ],
          ["Kompyuterning protsessori", "Процессор компьютера"],
          ["Sayt dizayni", "Дизайн сайта"],
          ["Pochta paroli", "Пароль от почты"],
        ],
        0,
      ),
      q(
        "Brauzer manzil satridagi qulf belgisi nimani bildiradi?",
        "Что означает значок замка в адресной строке браузера?",
        [
          ["Sayt yopiq", "Сайт закрыт"],
          [
            "Saytga HTTPS orqali xavfsiz ulanish o'rnatilgan",
            "Установлено защищённое HTTPS-соединение с сайтом",
          ],
          ["Sayt pullik", "Сайт платный"],
          ["Internet uzilgan", "Интернет отключён"],
        ],
        1,
      ),
      q(
        "Qaysi domen zonasi O'zbekistonga tegishli?",
        "Какая доменная зона принадлежит Узбекистану?",
        [
          [".ru", ".ru"],
          [".uz", ".uz"],
          [".us", ".us"],
          [".kz", ".kz"],
        ],
        1,
      ),
      q(
        "Sayt fayllarini foydalanuvchi brauzeriga yuboradigan kompyuter nima deb ataladi?",
        "Как называется компьютер, который отправляет файлы сайта в браузер пользователя?",
        [
          ["Klient", "Клиент"],
          ["Server", "Сервер"],
          ["Router", "Роутер"],
          ["Skaner", "Сканер"],
        ],
        1,
      ),
    ],
  },
  {
    key: "g8-security",
    grade: 8,
    title: {
      uz: "8-sinf. Kompyuter xavfsizligi va kiberxavfsizlik",
      ru: "8 класс. Компьютерная безопасность и кибербезопасность",
    },
    description: {
      uz: "Zararli dasturlar, antivirus, parol, 2FA va phishing",
      ru: "Вредоносные программы, антивирус, пароль, 2FA и фишинг",
    },
    durationMin: 15,
    questions: [
      q(
        "Qaysilar zararli dasturlar turlari?",
        "Что из перечисленного — виды вредоносных программ?",
        [
          ["Virus", "Вирус"],
          ["Troyan", "Троян"],
          ["Brauzer", "Браузер"],
          ["Ransomware (to'lov talab qiluvchi)", "Ransomware (вымогатель)"],
          ["Antivirus", "Антивирус"],
        ],
        [0, 1, 3],
      ),
      q(
        "Ransomware qanday zarar keltiradi?",
        "Какой вред наносит ransomware?",
        [
          [
            "Fayllarni shifrlab, ochish uchun pul talab qiladi",
            "Шифрует файлы и требует деньги за их расшифровку",
          ],
          ["Kompyuterni tezlashtiradi", "Ускоряет компьютер"],
          ["Faqat reklama ko'rsatadi", "Только показывает рекламу"],
          ["Ekranni tozalaydi", "Очищает экран"],
        ],
        0,
      ),
      q(
        "Spyware (josus dastur) nima qiladi?",
        "Что делает spyware (шпионская программа)?",
        [
          ["Fayllarni zaxiralaydi", "Создаёт резервные копии файлов"],
          [
            "Foydalanuvchi haqidagi ma'lumotlarni yashirincha yig'adi",
            "Тайно собирает сведения о пользователе",
          ],
          ["Viruslarni o'chiradi", "Удаляет вирусы"],
          ["Internetni tezlashtiradi", "Ускоряет интернет"],
        ],
        1,
      ),
      q(
        "Qaysi parol eng kuchli?",
        "Какой пароль самый надёжный?",
        [
          ["123456", "123456"],
          ["parol", "parol"],
          ["Ali2010", "Ali2010"],
          ["T7#mQz!4vR9p", "T7#mQz!4vR9p"],
        ],
        3,
      ),
      q(
        "2FA (ikki bosqichli autentifikatsiya) nima?",
        "Что такое 2FA (двухфакторная аутентификация)?",
        [
          [
            "Paroldan tashqari ikkinchi tasdiq (masalan, SMS-kod) talab qilish",
            "Требование второго подтверждения кроме пароля (например, SMS-кода)",
          ],
          ["Ikkita akkaunt ochish", "Создание двух аккаунтов"],
          ["Parolni ikki marta yozish", "Ввод пароля дважды"],
          ["Ikkita antivirus o'rnatish", "Установка двух антивирусов"],
        ],
        0,
      ),
      q(
        "Phishing nima?",
        "Что такое фишинг?",
        [
          ["Baliq ovlash o'yini", "Игра про рыбалку"],
          [
            "Soxta xat yoki sayt orqali parol va ma'lumotlarni o'g'irlash",
            "Кража паролей и данных через поддельные письма или сайты",
          ],
          ["Kompyuterni tozalash dasturi", "Программа очистки компьютера"],
          ["Fayllarni siqish usuli", "Способ сжатия файлов"],
        ],
        1,
      ),
      q(
        "Sizga \"Bank kartangiz bloklandi, kodni yuboring\" degan SMS keldi. To'g'ri harakat qaysi?",
        "Вам пришло SMS: «Ваша карта заблокирована, пришлите код». Как правильно поступить?",
        [
          ["Kodni darhol yuborish", "Сразу отправить код"],
          [
            "Havolani ochib, ma'lumot kiritish",
            "Открыть ссылку и ввести данные",
          ],
          [
            "Kodni hech kimga bermaslik va bankning rasmiy raqamiga qo'ng'iroq qilish",
            "Никому не сообщать код и позвонить по официальному номеру банка",
          ],
          ["Xabarni do'stlarga yuborish", "Переслать сообщение друзьям"],
        ],
        2,
      ),
      q(
        "Antivirus dasturining vazifasi nima?",
        "Какова задача антивирусной программы?",
        [
          [
            "Zararli dasturlarni aniqlash va yo'q qilish",
            "Обнаруживать и удалять вредоносные программы",
          ],
          ["Matn yozish", "Набирать текст"],
          ["Rasm chizish", "Рисовать"],
          ["Internetni ulash", "Подключать интернет"],
        ],
        0,
      ),
      q(
        "Ijtimoiy muhandislik (social engineering) nima?",
        "Что такое социальная инженерия?",
        [
          ["Ijtimoiy tarmoq yaratish", "Создание социальной сети"],
          [
            "Odamlarni aldab, ulardan maxfiy ma'lumot olish usuli",
            "Способ обманом получить у людей конфиденциальные данные",
          ],
          ["Kompyuter yig'ish", "Сборка компьютера"],
          ["Dasturlash tili", "Язык программирования"],
        ],
        1,
      ),
      q(
        "Notanish fleshkani kompyuterga ulashdan oldin nima qilish kerak?",
        "Что нужно сделать, прежде чем подключать чужую флешку к компьютеру?",
        [
          ["Uni antivirus bilan tekshirish", "Проверить её антивирусом"],
          ["Undagi barcha fayllarni ochish", "Открыть все файлы на ней"],
          ["Antivirusni o'chirish", "Отключить антивирус"],
          ["Hech narsa, xavfi yo'q", "Ничего, это безопасно"],
        ],
        0,
      ),
      q(
        "Xavfsiz parol bo'yicha to'g'ri maslahatlarni belgilang.",
        "Отметьте правильные советы по безопасным паролям.",
        [
          [
            "Har bir sayt uchun alohida parol ishlatish",
            "Использовать отдельный пароль для каждого сайта",
          ],
          [
            "Harf, raqam va belgilarni aralashtirish",
            "Смешивать буквы, цифры и символы",
          ],
          ["Tug'ilgan sanani parol qilish", "Делать паролем дату рождения"],
          ["Parolni do'stlarga aytmaslik", "Не сообщать пароль друзьям"],
        ],
        [0, 1, 3],
      ),
      q(
        "Raqamli iz (digital footprint) nima?",
        "Что такое цифровой след?",
        [
          [
            "Internetda qoldirgan barcha ma'lumotlaringiz: postlar, izohlar, qidiruvlar",
            "Все данные, которые вы оставили в интернете: посты, комментарии, запросы",
          ],
          ["Kompyuter ekranidagi barmoq izi", "Отпечаток пальца на экране"],
          ["Sichqonchaning harakati", "Движение мыши"],
          ["Fleshka nomi", "Имя флешки"],
        ],
        0,
      ),
      q(
        "Ochiq (parolsiz) Wi-Fi tarmog'ida nima qilmaslik kerak?",
        "Чего не стоит делать в открытой (без пароля) сети Wi-Fi?",
        [
          ["Ob-havoni ko'rish", "Смотреть погоду"],
          [
            "Bank ilovasiga kirib, to'lov qilish",
            "Заходить в банковское приложение и совершать платежи",
          ],
          ["Yangiliklarni o'qish", "Читать новости"],
          ["Musiqa tinglash", "Слушать музыку"],
        ],
        1,
      ),
      q(
        "Dasturlar va operatsion tizimni muntazam yangilash nima uchun kerak?",
        "Зачем регулярно обновлять программы и операционную систему?",
        [
          ["Ekran rangini o'zgartirish uchun", "Чтобы изменить цвет экрана"],
          [
            "Xavfsizlik teshiklarini yopish uchun",
            "Чтобы закрывать уязвимости безопасности",
          ],
          ["Internetni o'chirish uchun", "Чтобы отключить интернет"],
          ["Hech qanday foydasi yo'q", "Пользы никакой"],
        ],
        1,
      ),
      q(
        "Muhim fayllarni yo'qotmaslik uchun eng yaxshi usul qaysi?",
        "Какой лучший способ не потерять важные файлы?",
        [
          [
            "Muntazam zaxira nusxa (backup) olish",
            "Регулярно делать резервные копии (backup)",
          ],
          [
            "Fayllarni faqat ish stolida saqlash",
            "Хранить файлы только на рабочем столе",
          ],
          ["Antivirusni o'chirib qo'yish", "Отключить антивирус"],
          ["Fayl nomini tez-tez o'zgartirish", "Часто переименовывать файлы"],
        ],
        0,
      ),
    ],
  },
];
