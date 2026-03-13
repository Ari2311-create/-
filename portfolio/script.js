function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({
        behavior: "smooth"
    });
}

// Заглушка под LeetCode API
setTimeout(() => {
    document.getElementById("lc-status").innerText =
        "Статистика LeetCode будет подключена автоматически";
}, 1200);
async function loadLeetCodeStats() {
    try {
        const response = await fetch(
            "https://leetcode-stats-api.herokuapp.com/Ari_21"
        );
        const data = await response.json();

        document.getElementById("lc-total").textContent = data.totalSolved;
        document.getElementById("lc-easy").textContent = data.easySolved;
        document.getElementById("lc-medium").textContent = data.mediumSolved;
        document.getElementById("lc-hard").textContent = data.hardSolved;
    } catch (error) {
        console.error("Ошибка загрузки LeetCode:", error);
    }
}

loadLeetCodeStats();