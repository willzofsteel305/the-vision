const MIN_HUMAN_TIME_MS = 2500;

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

function buildEmailBody(fields) {
  return [
    `Name: ${fields.name}`,
    `Reply email: ${fields.email}`,
    "",
    "Message:",
    fields.message.trim(),
  ].join("\n");
}

function buildGmailUrl(fields) {
  const gmailBase = "https://mail.google.com/mail/?view=cm&fs=1";
  const params = new URLSearchParams({
    to: fields.recipient,
    su: "Message for The Vision Pharmacy",
    body: buildEmailBody(fields),
  });

  return `${gmailBase}&${params.toString()}`;
}

function buildMailtoUrl(fields) {
  const params = new URLSearchParams({
    subject: "Message for The Vision Pharmacy",
    body: buildEmailBody(fields),
  });

  return `mailto:${encodeURIComponent(fields.recipient)}?${params.toString()}`;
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

  form.addEventListener("submit", (event) => {
    event.preventDefault();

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
      name: form.elements.name.value.trim(),
      email: form.elements.email.value.trim(),
      recipient: form.elements.recipient.value,
      message: form.elements.message.value.trim(),
    };

    try {
      const gmailUrl = buildGmailUrl(fields);
      const directMailtoUrl = buildMailtoUrl(fields);
      const popup = window.open(gmailUrl, "_blank");

      if (popup) {
        popup.opener = null;
        setFormStatus(
          status,
          "A Gmail draft is ready. Review it and click Send. You can also use either email address listed on this page.",
          "success"
        );
        return;
      }

      window.location.href = directMailtoUrl;
      setFormStatus(
        status,
        "A direct email draft is opening. Review it and click Send.",
        "success"
      );
    } catch (error) {
      console.error("Failed to open email client", error);
      setFormStatus(
        status,
        "Could not open a draft automatically. Please use either email address listed on this page.",
        "error"
      );
    }
  });
}

document.addEventListener("DOMContentLoaded", initContactForm);
