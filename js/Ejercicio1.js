const comenzarBtn = document.getElementById("comenzarBtn");
const enviarBtn = document.getElementById("enviarBtn");
const numeroUsuario = document.getElementById("numeroUsuario");
const alerta = document.getElementById("alerta");
const juego = document.getElementById("juego");

let numeroMagico = null;

// Función para mostrar alertas dinámicas
function mostrarAlerta(mensaje, tipo) {
  alerta.innerHTML = `
    <div class="alert alert-${tipo} alert-dismissible fade show" role="alert">
      ${mensaje}
      <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    </div>
  `;
}

// Comenzar el juego
comenzarBtn.addEventListener("click", () => {
  numeroMagico = Math.floor(Math.random() * 100) + 1; // número entre 1 y 100
  mostrarAlerta(
    "¡El juego ha comenzado! Ingresa un número entre 1 y 100.",
    "primary"
  );
  juego.classList.remove("d-none");
  numeroUsuario.value = "";
  numeroUsuario.focus();
});

// Verificar número ingresado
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
