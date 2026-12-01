const $ = (id) => document.getElementById(id);
const challengeSets = {
    "8В": [
        {
            title: "Знайдіть суму",
            summary: "Додайте два числа за допомогою Python і виведіть результат.",
            task: "Знайдіть суму змінних a = 8 і b = 9 та виведіть результат. Перевірка також запустить програму з іншими числами.",
            starter: "# Додайте два числа та виведіть суму\na = 8\nb = 9\nprint(a + b)",
            expected: "17",
            variants: [
                { inputs: { a: 2, b: 7 }, expected: "9" },
                { inputs: { a: 13, b: 4 }, expected: "17" },
            ],
        },
        {
            title: "Привітаймо Python",
            summary: "Навчіться виводити текст на екран.",
            task: "Виведіть фразу: Привіт, Python!",
            starter: "# Виведіть привітання\n",
            expected: "Привіт, Python!",
        },
        {
            title: "Помножте числа",
            summary: "Використайте оператор множення.",
            task: "Створіть змінні a = 6 і b = 7, перемножте їх та виведіть результат. Перевірка змінить числа.",
            starter: "# Помножте значення змінних a і b\na = 6\nb = 7\n",
            expected: "42",
            variants: [
                { inputs: { a: 3, b: 9 }, expected: "27" },
                { inputs: { a: 4, b: 8 }, expected: "32" },
            ],
        },
        {
            title: "Площа прямокутника",
            summary: "Обчисліть площу за довжиною та шириною.",
            task: "Обчисліть площу прямокутника: довжина length = 5, ширина width = 3. Використайте ці змінні у формулі. Перевірка підставить інші розміри.",
            starter: "# Обчисліть площу: довжина × ширина\nlength = 5\nwidth = 3\n",
            expected: "15",
            variants: [
                { inputs: { length: 2, width: 7 }, expected: "14" },
                { inputs: { length: 9, width: 4 }, expected: "36" },
            ],
        },
        {
            title: "Подвойте число",
            summary: "Збережіть значення у змінній і змініть його.",
            task: "Створіть змінну number зі значенням 14. Виведіть число, помножене на 2. Перевірка підставить інше число.",
            starter: "# Створіть змінну та подвойте її значення\nnumber = 14\n",
            expected: "28",
            variants: [
                { inputs: { number: 3 }, expected: "6" },
                { inputs: { number: 21 }, expected: "42" },
            ],
        },
        {
            title: "Сума списку",
            summary: "Порахуйте числа, що зберігаються у списку.",
            task: "Знайдіть суму чисел у списку numbers = [3, 4, 5] і виведіть її. Перевірка підставить інші списки.",
            starter: "# Знайдіть суму елементів списку\nnumbers = [3, 4, 5]\n",
            expected: "12",
            variants: [
                { inputs: { numbers: [6, 2] }, expected: "8" },
                { inputs: { numbers: [-2, 3, 5] }, expected: "6" },
            ],
        },
        {
            title: "Парне чи непарне?",
            summary: "Скористайтеся умовою if та оператором остачі.",
            task: "Перевірте число number = 14. Якщо воно парне, виведіть «Парне», інакше — «Непарне». Перевірка підставить інші числа.",
            starter: "# Перевірте, чи число парне\nnumber = 14\n",
            expected: "Парне",
            variants: [
                { inputs: { number: 9 }, expected: "Непарне" },
                { inputs: { number: 22 }, expected: "Парне" },
            ],
        },
        {
            title: "Лічба циклом",
            summary: "Повторіть дію кілька разів за допомогою циклу for.",
            task: "Створіть змінну limit = 3 і виведіть числа від 1 до limit, кожне з нового рядка. Перевірка змінить limit.",
            starter: "# Виведіть числа від 1 до limit\nlimit = 3\n",
            expected: "1\n2\n3",
            variants: [
                { inputs: { limit: 5 }, expected: "1\n2\n3\n4\n5" },
                { inputs: { limit: 2 }, expected: "1\n2" },
            ],
        },
        {
            title: "Знайдіть найбільше",
            summary: "Знайдіть найбільше значення у списку.",
            task: "Для списку numbers = [2, 9, 4] виведіть найбільше число. Перевірка підставить інші списки.",
            starter: "# Знайдіть найбільше число у списку\nnumbers = [2, 9, 4]\n",
            expected: "9",
            variants: [
                { inputs: { numbers: [12, 5, 8] }, expected: "12" },
                { inputs: { numbers: [-4, -1, -9] }, expected: "-1" },
            ],
        },
        {
            title: "Зворотний відлік",
            summary: "Задайте порядок виконання циклу.",
            task: "Створіть змінну start = 3 і виведіть числа від start до 1, кожне з нового рядка. Перевірка змінить start.",
            starter: "# Відрахуйте від start до 1\nstart = 3\n",
            expected: "3\n2\n1",
            variants: [
                { inputs: { start: 5 }, expected: "5\n4\n3\n2\n1" },
                { inputs: { start: 2 }, expected: "2\n1" },
            ],
        },
    ],
    "9А": [
        {
            title: "Обчисліть решту",
            summary: "Попрактикуйте віднімання зі змінними.",
            task: "Покупка коштує price = 37 гривень. Ви дали payment = 100 гривень. Обчисліть решту. Перевірка підставить інші суми.",
            starter: "# Обчисліть решту після покупки\nprice = 37\npayment = 100\n",
            expected: "63",
            variants: [
                { inputs: { price: 25, payment: 60 }, expected: "35" },
                { inputs: { price: 41, payment: 100 }, expected: "59" },
            ],
        },
        {
            title: "Середнє трьох чисел",
            summary: "Знайдіть середнє арифметичне.",
            task: "Обчисліть середнє значення a = 14, b = 18 і c = 16. Перевірка підставить інші числа.",
            starter: "# Знайдіть середнє трьох чисел\na = 14\nb = 18\nc = 16\n",
            expected: "16.0",
            variants: [
                { inputs: { a: 2, b: 4, c: 6 }, expected: "4.0" },
                { inputs: { a: 10, b: 10, c: 13 }, expected: "11.0" },
            ],
        },
        {
            title: "Яке число більше?",
            summary: "Порівняйте числа за допомогою умови if.",
            task: "Порівняйте a = 12 і b = 19 та виведіть більше. Перевірка змінить порядок чисел.",
            starter: "# Порівняйте два числа\na = 12\nb = 19\n",
            expected: "19",
            variants: [
                { inputs: { a: 20, b: 7 }, expected: "20" },
                { inputs: { a: 4, b: 15 }, expected: "15" },
            ],
        },
        {
            title: "Парне чи непарне?",
            summary: "Перевірте число за допомогою остачі від ділення.",
            task: "Перевірте number = 27. Виведіть «Парне» або «Непарне». Перевірка підставить інші числа.",
            starter: "# Перевірте, чи число парне\nnumber = 27\n",
            expected: "Непарне",
            variants: [
                { inputs: { number: 12 }, expected: "Парне" },
                { inputs: { number: 5 }, expected: "Непарне" },
            ],
        },
        {
            title: "Довжина слова",
            summary: "Дізнайтеся кількість символів у рядку.",
            task: "Знайдіть і виведіть кількість літер у змінній word = «програмування». Перевірка підставить інші слова.",
            starter: '# Порахуйте символи у слові\nword = "програмування"\n',
            expected: "13",
            variants: [
                { inputs: { word: "кіт" }, expected: "3" },
                { inputs: { word: "навчання" }, expected: "8" },
            ],
        },
        {
            title: "Ім’я та прізвище",
            summary: "Об’єднайте рядки в одне повідомлення.",
            task: "З’єднайте змінні first_name = «Олена» та last_name = «Коваль» через пробіл. Перевірка підставить інші імена.",
            starter: '# Об’єднайте ім’я та прізвище\nfirst_name = "Олена"\nlast_name = "Коваль"\n',
            expected: "Олена Коваль",
            variants: [
                {
                    inputs: { first_name: "Іван", last_name: "Мельник" },
                    expected: "Іван Мельник",
                },
                {
                    inputs: { first_name: "Марія", last_name: "Шевченко" },
                    expected: "Марія Шевченко",
                },
            ],
        },
        {
            title: "Сума від 1 до 10",
            summary: "Використайте цикл, щоб додавати числа.",
            task: "Створіть змінну limit = 10 і за допомогою циклу знайдіть суму чисел від 1 до limit включно. Перевірка змінить limit.",
            starter: "# Додайте числа від 1 до limit у циклі\nlimit = 10\n",
            expected: "55",
            variants: [
                { inputs: { limit: 5 }, expected: "15" },
                { inputs: { limit: 3 }, expected: "6" },
            ],
        },
        {
            title: "Квадрати чисел",
            summary: "Створіть список результатів у циклі.",
            task: "Для чисел зі списку numbers = [1, 2, 3, 4, 5] створіть список квадратів. Перевірка підставить інший список.",
            starter: "# Створіть список квадратів чисел\nnumbers = [1, 2, 3, 4, 5]\n",
            expected: "[1, 4, 9, 16, 25]",
            variants: [
                { inputs: { numbers: [2, 4] }, expected: "[4, 16]" },
                { inputs: { numbers: [3, 1] }, expected: "[9, 1]" },
            ],
        },
        {
            title: "Знайдіть оцінки від 6",
            summary: "Відберіть потрібні значення зі списку.",
            task: "Із оцінок grades = [5, 10, 7, 3, 9] створіть список оцінок не нижче 6. Перевірка підставить інші оцінки.",
            starter: "# Відберіть оцінки не нижче 6\ngrades = [5, 10, 7, 3, 9]\n",
            expected: "[10, 7, 9]",
            variants: [
                { inputs: { grades: [4, 6, 8] }, expected: "[6, 8]" },
                { inputs: { grades: [12, 2, 5] }, expected: "[12]" },
            ],
        },
        {
            title: "Таблиця множення",
            summary: "Поєднайте цикл і множення.",
            task: "Створіть змінну number = 7 і виведіть результати множення на 1, 2, 3, 4 і 5 — кожен з нового рядка. Перевірка змінить число.",
            starter: "# Виведіть таблицю множення на number\nnumber = 7\n",
            expected: "7\n14\n21\n28\n35",
            variants: [
                { inputs: { number: 3 }, expected: "3\n6\n9\n12\n15" },
                { inputs: { number: 4 }, expected: "4\n8\n12\n16\n20" },
            ],
        },
    ],
};
challengeSets["9Г"] = [
    ...challengeSets["9А"],
    {
        group: "Списки",
        title: "Перший елемент",
        summary: "Зверніться до елемента списку за його індексом.",
        task: 'У списку items = ["олівець", "зошит", "лінійка"] виведіть перший елемент. Пам’ятайте: індексація списку в Python починається з нуля.',
        starter: '# Виведіть перший елемент списку\nitems = ["олівець", "зошит", "лінійка"]\n',
        expected: "олівець",
        variants: [
            { inputs: { items: ["книга", "ручка"] }, expected: "книга" },
            { inputs: { items: ["м’яч", "гра", "команда"] }, expected: "м’яч" },
        ],
    },
    {
        group: "Списки",
        title: "Кількість елементів",
        summary: "Дізнайтеся, скільки значень зберігає список.",
        task: 'За допомогою len() знайдіть кількість елементів у списку names = ["Оля", "Іван", "Софія", "Максим"] і виведіть число. Перевірка підставить інші списки.',
        starter: '# Виведіть кількість імен у списку\nnames = ["Оля", "Іван", "Софія", "Максим"]\n',
        expected: "4",
        variants: [
            { inputs: { names: ["Аня", "Богдан"] }, expected: "2" },
            { inputs: { names: ["Лев", "Марта", "Назар"] }, expected: "3" },
        ],
    },
    {
        group: "Списки",
        title: "Додай елемент",
        summary: "Змініть список за допомогою append().",
        task: 'Додайте слово «сир» у кінець списку foods = ["хліб", "молоко"] за допомогою append() і виведіть увесь список.',
        starter: '# Додайте «сир» у кінець списку\nfoods = ["хліб", "молоко"]\n',
        expected: "['хліб', 'молоко', 'сир']",
        variants: [
            { inputs: { foods: ["яблуко"] }, expected: "['яблуко', 'сир']" },
            {
                inputs: { foods: ["рис", "квасоля"] },
                expected: "['рис', 'квасоля', 'сир']",
            },
        ],
    },
    {
        group: "Списки",
        title: "Сума чисел",
        summary: "Знайдіть суму значень у списку.",
        task: "За допомогою sum() порахуйте загальну кількість хвилин у списку minutes = [15, 20, 10] і виведіть результат. Перевірка підставить інші значення.",
        starter: "# Порахуйте суму хвилин\nminutes = [15, 20, 10]\n",
        expected: "45",
        variants: [
            { inputs: { minutes: [5, 12] }, expected: "17" },
            { inputs: { minutes: [30, 25, 10] }, expected: "65" },
        ],
    },
    {
        group: "Списки",
        title: "Відбери теплі дні",
        summary: "Створіть новий список за допомогою циклу та умови.",
        task: "Із temperatures = [18, 22, 16, 25, 21] створіть список лише з температур не нижче 20. Виведіть новий список. Перевірка підставить інші значення.",
        starter: "# Залиште у списку температури від 20 градусів\ntemperatures = [18, 22, 16, 25, 21]\nwarm = []\n",
        expected: "[22, 25, 21]",
        variants: [
            { inputs: { temperatures: [19, 20, 24] }, expected: "[20, 24]" },
            { inputs: { temperatures: [12, 28, 17, 30] }, expected: "[28, 30]" },
        ],
    },
    {
        group: "Списки",
        title: "Подвой числа",
        summary: "Переберіть список і створіть список нових значень.",
        task: "Створіть список doubled із чисел зі списку numbers = [1, 3, 5], помножених на 2. Використайте цикл for і append(), потім виведіть doubled. Перевірка підставить інші числа.",
        starter: "# Створіть список чисел, помножених на 2\nnumbers = [1, 3, 5]\ndoubled = []\n",
        expected: "[2, 6, 10]",
        variants: [
            { inputs: { numbers: [2, 4] }, expected: "[4, 8]" },
            { inputs: { numbers: [0, 7, -3] }, expected: "[0, 14, -6]" },
        ],
    },
];
const initialUrl = new URL(window.location.href);
const requestedClass = initialUrl.searchParams.get("class");
if (requestedClass === "10Д")
    window.location.replace("/sql");
