const form = document.querySelector("[data-auth-form]");

if (form) {
  const message = form.querySelector(".form-message");
  const type = form.dataset.authForm;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    message.textContent = "";
    message.className = "form-message";

    const data = Object.fromEntries(new FormData(form).entries());
    const submitButton = form.querySelector('button[type="submit"]');
    submitButton.disabled = true;

    try {
      const response = await fetch(`/api/auth/${type}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Something went wrong. Please try again.");
      }

      message.textContent = result.message;
      message.classList.add("success");
      window.setTimeout(() => {
        window.location.assign("/");
      }, 650);
    } catch (error) {
      message.textContent = error.message;
      message.classList.add("error");
    } finally {
      submitButton.disabled = false;
    }
  });
}
