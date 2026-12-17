const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".site-nav");

if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Inquiry form: posts to Web3Forms, which emails the submission to the
// address registered for the access key in index.html.
const form = document.getElementById("contact-form");

if (form) {
  const feedback = form.querySelector(".form-feedback");
  const button = form.querySelector('button[type="submit"]');

  const show = (message, isError) => {
    feedback.textContent = message;
    feedback.classList.toggle("is-error", Boolean(isError));
  };

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    button.disabled = true;
    show("Sending…");

    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      const result = await response.json().catch(() => ({}));
      if (response.ok && result.success) {
        form.reset();
        show("Thanks for reaching out. I'll reply as soon as I can.");
      } else {
        show(result.message || "Sorry, your message didn't send. Please try again.", true);
      }
    } catch {
      show("Sorry, your message didn't send. Please check your connection and try again.", true);
    } finally {
      button.disabled = false;
    }
  });
}