let activeClass = challengeSets[requestedClass]
    ? requestedClass
    : localStorage.getItem("codequest-active-class") || "8В";
let challenges = challengeSets[activeClass];
const requestedTask = Number.parseInt(initialUrl.searchParams.get("task") || "", 10);
let activeChallenge = Number.isInteger(requestedTask) &&
    requestedTask >= 1 &&
    requestedTask <= challenges.length
    ? requestedTask - 1
    : 0;
let authUser = null;
let pyodide = null, running = false;
function updateTaskUrl() {
    const url = new URL(window.location.href);
    url.searchParams.set("class", activeClass);
    url.searchParams.set("task", String(activeChallenge + 1));
    window.history.replaceState(null, "", url);
}
function getStorageKey() {
    return ("codequest-classroom-v2-" +
        activeClass +
        "-" +
        (authUser?.username || "guest"));
}
function getDraftStorageKey() {
    return ("codequest-code-v1-" + activeClass + "-" + (authUser?.username || "guest"));
}
function loadDraft() {
    try {
        return JSON.parse(localStorage.getItem(getDraftStorageKey()) || "{}");
    }
    catch {
        return {};
    }
}
function saveDraft() {
    try {
        const drafts = loadDraft();
        drafts[activeChallenge] = $("code").value;
        localStorage.setItem(getDraftStorageKey(), JSON.stringify(drafts));
    }
    catch { }
}
function loadState() {
    let saved = { name: authUser?.username || "", score: 0, completedIds: [] };
    if (authUser) {
        try {
            saved = {
                ...saved,
                ...JSON.parse(localStorage.getItem(getStorageKey()) || "{}"),
                name: authUser.username,
            };
        }
        catch { }
    }
    if (!Array.isArray(saved.completedIds))
        saved.completedIds = [];
    return saved;
}
let state = loadState();
function save() {
    if (authUser) {
        state.name = authUser.username;
        localStorage.setItem(getStorageKey(), JSON.stringify(state));
    }
}
function render() {
    const done = state.completedIds.length;
    $("classSelect").value = activeClass;
    $("leaderboardPageLink").href =
        "/leaderboard?class=" + encodeURIComponent(activeClass);
    $("fullLeaderboardLink").href =
        "/leaderboard?class=" + encodeURIComponent(activeClass);
    $("leaderTitle").textContent = "🏆   Таблиця лідерів " + activeClass;
    $("classEyebrow").textContent = "ВАШ КЛАС " + activeClass + " · ТИЖДЕНЬ 3";
    $("levelName").textContent = ["9А", "9Г"].includes(activeClass)
        ? "СЕРЕДНІЙ РІВЕНЬ"
        : "ПОЧАТКОВИЙ РІВЕНЬ";
    $("studentName").textContent = authUser?.username || "Гість";
    $("avatar").textContent = authUser ? "🙂" : "🧑🏻‍💻";
    $("logoutBtn").hidden = !authUser;
    $("score").textContent = state.score;
    $("scoreCaption").textContent =
        done === challenges.length
            ? "Усі завдання виконано — неймовірно!"
            : done
                ? `Виконано завдань: ${done} з ${challenges.length}`
                : "Увійдіть, щоб зберігати бали";
    $("completedCount").textContent = done + " з " + challenges.length;
    $("progressPct").textContent =
        Math.round((done / challenges.length) * 100) + "%";
    $("progressFill").style.width = (done / challenges.length) * 100 + "%";
    $("streakText").textContent = done
        ? "Серія: " +
            done +
            " " +
            (done === 1 ? "завдання" : "завдань") +
            " — так тримати!"
        : "Почніть серію сьогодні";
    renderLeaders();
    if (!authUser)
        $("modal").classList.add("show");
    else
        $("modal").classList.remove("show");
}
async function syncProgress() {
    if (!authUser)
        return;
    try {
        const url = "/api/progress?class_name=" + encodeURIComponent(activeClass);
        const response = await fetch(url);
        if (!response.ok)
            return;
        const data = await response.json();
        const ids = [
            ...new Set([
                ...(Array.isArray(data.completed_ids) ? data.completed_ids : []),
                ...state.completedIds,
            ]),
        ].filter((id) => Number.isInteger(id) && id >= 0 && id < challenges.length);
        state.completedIds = ids;
        save();
        await fetch("/api/progress", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ class_name: activeClass, completed_ids: ids }),
        });
        render();
    }
    catch { }
}
async function checkSession() {
    try {
        const r = await fetch("/api/me");
        if (r.ok) {
            authUser = await r.json();
            state = loadState();
            await syncProgress();
        }
    }
    catch { }
    renderChallenge();
    render();
}
async function authenticate(mode) {
    const username = $("userNameInput").value.trim(), password = $("passwordInput").value;
    const button = mode === "login" ? "loginButton" : "registerButton";
    $("authError").textContent = "";
    $(button).disabled = true;
    try {
        const response = await fetch("/api/" + mode, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password }),
        });
        const data = await response.json();
        if (!response.ok)
            throw Error(data.error || "Не вдалося виконати запит.");
        authUser = data;
        state = loadState();
        $("passwordInput").value = "";
        await syncProgress();
        renderChallenge();
        render();
    }
    catch (error) {
        $("authError").textContent =
            error.message || "Сервер профілів недоступний. Спробуйте пізніше.";
    }
    finally {
        $(button).disabled = false;
    }
}
async function logout() {
    try {
        await fetch("/api/logout", { method: "POST" });
    }
    catch { }
    authUser = null;
    state = { name: "", score: 0, completedIds: [] };
    renderChallenge();
    render();
}
function renderChallenge() {
    const c = challenges[activeChallenge], draft = loadDraft()[activeChallenge];
    $("challengeLabel").textContent =
        "ЗАВДАННЯ " + String(activeChallenge + 1).padStart(2, "0");
    $("challengeTitle").textContent = c.title;
    $("challengeSummary").textContent = c.summary;
    $("challengeTask").textContent = c.task;
    $("code").value = typeof draft === "string" ? draft : c.starter;
    $("output").className = "output";
    $("output").textContent = state.completedIds.includes(activeChallenge)
        ? "✓ Ви вже виконали це завдання. Можете спробувати інші!"
        : "Тут з’явиться результат виконання…";
    $("numbers").textContent = Array.from({ length: Math.max(5, $("code").value.split("\n").length) }, (_, i) => i + 1).join("\n");
}
function drawLeaders(entries) {
    entries.sort((a, b) => b.score - a.score);
    const initials = (n) => n.slice(0, 1).toUpperCase();
    const colors = ["#f8dfbd", "#d9e8f6", "#eadcf1", "#dcefd9", "#f5d8d5"];
    let previousScore = null, place = 0;
    $("leaders").innerHTML = entries.length
        ? entries
            .slice(0, 5)
            .map((x, i) => {
            if (i === 0 || x.score !== previousScore)
                place = i + 1;
            previousScore = x.score;
            return `<div class="leader"><span class="rank">${String(place).padStart(2, "0")}</span><span class="miniavatar" style="background:${colors[i % colors.length]}">${initials(x.name)}</span><span class="person"><strong>${escapeHtml(x.name)}${x.name === state.name ? " (ви)" : ""}</strong><small>${x.score ? "Програміст Python" : "Щойно приєднався"}</small></span><span class="pts">${x.score} <small>балів</small></span></div>`;
        })
            .join("")
        : '<div class="empty">Тут з’явиться таблиця лідерів вашого класу.</div>';
}
async function renderLeaders() {
    let entries = [];
    try {
        const response = await fetch("/api/leaderboard?class_name=" + encodeURIComponent(activeClass));
        if (!response.ok)
            throw Error();
        entries = await response.json();
    }
    catch {
        try {
            entries = JSON.parse(localStorage.getItem("codequest-leaderboard-v1-" + activeClass) || "[]");
        }
        catch { }
        if (authUser && !entries.some((x) => x.name === authUser.username))
            entries.push({ name: authUser.username, score: state.score });
        else
            entries = entries.map((x) => x.name === authUser?.username ? { ...x, score: state.score } : x);
        localStorage.setItem("codequest-leaderboard-v1-" + activeClass, JSON.stringify(entries));
    }
    drawLeaders(entries);
}
function escapeHtml(s) {
    return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}
