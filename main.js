const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".primary-nav");
if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }),
  );
}
const contact = document.querySelector("#contact-form");
if (contact) {
  contact.addEventListener("submit", (e) => {
    e.preventDefault();
    const status = contact.querySelector(".form-status");
    if (!contact.checkValidity()) {
      status.textContent = "Please complete all required fields correctly.";
      contact.reportValidity();
      return;
    }
    status.textContent =
      "Thank you.";
    contact.reset();
  });
}
