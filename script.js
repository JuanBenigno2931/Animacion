// Corazones que siguen el mouse
document.addEventListener("mousemove", (e) => {
  const container = document.getElementById("corazones-container");
  const corazon = document.createElement("div");
  corazon.className = "corazon";
  corazon.style.left = `${e.pageX}px`;
  corazon.style.top = `${e.pageY}px`;
  container.appendChild(corazon);

  setTimeout(() => {
    corazon.remove();
  }, 1500);
});

// Mostrar mensaje abajo
function respuesta(dijoQueSi) {
  const mensaje = document.getElementById("respuesta");

  if (dijoQueSi) {
    mensaje.innerText = "¡Siii! 💘 Me haces el más feliz del mundo 🌹✨";
  } else {
    mensaje.innerText = "Oh... 😢 Tal vez en otra vida.";
  }

  mensaje.style.display = "block";

  // Ocultar mensaje después de 5 segundos
  setTimeout(() => {
    mensaje.style.display = "none";
  }, 5000);
}

