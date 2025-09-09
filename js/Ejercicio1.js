const comenzarBtn = document.getElementById("comenzarBtn");
const enviarBtn = document.getElementById("enviarBtn");
const numeroUsuario = document.getElementById("numeroUsuario");
const alerta = document.getElementById("alerta");
const juego = document.getElementById("juego");

let numeroMagico = null;

function mostrarAlerta(mensaje) {
  alerta.innerHTML = `
    <div class="alert alert-otroColor alert-dismissible fade show" role="alert">
      ${mensaje}
      <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    </div>
  `;
}

comenzarBtn.addEventListener("click", () => {
  numeroMagico = Math.floor(Math.random() * 100) + 1;
  mostrarAlerta(
    "¡El juego ha comenzado! Ingresa un número entre 1 y 100.",
    "primary"
  );
  juego.classList.remove("d-none");
  numeroUsuario.value = "";
  numeroUsuario.focus();
});

enviarBtn.addEventListener("click", () => {
  const valor = parseInt(numeroUsuario.value);

  if (isNaN(valor)) {
    mostrarAlerta("Por favor, ingresa un número válido.", "warning");
    return;
  }

  if (valor === numeroMagico) {
    mostrarAlerta(
      `🎉 ¡Felicidades! Adivinaste el número mágico: ${numeroMagico} 🎯`,
      "success"
    );
    juego.classList.add("d-none");
  } else if (valor > numeroMagico) {
    mostrarAlerta("El número mágico es menor. 🔽", "danger");
  } else {
    mostrarAlerta("El número mágico es mayor. 🔼", "danger");
  }

  numeroUsuario.value = "";
  numeroUsuario.focus();
});
