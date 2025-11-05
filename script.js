const themeButton = document.getElementById("theme-btn");
const body = document.body;
themeButton.addEventListener("click", () => {
  body.classList.toggle("dark-theme");
});
