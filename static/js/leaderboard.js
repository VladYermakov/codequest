const $ = (id) => document.getElementById(id);
const classes = ["8В", "9А", "9Г", "10Д"];
const params = new URLSearchParams(location.search);
let activeClass = classes.includes(params.get("class"))
    ? params.get("class")
    : "8В";
let currentUsername = "";
const entriesRoot = document.getElementById("entries");
const safe = (value) => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
function updatePage() {
    const params = new URLSearchParams(location.search);
    params.set("class", activeClass);
    history.replaceState(null, "", "?" + params.toString());
    document
        .querySelectorAll(".class-btn")
        .forEach((button) => button.classList.toggle("active", button.dataset.class === activeClass));
    document.getElementById("boardTitle").textContent =
        "🏆 " + activeClass + (activeClass === "10Д" ? " · SQL" : "");
    document.getElementById("backLink").href =
        activeClass === "10Д"
            ? "/sql"
            : "/v2?class=" + encodeURIComponent(activeClass);
    loadEntries();
}
async function loadEntries() {
    entriesRoot.innerHTML = '<div class="status">Завантажуємо таблицю…</div>';
    document.getElementById("entryCount").textContent = "";
    try {
        const endpoint = activeClass === "10Д"
            ? "/api/sql/leaderboard"
            : "/api/leaderboard?class_name=" + encodeURIComponent(activeClass);
        const response = await fetch(endpoint);
        if (!response.ok)
            throw new Error("Не вдалося завантажити таблицю. Спробуйте оновити сторінку.");
        const entries = await response.json();
        document.getElementById("entryCount").textContent =
            entries.length + " " + (entries.length === 1 ? "учень" : "учнів");
        if (!entries.length) {
            entriesRoot.innerHTML =
                '<div class="empty">У цьому класі поки немає збережених результатів.</div>';
            return;
        }
        let previousScore = null, place = 0;
        entriesRoot.innerHTML = entries
            .map((entry, index) => {
            const score = Number(entry.score || 0);
            if (index === 0 || score !== previousScore)
                place = index + 1;
            previousScore = score;
            return ('<article class="entry"><span class="rank">' +
                String(place).padStart(2, "0") +
                '</span><span class="name">' +
                safe(entry.name) +
                (entry.name === currentUsername
                    ? '<span class="you">це ви</span>'
                    : "") +
                '</span><span class="score">' +
                score +
                " <small>балів</small></span></article>");
        })
            .join("");
    }
    catch (error) {
        entriesRoot.innerHTML =
            '<div class="status">' + safe(error.message) + "</div>";
    }
}
document.querySelectorAll(".class-btn").forEach((button) => button.addEventListener("click", () => {
    activeClass = button.dataset.class || "8В";
    updatePage();
}));
fetch("/api/me")
    .then((response) => (response.ok ? response.json() : null))
    .then((user) => {
    if (user)
        currentUsername = user.username;
    loadEntries();
})
    .catch(() => { });
updatePage();
export {};
