const darkBtn = document.getElementById("dark-theme-button");
const lightBtn = document.getElementById("light-theme-button");

darkBtn.addEventListener("click", function () {
    document.body.classList.remove("light-mode");
    document.body.classList.add("dark-mode");
});

lightBtn.addEventListener("click", function () {
    document.body.classList.remove("dark-mode");
    document.body.classList.add("light-mode");
});
lightBtn.style.display = "none";

function toggleTheme(theme) {
    if (theme === "dark") {
        document.body.style.backgroundColor = "black";
        document.body.style.color = "white";

        darkBtn.style.display = "none";
        lightBtn.style.display = "block";
    } else {
        document.body.style.backgroundColor = "white";
        document.body.style.color = "black";

        lightBtn.style.display = "none";
        darkBtn.style.display = "block";
    }
}

darkBtn.addEventListener("click", () => toggleTheme("dark"));
lightBtn.addEventListener("click", () => toggleTheme("light"));