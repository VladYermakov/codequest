const $ = (id) => document.getElementById(id);
const tablesInfo = `У таблицях — рядки з даними. Назви в дужках — це назви колонок. У кожному рядку є унікальний номер id: він відрізняє цей запис від інших. Нижче наведено приклади рядків; у таблицях є й інші записи.

Учні · students
id | ім'я (name) | клас (class) | вік (age)
1 | Олена | 10Д | 15
2 | Максим | 10Д | 16
3 | Софія | 10Д | 14
7 | Тарас | 9А | 16
8 | Дарина | 9Г | 13
…
У таблиці також є учні інших класів.

Книжки · books
id | назва (title) | автор (author) | рік (year)
1 | Кобзар | Тарас Шевченко | 1840
2 | Лісова пісня | Леся Українка | 1911
3 | На крилах пісень | Леся Українка | 1893
…

Початкові товари · stationery
назва (name) | ціна (price) | кількість (quantity)
Зошит | 35 | 12
Ручка | 20 | 0
Рюкзак | 850 | 4
Олівець | 10 | 20
Пенал | 120 | 5
Папір | 90 | 0
Фломастери | 75 | 8

Каталог товарів · products
id | name | category | price | stock | rating | brand
1 | Навушники AirBeat | Аудіо | 1800 | 12 | 4.6 | Aster
2 | Миша Swift | Аксесуари | 650 | 25 | 4.4 | Nexa
3 | Клавіатура TypePro | Аксесуари | 1450 | 8 | 4.7 | Nexa
4 | Монітор View 24 | Дисплеї | 5200 | 5 | 4.8 | Aster
5 | Монітор View 27 | Дисплеї | 7800 | 3 | 4.9 | Aster
6 | Колонка MiniSound | Аудіо | 950 | 18 | 4.1 | Sonic
7 | Мікрофон Talk | Аудіо | 2300 | 0 | 4.5 | Sonic
8 | Вебкамера Clear | Відео | 1600 | 7 | 4.2 | Nexa
9 | Флешка 64GB | Накопичувачі | 420 | 40 | 4.0 | DataX
10 | SSD 1TB | Накопичувачі | 3100 | 6 | 4.8 | DataX
11 | Килимок XL | Аксесуари | 550 | 30 | 4.3 | Nexa
12 | Навушники Studio | Аудіо | 4200 | 4 | 4.9 | Sonic
13 | Камера Stream | Відео | 3900 | 2 | 4.6 | Aster
14 | Флешка 128GB | Накопичувачі | 700 | 0 | 4.2 | DataX
15 | Підставка Laptop | Аксесуари | 800 | 15 | 4.1 | Nexa

Оцінки · grades
id | учень (student) | предмет (subject) | бал (score)
1 | Олена | Математика | 10
2 | Максим | Математика | 8
3 | Софія | Математика | 12
…`;
const tasks = [
    {
        title: "Покажи всіх учнів",
        description: "Виведи всі колонки й усі рядки з таблиці students.",
        table: "students",
        answer: {
            columns: ["id", "name", "class", "age"],
            rows: [
                [1, "Олена", "10Д", 15],
                [2, "Максим", "10Д", 16],
                [3, "Софія", "10Д", 14],
                [4, "Іван", "10Д", 16],
                [5, "Марія", "10Д", 15],
                [6, "Андрій", "10Д", 17],
                [7, "Тарас", "9А", 16],
                [8, "Дарина", "9Г", 13],
            ],
        },
    },
    {
        title: "Покажи імена учнів",
        description: "Виведи лише колонку name з таблиці students.",
        table: "students",
        answer: {
            columns: ["name"],
            rows: [
                ["Олена"],
                ["Максим"],
                ["Софія"],
                ["Іван"],
                ["Марія"],
                ["Андрій"],
                ["Тарас"],
                ["Дарина"],
            ],
        },
    },
    {
        title: "Знайди учнів 10Д",
        description: "З таблиці students виведи всі колонки учнів, у яких class дорівнює «10Д».",
        table: "students",
        answer: {
            columns: ["id", "name", "class", "age"],
            rows: [
                [1, "Олена", "10Д", 15],
                [2, "Максим", "10Д", 16],
                [3, "Софія", "10Д", 14],
                [4, "Іван", "10Д", 16],
                [5, "Марія", "10Д", 15],
                [6, "Андрій", "10Д", 17],
            ],
        },
    },
    {
        title: "Знайди учнів старших за 14",
        description: "Виведи лише колонку name для учнів, у яких age більше за 14.",
        table: "students",
        answer: {
            columns: ["name"],
            rows: [["Олена"], ["Максим"], ["Іван"], ["Марія"], ["Андрій"], ["Тарас"]],
        },
    },
    {
        title: "Покажи всі книжки",
        description: "Виведи всі колонки й усі рядки з таблиці books.",
        table: "books",
        answer: {
            columns: ["id", "title", "author", "year"],
            rows: [
                [1, "Кобзар", "Тарас Шевченко", 1840],
                [2, "Лісова пісня", "Леся Українка", 1911],
                [3, "На крилах пісень", "Леся Українка", 1893],
                [4, "Тигролови", "Іван Багряний", 1944],
                [5, "Місто", "Валер’ян Підмогильний", 1928],
                [6, "Кайдашева сім’я", "Іван Нечуй-Левицький", 1879],
            ],
        },
    },
    {
        title: "Знайди книжки Лесі Українки",
        description: "Виведи лише колонку title для книжок, у яких author — «Леся Українка».",
        table: "books",
        answer: {
            columns: ["title"],
            rows: [["Лісова пісня"], ["На крилах пісень"]],
        },
    },
    {
        title: "Знайди книжки після 1900 року",
        description: "Виведи лише колонку title для книжок, у яких year більше за 1900.",
        table: "books",
        answer: {
            columns: ["title"],
            rows: [["Лісова пісня"], ["Тигролови"], ["Місто"]],
        },
    },
    {
        title: "Знайди товари дешевші за 100 грн",
        description: "З таблиці stationery виведи колонки name і price для товарів, у яких price менше за 100.",
        table: "stationery",
        answer: {
            columns: ["name", "price"],
            rows: [
                ["Зошит", 35],
                ["Ручка", 20],
                ["Олівець", 10],
                ["Папір", 90],
                ["Фломастери", 75],
            ],
        },
    },
    {
        title: "Знайди товари без залишку",
        description: "З таблиці stationery виведи саме колонки name (назва товару) і quantity (кількість) для товарів, у яких quantity дорівнює 0.",
        table: "stationery",
        answer: {
            columns: ["name", "quantity"],
            rows: [
                ["Ручка", 0],
                ["Папір", 0],
            ],
        },
    },
    {
        title: "Покажи оцінки з математики",
        description: "Виведи колонки student (ім’я учня) і score (бал) лише для рядків, у яких subject — «Математика».",
        table: "grades",
        answer: {
            columns: ["student", "score"],
            rows: [
                ["Олена", 10],
                ["Максим", 8],
                ["Софія", 12],
                ["Іван", 7],
                ["Марія", 11],
            ],
        },
    },
    {
        group: "Урок 1 · умови, обчислення й CASE",
        title: "Покажи категорії без повторень",
        description: "З таблиці products виведи список унікальних категорій в одному стовпці category.",
        table: "products",
        answer: {
            columns: ["category"],
            rows: [
                ["Аудіо"],
                ["Аксесуари"],
                ["Дисплеї"],
                ["Відео"],
                ["Накопичувачі"],
            ],
        },
    },
    {
        group: "Урок 1 · умови, обчислення й CASE",
        title: "Знайди товари в діапазоні цін",
        description: "Знайди товари з ціною від 500 до 2000 грн включно. Виведи колонки name і price.",
        table: "products",
        answer: {
            columns: ["name", "price"],
            rows: [
                ["Навушники AirBeat", 1800],
                ["Миша Swift", 650],
                ["Клавіатура TypePro", 1450],
                ["Колонка MiniSound", 950],
                ["Вебкамера Clear", 1600],
                ["Килимок XL", 550],
                ["Флешка 128GB", 700],
                ["Підставка Laptop", 800],
            ],
        },
    },
    {
        group: "Урок 1 · умови, обчислення й CASE",
        title: "Знайди навушники",
        description: "Виведи колонку name для товарів, у назві яких є слово «Навушники».",
        table: "products",
        answer: {
            columns: ["name"],
            rows: [["Навушники AirBeat"], ["Навушники Studio"]],
        },
    },
    {
        group: "Урок 1 · умови, обчислення й CASE",
        title: "Обчисли ціну зі знижкою",
        description: "Для кожного товару виведи name, price та обчислювану колонку discounted_price — ціну зі знижкою 10%.",
        table: "products",
        answer: {
            columns: ["name", "price", "discounted_price"],
            rows: [
                ["Навушники AirBeat", 1800, 1620],
                ["Миша Swift", 650, 585],
                ["Клавіатура TypePro", 1450, 1305],
                ["Монітор View 24", 5200, 4680],
                ["Монітор View 27", 7800, 7020],
                ["Колонка MiniSound", 950, 855],
                ["Мікрофон Talk", 2300, 2070],
                ["Вебкамера Clear", 1600, 1440],
                ["Флешка 64GB", 420, 378],
                ["SSD 1TB", 3100, 2790],
                ["Килимок XL", 550, 495],
                ["Навушники Studio", 4200, 3780],
                ["Камера Stream", 3900, 3510],
                ["Флешка 128GB", 700, 630],
                ["Підставка Laptop", 800, 720],
            ],
        },
    },
    {
        group: "Урок 1 · умови, обчислення й CASE",
        title: "Визнач статус залишку",
        description: "Для кожного товару виведи name, stock і колонку stock_status: «Немає» для stock = 0, «Мало» для stock від 1 до 4, «Достатньо» для stock не менше 5.",
        table: "products",
        answer: {
            columns: ["name", "stock", "stock_status"],
            rows: [
                ["Навушники AirBeat", 12, "Достатньо"],
                ["Миша Swift", 25, "Достатньо"],
                ["Клавіатура TypePro", 8, "Достатньо"],
                ["Монітор View 24", 5, "Достатньо"],
                ["Монітор View 27", 3, "Мало"],
                ["Колонка MiniSound", 18, "Достатньо"],
                ["Мікрофон Talk", 0, "Немає"],
                ["Вебкамера Clear", 7, "Достатньо"],
                ["Флешка 64GB", 40, "Достатньо"],
                ["SSD 1TB", 6, "Достатньо"],
                ["Килимок XL", 30, "Достатньо"],
                ["Навушники Studio", 4, "Мало"],
                ["Камера Stream", 2, "Мало"],
                ["Флешка 128GB", 0, "Немає"],
                ["Підставка Laptop", 15, "Достатньо"],
            ],
        },
    },
    {
        group: "Урок 1 · умови, обчислення й CASE",
        title: "Знайди товари з високим рейтингом",
        description: "Виведи name, price і rating для товарів із рейтингом не нижче 4.5 та ціною меншою за 4000 грн.",
        table: "products",
        answer: {
            columns: ["name", "price", "rating"],
            rows: [
                ["Навушники AirBeat", 1800, 4.6],
                ["Клавіатура TypePro", 1450, 4.7],
                ["Мікрофон Talk", 2300, 4.5],
                ["SSD 1TB", 3100, 4.8],
                ["Камера Stream", 3900, 4.6],
            ],
        },
    },
    {
        group: "Урок 2 · групування й підзапити",
        title: "Порахуй товари в каталозі",
        description: "Порахуй усі рядки в products. Виведи один стовпець і назви його total_products.",
        table: "products",
        answer: { columns: ["total_products"], rows: [[15]] },
    },
    {
        group: "Урок 2 · групування й підзапити",
        title: "Порахуй товари й середню ціну за категоріями",
        description: "Для кожної category виведи кількість товарів як product_count і середню ціну як average_price, округлену до двох знаків.",
        table: "products",
        answer: {
            columns: ["category", "product_count", "average_price"],
            rows: [
                ["Аудіо", 4, 2312.5],
                ["Аксесуари", 4, 862.5],
                ["Дисплеї", 2, 6500],
                ["Відео", 2, 2750],
                ["Накопичувачі", 3, 1406.67],
            ],
        },
    },
    {
        group: "Урок 2 · групування й підзапити",
        title: "Знайди дорогі категорії",
        description: "Покажи category і average_price для категорій, у яких середня ціна товарів більша за 2000 грн.",
        table: "products",
        answer: {
            columns: ["category", "average_price"],
            rows: [
                ["Аудіо", 2312.5],
                ["Дисплеї", 6500],
                ["Відео", 2750],
            ],
        },
    },
    {
        group: "Урок 2 · групування й підзапити",
        title: "Знайди найдорожчий товар",
        description: "Виведи name і price товару або товарів, ціна яких дорівнює найбільшій ціні в таблиці. Використай підзапит із MAX(price).",
        table: "products",
        answer: { columns: ["name", "price"], rows: [["Монітор View 27", 7800]] },
    },
    {
        group: "Урок 2 · групування й підзапити",
        title: "Знайди товари дорожчі за середню ціну",
        description: "Виведи name і price для товарів, ціна яких вища за середню ціну всього каталогу. Використай підзапит із AVG(price).",
        table: "products",
        answer: {
            columns: ["name", "price"],
            rows: [
                ["Монітор View 24", 5200],
                ["Монітор View 27", 7800],
                ["SSD 1TB", 3100],
                ["Навушники Studio", 4200],
                ["Камера Stream", 3900],
            ],
        },
    },
    {
        group: "Урок 2 · групування й підзапити",
        title: "Знайди товари з рейтингом вище середнього",
        description: "Виведи name і rating для товарів, рейтинг яких вищий за середній рейтинг каталогу. Використай підзапит із AVG(rating).",
        table: "products",
        answer: {
            columns: ["name", "rating"],
            rows: [
                ["Навушники AirBeat", 4.6],
                ["Клавіатура TypePro", 4.7],
                ["Монітор View 24", 4.8],
                ["Монітор View 27", 4.9],
                ["Мікрофон Talk", 4.5],
                ["SSD 1TB", 4.8],
                ["Навушники Studio", 4.9],
                ["Камера Stream", 4.6],
            ],
        },
    },
    {
        group: "Урок 2 · групування й підзапити",
        title: "Знайди категорії щонайменше з трьома товарами",
        description: "Виведи category і product_count лише для категорій, у яких є три або більше товарів.",
        table: "products",
        answer: {
            columns: ["category", "product_count"],
            rows: [
                ["Аудіо", 4],
                ["Аксесуари", 4],
                ["Накопичувачі", 3],
            ],
        },
    },
    {
        group: "Урок 2 · групування й підзапити",
        title: "Знайди товари брендів із порожнім залишком",
        description: "Виведи name і brand для товарів брендів, у яких є хоча б один товар із stock = 0. Використай підзапит із IN.",
        table: "products",
        answer: {
            columns: ["name", "brand"],
            rows: [
                ["Колонка MiniSound", "Sonic"],
                ["Мікрофон Talk", "Sonic"],
                ["Навушники Studio", "Sonic"],
                ["Флешка 64GB", "DataX"],
                ["SSD 1TB", "DataX"],
                ["Флешка 128GB", "DataX"],
            ],
        },
    },
];
let active = 0, SQL = null, currentUser = null, completedIds = [];
document.getElementById("classSelect").addEventListener("change", (event) => {
    const className = event.target.value;
    if (className === "10Д")
        return;
    window.location.href = "/?class=" + encodeURIComponent(className);
});
function renderTask() {
    const t = tasks[active];
    $("title").textContent = t.title;
    $("description").textContent = t.description;
    $("query").value = "";
    $("schema").textContent = tablesInfo;
    $("output").className = "output";
    $("output").textContent = "Результат запиту з’явиться тут.";
    document
        .querySelectorAll(".task")
        .forEach((x, i) => x.classList.toggle("active", i === active));
}
function updateTaskList() {
    document.querySelectorAll(".task").forEach((button, index) => {
        const done = completedIds.includes(index);
        button.classList.toggle("done", done);
        button.querySelector(".task-status").textContent = done ? "✓ виконано" : "";
    });
}
function makeDatabase() {
    const db = new SQL.Database();
    db.run(`
  CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT, class TEXT, age INTEGER);
  INSERT INTO students VALUES
   (1,'Олена','10Д',15),(2,'Максим','10Д',16),(3,'Софія','10Д',14),
   (4,'Іван','10Д',16),(5,'Марія','10Д',15),(6,'Андрій','10Д',17),
   (7,'Тарас','9А',16),(8,'Дарина','9Г',13);

  CREATE TABLE books (id INTEGER PRIMARY KEY, title TEXT, author TEXT, year INTEGER);
  INSERT INTO books VALUES
   (1,'Кобзар','Тарас Шевченко',1840),(2,'Лісова пісня','Леся Українка',1911),
   (3,'На крилах пісень','Леся Українка',1893),(4,'Тигролови','Іван Багряний',1944),
   (5,'Місто','Валер’ян Підмогильний',1928),(6,'Кайдашева сім’я', 'Іван Нечуй-Левицький',1879);

  CREATE TABLE stationery (id INTEGER PRIMARY KEY, name TEXT, price INTEGER, quantity INTEGER);
  INSERT INTO stationery VALUES
   (1,'Зошит',35,12),(2,'Ручка',20,0),(3,'Рюкзак',850,4),
   (4,'Олівець',10,20),(5,'Пенал',120,5),(6,'Папір',90,0),(7,'Фломастери',75,8);

  CREATE TABLE products (
   id INTEGER PRIMARY KEY, name TEXT, category TEXT,
   price REAL, stock INTEGER, rating REAL, brand TEXT
  );
  INSERT INTO products VALUES
   (1,'Навушники AirBeat','Аудіо',1800,12,4.6,'Aster'),
   (2,'Миша Swift','Аксесуари',650,25,4.4,'Nexa'),
   (3,'Клавіатура TypePro','Аксесуари',1450,8,4.7,'Nexa'),
   (4,'Монітор View 24','Дисплеї',5200,5,4.8,'Aster'),
   (5,'Монітор View 27','Дисплеї',7800,3,4.9,'Aster'),
   (6,'Колонка MiniSound','Аудіо',950,18,4.1,'Sonic'),
   (7,'Мікрофон Talk','Аудіо',2300,0,4.5,'Sonic'),
   (8,'Вебкамера Clear','Відео',1600,7,4.2,'Nexa'),
   (9,'Флешка 64GB','Накопичувачі',420,40,4.0,'DataX'),
   (10,'SSD 1TB','Накопичувачі',3100,6,4.8,'DataX'),
   (11,'Килимок XL','Аксесуари',550,30,4.3,'Nexa'),
   (12,'Навушники Studio','Аудіо',4200,4,4.9,'Sonic'),
   (13,'Камера Stream','Відео',3900,2,4.6,'Aster'),
   (14,'Флешка 128GB','Накопичувачі',700,0,4.2,'DataX'),
   (15,'Підставка Laptop','Аксесуари',800,15,4.1,'Nexa');

  CREATE TABLE grades (id INTEGER PRIMARY KEY, student TEXT, subject TEXT, score INTEGER);
  INSERT INTO grades VALUES
   (1,'Олена','Математика',10),(2,'Максим','Математика',8),
   (3,'Софія','Математика',12),(4,'Іван','Математика',7),
   (5,'Марія','Математика',11),(6,'Андрій','Інформатика',9);
 `);
    return db;
}
function isCorrect(results, task) {
    if (results.length !== 1)
        return false;
    const actual = results[0];
    if (JSON.stringify(actual.columns) !== JSON.stringify(task.answer.columns))
        return false;
    const normalize = (rows) => rows.map((row) => JSON.stringify(row)).sort();
    return (JSON.stringify(normalize(actual.values)) ===
        JSON.stringify(normalize(task.answer.rows)));
}
function showRows(result, correct) {
    if (!result.length) {
        $("output").textContent = "Запит не повернув таблицю з результатами.";
    }
    else {
        const { columns, values } = result[0], table = document.createElement("table"), thead = document.createElement("thead"), tr = document.createElement("tr");
        columns.forEach((name) => {
            const th = document.createElement("th");
            th.textContent = name;
            tr.append(th);
        });
        thead.append(tr);
        table.append(thead);
        const tbody = document.createElement("tbody");
        values.slice(0, 200).forEach((row) => {
            const tr = document.createElement("tr");
            row.forEach((value) => {
                const td = document.createElement("td");
                td.textContent = value === null ? "NULL" : String(value);
                tr.append(td);
            });
            tbody.append(tr);
        });
        table.append(tbody);
        $("output").replaceChildren(table);
        if (values.length > 200) {
            const note = document.createElement("p");
            note.textContent = "Показано перші 200 рядків.";
            $("output").append(note);
        }
    }
    const feedback = document.createElement("p");
    feedback.className = "feedback " + (correct ? "right" : "wrong");
    feedback.textContent = correct
        ? "✓ Правильно! Результат відповідає задачі."
        : "Ще не збігається. Перевір назви колонок, умову та результат.";
    $("output").append(feedback);
}
async function apiRequest(url, options = {}) {
    const response = await fetch(url, options);
    const data = await response.json().catch(() => ({}));
    if (!response.ok)
        throw Error(data.error || "Не вдалося виконати запит.");
    return data;
}
function drawLeaderboard(entries) {
    const root = $("leaderboard");
    root.replaceChildren();
    if (!entries.length) {
        root.textContent = "Поки що ніхто не виконав задач.";
        root.className = "track-intro";
        return;
    }
    root.className = "";
    entries.slice(0, 5).forEach((entry, index) => {
        const row = document.createElement("div");
        row.className = "leader-row";
        const name = document.createElement("span");
        name.textContent = `${index + 1}. ${entry.name}${entry.name === currentUser?.username ? " (ви)" : ""}`;
        const score = document.createElement("strong");
        score.textContent = `${entry.score} б.`;
        row.append(name, score);
        root.append(row);
    });
}
async function refreshSqlProgress() {
    const progress = await apiRequest("/api/sql/progress");
    completedIds = progress.completed_ids || [];
    $("mySqlScore").textContent =
        `Ваші бали: ${progress.score} · виконано ${completedIds.length} із ${tasks.length}`;
    updateTaskList();
    drawLeaderboard(await apiRequest("/api/sql/leaderboard"));
}
async function markSqlComplete(challengeId) {
    const progress = await apiRequest("/api/sql/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ challenge_id: challengeId }),
    });
    completedIds = progress.completed_ids || [];
    $("mySqlScore").textContent =
        `Ваші бали: ${progress.score} · виконано ${completedIds.length} із ${tasks.length}`;
    updateTaskList();
    drawLeaderboard(await apiRequest("/api/sql/leaderboard"));
}
async function setAuthenticatedUser(user) {
    currentUser = user;
    $("studentName").textContent = user.username;
    $("logout").hidden = false;
    $("authOverlay").hidden = true;
    try {
        await refreshSqlProgress();
    }
    catch (error) {
        $("mySqlScore").textContent = error.message;
    }
}
async function checkStudentSession() {
    try {
        await setAuthenticatedUser(await apiRequest("/api/me"));
    }
    catch {
        $("authOverlay").hidden = false;
    }
}
async function authenticate(mode) {
    $("authError").textContent = "";
    try {
        const user = await apiRequest("/api/" + mode, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                username: $("authUsername").value.trim(),
                password: $("authPassword").value,
            }),
        });
        $("authPassword").value = "";
        await setAuthenticatedUser(user);
    }
    catch (error) {
        $("authError").textContent = error.message;
    }
}
async function runQuery() {
    const button = $("run");
    button.disabled = true;
    button.textContent = "Виконується…";
    $("output").className = "output";
    $("output").textContent = "Виконуємо запит у тимчасовій базі…";
    let db;
    try {
        if (!SQL) {
            if (!window.initSqlJs)
                throw Error("Не вдалося завантажити SQL-движок. Перевірте інтернет-з’єднання.");
            SQL = await initSqlJs({
                locateFile: (file) => "https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/" + file,
            });
        }
        const source = $("query").value;
        if (source.length > 10000)
            throw Error("Запит задовгий (максимум 10 000 символів).");
        db = makeDatabase();
        const result = db.exec(source);
        const correct = isCorrect(result, tasks[active]);
        showRows(result, correct);
        if (correct) {
            try {
                await markSqlComplete(active);
            }
            catch (error) {
                const saveMessage = document.createElement("p");
                saveMessage.className = "feedback wrong";
                saveMessage.textContent =
                    "Відповідь правильна, але прогрес не зберігся: " + error.message;
                $("output").append(saveMessage);
            }
        }
    }
    catch (e) {
        $("output").className = "output error";
        $("output").textContent = "Помилка SQL: " + (e.message || String(e));
    }
    finally {
        if (db)
            db.close();
        button.disabled = false;
        button.innerHTML = "▶ &nbsp; Запустити запит";
    }
}
const taskGroups = new Map();
tasks.forEach((task, index) => {
    const group = task.group || "Основи · SELECT і WHERE";
    if (!taskGroups.has(group)) {
        taskGroups.set(group, []);
        const heading = document.createElement("h3");
        heading.className = "task-group-heading";
        heading.textContent = group;
        $("tasks").append(heading);
    }
    const button = document.createElement("button");
    button.className = "task";
    button.innerHTML = `${String(index + 1).padStart(2, "0")} · ${task.title}<span class="task-status"></span><small>${task.description}</small>`;
    button.onclick = () => {
        active = index;
        renderTask();
    };
    $("tasks").append(button);
});
$("run").onclick = runQuery;
$("query").addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
        e.preventDefault();
        runQuery();
    }
    if (e.key === "Tab") {
        e.preventDefault();
        const el = e.target, a = el.selectionStart, b = el.selectionEnd;
        el.value = el.value.slice(0, a) + "  " + el.value.slice(b);
        el.selectionStart = el.selectionEnd = a + 2;
    }
});
$("authForm").addEventListener("submit", (e) => {
    e.preventDefault();
    authenticate("login");
});
$("register").onclick = () => authenticate("register");
$("logout").onclick = async () => {
    try {
        await apiRequest("/api/logout", { method: "POST" });
    }
    finally {
        currentUser = null;
        completedIds = [];
        $("studentName").textContent = "Гість";
        $("logout").hidden = true;
        $("authOverlay").hidden = false;
        updateTaskList();
    }
};
$("classSelect").addEventListener("change", (event) => {
    const className = event.target.value;
    if (className === "10Д")
        return;
    window.location.href = "/?class=" + encodeURIComponent(className);
});
renderTask();
checkStudentSession();
export {};
