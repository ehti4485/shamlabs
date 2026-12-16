'use strict';
const toggle = (el) => el.classList.toggle("active");
const sidebar = document.querySelector("[data-sidebar]");
document.querySelector("[data-sidebar-btn]").addEventListener("click", () => toggle(sidebar));

// project filter
const select = document.querySelector("[data-select]");
const selectValue = document.querySelector("[data-selecct-value]");
const filterBtns = document.querySelectorAll("[data-filter-btn]");
const items = document.querySelectorAll("[data-filter-item]");
const filter = (v) => items.forEach((it) => it.classList.toggle("active", v === "all" || v === it.dataset.category));
select.addEventListener("click", () => toggle(select));
document.querySelectorAll("[data-select-item]").forEach((b) => b.addEventListener("click", () => {
  selectValue.innerText = b.innerText; toggle(select); filter(b.innerText.toLowerCase());
}));
let last = filterBtns[0];
filterBtns.forEach((b) => b.addEventListener("click", () => {
  selectValue.innerText = b.innerText; filter(b.innerText.toLowerCase());
  last.classList.remove("active"); b.classList.add("active"); last = b;
}));

// page navigation
const navLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");
const show = (name) => {
  pages.forEach((p, i) => {
    const on = p.dataset.page === name;
    p.classList.toggle("active", on); navLinks[i].classList.toggle("active", on);
  });
  window.scrollTo(0, 0);
};
navLinks.forEach((l) => l.addEventListener("click", () => show(l.innerText.toLowerCase())));
document.querySelectorAll("[data-goto]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); show(a.dataset.goto); }));

// contact form (Formspree)
const form = document.querySelector("[data-form]");
if (form) {
  const btn = form.querySelector("[data-form-btn]");
  const status = form.querySelector("[data-form-status]");
  form.addEventListener("input", () => { btn.disabled = !form.checkValidity(); });
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    btn.disabled = true; status.className = "form-status"; status.textContent = "Sending…";
    try {
      const r = await fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      if (!r.ok) throw new Error("failed");
      form.reset(); status.classList.add("ok"); status.textContent = "Thanks! Your message was sent.";
    } catch (err) {
      status.classList.add("err"); status.textContent = "Something went wrong. Please try again or message me on LinkedIn.";
      btn.disabled = !form.checkValidity();
    }
  });
}
