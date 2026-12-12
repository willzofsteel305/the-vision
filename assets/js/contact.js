const MIN_HUMAN_TIME_MS = 2500;
const FORM_ENDPOINTS = {
  "willzofsteel305@gmail.com": "https://formspree.io/f/xaejelap",
  "psychomillz@proton.me": "https://formspree.io/f/xdezepyl",
};

function setFormStatus(statusNode, message, type = "info") {
  if (!statusNode) return;

  statusNode.textContent = message;
  statusNode.className = "form-status";

  if (type === "error") {
    statusNode.classList.add("form-status--error");
  }

  if (type === "success") {
    statusNode.classList.add("form-status--success");
  }
}

function initContactForm() {
  const form = document.querySelector("[data-contact-form]");
  if (!form) return;

  const status = form.querySelector("[data-form-status]");
  let createdAt = Date.now();

  form.addEventListener("input", () => {
    if (Date.now() - createdAt > MIN_HUMAN_TIME_MS) {
      setFormStatus(status, "", "info");
    }
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (form.getAttribute("aria-busy") === "true") return;

    const websiteTrap = form.elements.website?.value?.trim();
    if (websiteTrap) {
      setFormStatus(
        status,
        "Thanks — your message has been received.",
        "success"
      );
      form.reset();
      createdAt = Date.now();
      return;
    }

    if (Date.now() - createdAt < MIN_HUMAN_TIME_MS) {
      setFormStatus(
        status,
        "Please wait 2.5 seconds before submitting again.",
        "error"
      );
      return;
    }

    if (!form.checkValidity()) {
      setFormStatus(
        status,
        "Please complete the required fields before sending.",
        "error"
      );
      form.reportValidity();
      return;
    }

    const fields = {
      recipient: form.elements.recipient.value,
    };

    const endpoint = FORM_ENDPOINTS[fields.recipient];
    if (!endpoint) {
      setFormStatus(
        status,
        "Please choose a valid email address before sending.",
        "error"
      );
      return;
    }

    const submitButton = form.querySelector('button[type="submit"]');
    const originalButtonText = submitButton.textContent;
    submitButton.disabled = true;
    submitButton.textContent = "Sending…";
    form.setAttribute("aria-busy", "true");
    setFormStatus(status, "Sending your message…");

    try {
      const formData = new FormData(form);
      formData.set("_subject", "Message for The Vision Pharmacy");
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Formspree returned status ${response.status}`);
      }

      setFormStatus(
        status,
        "Your message has been sent. Thank you for getting in touch.",
        "success"
      );
      form.reset();
      createdAt = Date.now();
    } catch (error) {
      console.error("Failed to submit contact form", error);
      setFormStatus(
        status,
        "Your message could not be sent. Please try again or email us using the addresses listed on this page.",
        "error"
      );
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = originalButtonText;
      form.setAttribute("aria-busy", "false");
    }
  });
}

document.addEventListener("DOMContentLoaded", initContactForm);
