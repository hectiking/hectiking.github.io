const contactForm = document.querySelector(".contact-form");

if (contactForm) {
  const status = contactForm.querySelector(".form-status");
  const submitButton = contactForm.querySelector('button[type="submit"]');

  const setStatus = (message, isError = false) => {
    if (!status) return;
    status.textContent = message;
    status.classList.toggle("is-error", isError);
  };

  const showFallbackSuccess = () => {
    const params = new URLSearchParams(window.location.search);

    if (params.get("enviado") === "1") {
      setStatus("Mensaje enviado. Gracias por escribir.");
      window.history.replaceState(null, "", `${window.location.pathname}#contacto`);
    }
  };

  showFallbackSuccess();

  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    const originalLabel = submitButton ? submitButton.textContent : "";
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "Enviando…";
    }
    setStatus("Enviando mensaje…");

    try {
      const response = await fetch(contactForm.action, {
        method: "POST",
        body: new FormData(contactForm),
        headers: { Accept: "application/json" },
      });

      if (!response.ok) {
        throw new Error(`Formspree respondió con ${response.status}`);
      }

      contactForm.reset();
      setStatus("Mensaje enviado. Gracias por escribir.");
    } catch (error) {
      console.error(error);
      setStatus("No se pudo enviar el mensaje. Inténtalo de nuevo en unos minutos.", true);
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = originalLabel;
      }
    }
  });
}
