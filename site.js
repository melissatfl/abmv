const toggle = document.querySelector(".toggle");
const menu = document.querySelector("#menu");

function setMenu(open) {
  toggle.setAttribute("aria-expanded", String(open));
  menu.classList.toggle("open", open);
}

toggle.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
document.addEventListener("click", event => {
  if (!toggle.contains(event.target)) setMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.classList.contains("open")) {
    setMenu(false);
    toggle.focus();
  }
});

const form = document.querySelector("#quote");
form.addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(form);
  const body = [
    "Hola, me gustaría solicitar una cotización.",
    "",
    "Nombre: " + data.get("nombre"),
    "Ubicación: " + data.get("ubicacion"),
    "Proyecto: " + data.get("proyecto")
  ].join("\r\n");
  window.location.href = form.action + "?subject=Solicitud%20de%20cotizaci%C3%B3n&body=" + encodeURIComponent(body);
});
