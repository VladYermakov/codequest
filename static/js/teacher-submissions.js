const $ = (id) => document.getElementById(id);
function showError(id, message) {
    $(id).textContent = message || "";
}
async function request(url, options = {}) {
    const response = await fetch(url, options);
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
        throw new Error(data.error || "Не вдалося виконати запит.");
    }
    return data;
}
function showApp() {
    $("login").hidden = true;
    $("app").hidden = false;
    loadSubmissions();
}
function showLogin() {
    $("login").hidden = false;
    $("app").hidden = true;
}
async function checkSession() {
    try {
        await request("/api/teacher/submissions?class_name=" +
            encodeURIComponent($("classSelect").value));
        showApp();
    }
    catch {
        showLogin();
    }
}
function groupByStudent(records) {
    const groups = new Map();
    for (const record of records) {
        if (!groups.has(record.username)) {
            groups.set(record.username, []);
        }
        groups.get(record.username).push(record);
    }
    return [...groups.entries()].sort(([firstName], [secondName]) => firstName.localeCompare(secondName, "uk"));
}
function render(records) {
    const root = $("submissions");
    root.replaceChildren();
    if (!records.length) {
        const empty = document.createElement("div");
        empty.className = "panel empty";
        empty.textContent = "Для цього класу поки немає запущених робіт.";
        root.append(empty);
        return;
    }
    for (const [username, studentRecords] of groupByStudent(records)) {
        const studentGroup = document.createElement("details");
        studentGroup.className = "student-group";
        const summary = document.createElement("summary");
        const studentName = document.createElement("span");
        studentName.className = "student-name";
        studentName.textContent = username;
        const taskCount = document.createElement("span");
        taskCount.className = "student-count";
        taskCount.textContent = `${studentRecords.length} ${studentRecords.length === 1 ? "робота" : "робіт"}`;
        summary.append(studentName, taskCount);
        const studentWork = document.createElement("div");
        studentWork.className = "student-work";
        studentRecords.sort((first, second) => first.challenge_id - second.challenge_id);
        for (const record of studentRecords) {
            studentWork.append(renderSubmission(record));
        }
        studentGroup.append(summary, studentWork);
        root.append(studentGroup);
    }
}
function renderSubmission(row) {
    const card = document.createElement("article");
    card.className = "submission";
    const header = document.createElement("div");
    header.className = "grid";
    const details = document.createElement("div");
    const title = document.createElement("h2");
    title.textContent = `Завдання ${String(row.challenge_id + 1).padStart(2, "0")}`;
    const meta = document.createElement("p");
    meta.className = "meta";
    meta.textContent = `Останній запуск: ${new Date(row.updated_at + "Z").toLocaleString("uk-UA")}`;
    const result = document.createElement("span");
    result.className = "badge " + (row.is_correct ? "ok" : "bad");
    result.textContent = row.is_correct
        ? "Відповідь зарахована"
        : "Відповідь не збігається";
    details.append(title, meta, result);
    const gradeBox = document.createElement("div");
    gradeBox.className = "gradebox";
    const label = document.createElement("label");
    label.textContent = "Оцінка (1–12)";
    const input = document.createElement("input");
    input.className = "grade";
    input.type = "number";
    input.min = "1";
    input.max = "12";
    input.placeholder = "—";
    input.value = row.grade ?? "";
    input.setAttribute("aria-label", `Оцінка для ${row.username}, завдання ${row.challenge_id + 1}`);
    const save = document.createElement("button");
    save.className = "button";
    save.textContent = "Зберегти";
    save.addEventListener("click", () => saveGrade(row.id, input, save));
    gradeBox.append(label, input, save);
    header.append(details, gradeBox);
    const codeLabel = document.createElement("h3");
    codeLabel.textContent = "Код";
    const code = document.createElement("pre");
    code.className = "code";
    code.textContent = row.code;
    const outputLabel = document.createElement("h3");
    outputLabel.textContent = "Результат запуску";
    const output = document.createElement("pre");
    output.className = "output";
    output.textContent = row.output || "(порожній результат)";
    card.append(header, codeLabel, code, outputLabel, output);
    return card;
}
async function saveGrade(submissionId, input, button) {
    button.disabled = true;
    try {
        await request("/api/teacher/grade", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                submission_id: submissionId,
                grade: input.value === "" ? null : Number(input.value),
            }),
        });
        showError("pageError", "Оцінку збережено.");
    }
    catch (error) {
        showError("pageError", error.message);
    }
    finally {
        button.disabled = false;
    }
}
async function loadSubmissions() {
    showError("pageError", "");
    try {
        const className = $("classSelect").value;
        const records = await request("/api/teacher/submissions?class_name=" + encodeURIComponent(className));
        render(records);
    }
    catch (error) {
        showError("pageError", error.message);
        if (error.message.includes("вхід"))
            showLogin();
    }
}
$("loginForm").addEventListener("submit", async (event) => {
    event.preventDefault();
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
    catch (error) {
        showError("loginError", error.message);
    }
});
$("refresh").addEventListener("click", loadSubmissions);
$("classSelect").addEventListener("change", loadSubmissions);
$("logout").addEventListener("click", async () => {
    await request("/api/teacher/logout", { method: "POST" });
    showLogin();
});
checkSession();
export {};
