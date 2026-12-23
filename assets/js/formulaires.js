/*
 * Gestion des formulaires du site (site statique : aucune donnée n'est envoyée à un serveur).
 * Tout <form data-message="..."> est vérifié par le navigateur (champs "required", format email…),
 * puis le message de confirmation s'affiche sous le formulaire et les champs sont vidés.
 * Avec data-message-position="inside", le message est placé à l'intérieur du formulaire
 * (à la fin), pour les mises en page où l'extérieur du formulaire n'a pas de place prévue.
 */
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("form[data-message]").forEach((form) => {
    const message = document.createElement("p");
    message.className = "form-message";
    message.setAttribute("role", "status");
    message.hidden = true;
    if (form.dataset.messagePosition === "inside") {
      form.append(message);
    } else {
      form.after(message);
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      message.textContent = form.dataset.message;
      message.hidden = false;
      form.reset();
    });
  });
});