function populateChallenges() {
    const groups = new Map();
    challenges.forEach((challenge, index) => {
        const label = challenge.group || "Основні задачі";
        if (!groups.has(label))
            groups.set(label, []);
        groups.get(label).push({ challenge, index });
    });
    const select = $("challengeSelect");
    select.replaceChildren(...Array.from(groups, ([label, items]) => {
        const group = document.createElement("optgroup");
        group.label = label;
        for (const { challenge, index } of items) {
            const option = document.createElement("option");
            option.value = String(index);
            option.textContent = `${String(index + 1).padStart(2, "0")} · ${challenge.title}`;
            group.append(option);
        }
        return group;
    }));
    select.value = String(activeChallenge);
}
$("challengeSelect").addEventListener("change", (e) => {
    saveDraft();
    activeChallenge = Number(e.target.value);
    updateTaskUrl();
    renderChallenge();
});
populateChallenges();
$("classSelect").value = activeClass;
updateTaskUrl();
$("classSelect").addEventListener("change", (e) => {
    if (e.target.value === "10Д") {
        window.location.href = "/sql";
        return;
    }
    saveDraft();
    activeClass = e.target.value;
    localStorage.setItem("codequest-active-class", activeClass);
    challenges = challengeSets[activeClass];
    activeChallenge = 0;
    updateTaskUrl();
    state = loadState();
    populateChallenges();
    renderChallenge();
    render();
    syncProgress();
});
$("authForm").addEventListener("submit", (e) => {
    e.preventDefault();
    authenticate("login");
});
$("registerButton").addEventListener("click", () => authenticate("register"));
$("logoutBtn").addEventListener("click", logout);
$("code").addEventListener("input", () => {
    saveDraft();
    $("numbers").textContent = Array.from({ length: Math.max(5, $("code").value.split("\n").length) }, (_, i) => i + 1).join("\n");
});
window.addEventListener("pagehide", saveDraft);
window.addEventListener("beforeunload", saveDraft);
$("code").addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
        e.preventDefault();
        runCode();
    }
    if (e.key === "Tab") {
        e.preventDefault();
        const t = e.target, a = t.selectionStart, b = t.selectionEnd;
        t.value = t.value.substring(0, a) + "    " + t.value.substring(b);
        t.selectionStart = t.selectionEnd = a + 4;
        t.dispatchEvent(new Event("input"));
    }
});
$("run").onclick = runCode;
async function runCode() {
    if (running)
        return;
    running = true;
    const btn = $("run"), out = $("output"), challenge = challenges[activeChallenge], source = $("code").value;
    let captured = "", stderr = "", correct = false;
    btn.disabled = true;
    btn.textContent = "Виконується…";
    out.className = "output";
    out.textContent = "Запускаємо Python…";
    try {
        if (!pyodide) {
            if (!window.loadPyodide)
                throw Error("Не вдалося завантажити Python. Перевірте інтернет-з’єднання й спробуйте ще раз.");
            pyodide = await loadPyodide();
        }
        pyodide.setStdout({
            batched: (s) => {
                captured += s + "\n";
                out.textContent = captured;
            },
        });
        pyodide.setStderr({
            batched: (s) => {
                stderr += s;
                out.textContent = stderr;
                out.classList.add("bad");
            },
        });
        out.textContent = "";
        await pyodide.runPythonAsync(source);
        const result = captured.trim();
        const variantsOk = result === challenge.expected
            ? await validateVariants(source, challenge)
            : false;
        if (stderr) {
            out.textContent = stderr;
            out.classList.add("bad");
        }
        else if (result === challenge.expected && !variantsOk) {
            out.textContent =
                "Результат збігається лише для початкових чисел. Використайте змінні та формулу з умови — програма перевіряється також на інших значеннях.";
            out.classList.add("bad");
        }
        else if (result === challenge.expected) {
            correct = true;
            out.textContent = "✓  " + result + "\n\nЧудово! Відповідь правильна.";
            out.classList.add("ok");
            if (!authUser) {
                out.textContent += "\n\nУвійдіть у свій профіль, щоб отримати бали.";
            }
            else if (!state.completedIds.includes(activeChallenge)) {
                state.completedIds.push(activeChallenge);
                state.score += 50;
                save();
                render();
                submitScore();
                syncProgress();
                toast("Завдання виконано! Ви заробили 50 балів 🎉");
            }
        }
        else {
            out.textContent =
                (result || "Програму завершено без результату.") +
                    "\n\nЩе не зовсім — перевірте відповідь і спробуйте ще раз.";
            out.classList.add("bad");
        }
    }
    catch (err) {
        out.textContent = "Помилка: " + (err.message || String(err));
        out.classList.add("bad");
    }
    finally {
        await saveSubmission(source, out.textContent, correct);
        running = false;
        btn.disabled = false;
        btn.innerHTML = "▶ &nbsp; Запустити код";
    }
}
function makeVariantCode(source, inputs) {
    let variant = source;
    for (const [name, value] of Object.entries(inputs)) {
        const pattern = new RegExp("^(\\s*" + name + "\\s*=\\s*)[^\\n#]+", "m");
        if (!pattern.test(variant))
            return null;
        variant = variant.replace(pattern, (_, prefix) => prefix + JSON.stringify(value));
    }
    return variant;
}
async function validateVariants(source, challenge) {
    if (!challenge.variants?.length)
        return true;
    for (const test of challenge.variants) {
        const code = makeVariantCode(source, test.inputs);
        if (code === null)
            return false;
        let output = "", error = "";
        pyodide.setStdout({ batched: (s) => (output += s + "\n") });
        pyodide.setStderr({ batched: (s) => (error += s) });
        try {
            await pyodide.runPythonAsync(code);
        }
        catch {
            return false;
        }
        if (error || output.trim() !== test.expected)
            return false;
    }
    return true;
}
async function saveSubmission(code, output, isCorrect) {
    if (!authUser)
        return;
    try {
        const response = await fetch("/api/submissions", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                class_name: activeClass,
                challenge_id: activeChallenge,
                code,
                output,
                is_correct: isCorrect,
            }),
        });
        if (!response.ok)
            throw Error();
    }
    catch {
        $("output").textContent +=
            "\n\nНе вдалося зберегти роботу для вчителя. Перевірте з’єднання та запустіть код ще раз.";
    }
}
async function submitScore() {
    try {
        const response = await fetch("/api/score", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                name: state.name,
                score: state.score,
                class_name: activeClass,
            }),
        });
        if (response.ok) {
            await renderLeaders();
            return;
        }
    }
    catch { }
    renderLeaders();
}
function toast(text) {
    const el = $("toast");
    el.textContent = text;
    el.classList.add("show");
    setTimeout(() => el.classList.remove("show"), 2800);
}
populateChallenges();
renderChallenge();
render();
checkSession();
export {};
