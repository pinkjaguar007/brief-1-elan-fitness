// The site is static, so the form only shows a confirmation message.
const form = document.getElementById("contact-form");
const message = document.getElementById("form-message");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const prenom = document.getElementById("prenom").value.trim();

    message.textContent = "Merci " + prenom + ", votre message a bien été envoyé. Nous vous répondrons rapidement.";
    form.reset();
});
