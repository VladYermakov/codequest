const $ = (id) => document.getElementById(id);
const availableClasses = ["8В", "9А", "9Г", "10Д"];
const requestedClass = new URLSearchParams(window.location.search).get("class");
if (availableClasses.includes(requestedClass))
    $("classSelect").value = requestedClass;
async function request(url, options = {}) {
    const response = await fetch(url, options);
    const data = await response.json().catch(() => ({}));
    if (!response.ok)
        throw Error(data.error || "Не вдалося виконати запит.");
    return data;
}
function showError(id, message) {
    $(id).textContent = message || "";
}
function showApp() {
    $("login").hidden = true;
    $("app").hidden = false;
    $("logout").hidden = false;
    loadProgress();
}
function showLogin() {
    $("login").hidden = false;
    $("app").hidden = true;
    $("logout").hidden = true;
}
async function checkSession() {
    try {
        await request("/api/teacher/progress?class_name=" +
            encodeURIComponent($("classSelect").value));
        showApp();
    }
    catch {
        showLogin();
    }
}
function formatCompletionTime(value) {
    if (!value)
        return "Час не збережено";
    const date = new Date(value.endsWith("Z") ? value : value + "Z");
    return new Intl.DateTimeFormat("uk-UA", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    }).format(date);
}
function render(data) {
    const students = data.students || [];
    const totalDone = students.reduce((sum, s) => sum + s.completed_count, 0);
    $("summary").innerHTML =
        `<div class="stat"><strong>${students.length}</strong><span>учнів із прогресом</span></div><div class="stat"><strong>${totalDone}</strong><span>виконаних задач</span></div><div class="stat"><strong>${students.reduce((sum, s) => sum + s.score, 0)}</strong><span>балів у класі</span></div>`;
    const root = $("students");
    root.replaceChildren();
    if (!students.length) {
        const empty = document.createElement("div");
        empty.className = "panel empty";
        empty.textContent =
            data.class_name === "10Д"
                ? "Учні з’являться тут після виконання першої SQL-задачі."
                : "Учні з’являться після першого збереженого прогресу або запуску коду.";
        root.append(empty);
        return;
    }
    for (const student of students) {
        const card = document.createElement("article");
        card.className = "student";
        const head = document.createElement("div");
        head.className = "student-head";
        const identity = document.createElement("div");
        const name = document.createElement("div");
        name.className = "student-name";
        name.textContent = student.username;
        const meta = document.createElement("div");
        meta.className = "student-meta";
        meta.textContent = `Виконано ${student.completed_count} із ${data.total_tasks} задач`;
        identity.append(name, meta);
        const score = document.createElement("div");
        score.className = "student-score";
        score.textContent = `${student.score} балів`;
        head.append(identity, score);
        const bar = document.createElement("div");
        bar.className = "bar";
        const fill = document.createElement("span");
        fill.style.width = `${Math.round((student.completed_count / data.total_tasks) * 100)}%`;
        bar.append(fill);
        const tasks = document.createElement("div");
        tasks.className = "task-list";
        const completedById = new Map(student.completed_tasks.map((task) => [
            task.challenge_id,
            task.completed_at,
        ]));
        for (let i = 0; i < data.total_tasks; i++) {
            const chip = document.createElement("div");
            const done = completedById.has(i);
            chip.className = "task-chip" + (done ? " done" : "");
            const number = document.createElement("strong");
            number.textContent = `${done ? "✓" : "○"} ${String(i + 1).padStart(2, "0")}`;
            chip.append(number);
            if (done) {
                const time = document.createElement("small");
                time.className = "task-time";
                time.textContent = formatCompletionTime(completedById.get(i));
                chip.append(time);
            }
            chip.title = done
                ? `Задача ${i + 1} виконана: ${formatCompletionTime(completedById.get(i))}`
                : `Задача ${i + 1}: ще не виконана`;
            tasks.append(chip);
        }
        card.append(head, bar, tasks);
        root.append(card);
    }
}
async function loadProgress() {
    showError("pageError", "");
    try {
        render(await request("/api/teacher/progress?class_name=" +
            encodeURIComponent($("classSelect").value)));
    }
    catch (e) {
        showError("pageError", e.message);
        if (e.message.includes("вхід"))
            showLogin();
    }
}
$("loginForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    showError("loginError", "");
    try {
        await request("/api/teacher/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                username: $("username").value,
                password: $("password").value,
            }),
        });
        $("password").value = "";
        showApp();
    }
    catch (e) {
        showError("loginError", e.message);
    }
});
$("refresh").onclick = loadProgress;
$("classSelect").onchange = () => {
    const url = new URL(window.location.href);
    url.searchParams.set("class", $("classSelect").value);
    window.history.replaceState(null, "", url);
    loadProgress();
};
$("logout").onclick = async () => {
    await request("/api/teacher/logout", { method: "POST" });
    showLogin();
};
checkSession();
export {};
