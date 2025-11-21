const html = document.documentElement;
const btn = document.querySelector("#darkmodebutton");
const savedTheme = localStorage.getItem("theme");
if (
  savedTheme === "dark" ||
  (!savedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches)
) {
  html.classList.add("dark");
}

function updateButtonText() {
  if (html.classList.contains("dark")) {
    btn.textContent = "Light Mode";
    btn.setAttribute("aria-pressed", "true");
  } else {
    btn.textContent = "Dark Mode";
    btn.setAttribute("aria-pressed", "false");
  }
}

function toggleTheme() {
  html.classList.toggle("dark");
  localStorage.setItem(
    "theme",
    html.classList.contains("dark") ? "dark" : "light"
  );
  updateButtonText();
}

btn.addEventListener("click", toggleTheme);
updateButtonText();
