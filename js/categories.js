document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".toggle").forEach(toggle => {
    const li = toggle.parentElement;
    if (li.querySelector("ul")) {
      toggle.addEventListener("click", function () {
        li.classList.toggle("collapsed");
        toggle.textContent = li.classList.contains("collapsed") ? "▶" : "▼";
      });
      toggle.textContent = "▼";
    }
  });
});
