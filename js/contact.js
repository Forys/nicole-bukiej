const form = document.querySelector(".kontakt-form");
const submit = form.querySelector('button[type="submit"]');

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const { name, email, message } = form.elements;
  const body = [
    `Imię i nazwisko: ${name.value.trim()}`,
    `Adres e-mail: ${email.value.trim()}`,
    "",
    message.value.trim().replace(/\r?\n/g, "\r\n")
  ].join("\r\n");
  const subject = encodeURIComponent(form.dataset.subject);

  window.location.href = `${form.action}?subject=${subject}&body=${encodeURIComponent(body)}`;
});

submit.disabled = false;
