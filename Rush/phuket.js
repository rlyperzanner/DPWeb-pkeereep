const themeButton = document.getElementById("theme");
themeButton.addEventListener("click", function () {
    const isDark = document.body.classList.toggle("dark");
    themeButton.textContent = isDark ? "Light mode" : "Dark mode";
});

const filterButtons = document.querySelectorAll(".filters button");
const cards = document.querySelectorAll("article");

filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const type = button.dataset.type;
        filterButtons.forEach(function (b) { b.classList.remove("active"); });
        button.classList.add("active");
        cards.forEach(function (card) {
            card.classList.toggle("hidden", type !== "all" && card.dataset.type !== type);
        });
    });
});