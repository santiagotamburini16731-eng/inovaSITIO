let usuarioLogueado = false;

document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");
  const cerrarSesionBtn = document.getElementById("cerrarSesion");
  const preguntaForm = document.getElementById("formPregunta");
  const preguntasContainer = document.getElementById("preguntas");

  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const usuario = document.getElementById("usuarioLogin").value.trim();
    const clave = document.getElementById("claveLogin").value.trim();

    if (usuario === "admin" && clave === "1234") {
      usuarioLogueado = true;
      preguntasContainer.style.display = "block";
      cerrarSesionBtn.style.display = "inline";
      alert("Inicio de sesión exitoso");
    } else {
      alert("Usuario o contraseña incorrectos");
    }
  });

  cerrarSesionBtn.addEventListener("click", () => {
    usuarioLogueado = false;
    preguntasContainer.style.display = "none";
    cerrarSesionBtn.style.display = "none";
    alert("Sesión cerrada");
  });

  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Registro exitoso. Iniciá sesión como 'admin' con clave '1234'.");
  });

  preguntaForm.addEventListener("submit", function (e) {
    e.preventDefault();

    if (!usuarioLogueado) {
      alert("Iniciá sesión para enviar preguntas.");
      return;
    }

    const texto = document.getElementById("preguntaTexto").value.trim();
    if (texto !== "") {
      const lista = document.getElementById("preguntasRealizadas");
      const item = document.createElement("li");

      item.innerHTML = `
        <p><strong>Pregunta:</strong> ${texto}</p>
        <div class="respuesta-form">
          <input type="text" placeholder="Responder..." class="respuesta-input" />
          <button class="btn-responder">Responder</button>
        </div>
        <p class="respuesta-texto" style="display:none;">
          <strong>Respuesta:</strong> <span></span>
        </p>
      `;

      lista.appendChild(item);
      document.getElementById("preguntaTexto").value = "";
      alert("Pregunta enviada. ¡Gracias!");
    }
  });

  document.addEventListener("click", function (e) {
    if (e.target && e.target.classList.contains("btn-responder")) {
      const li = e.target.closest("li");
      const input = li.querySelector(".respuesta-input");
      const respuesta = input.value.trim();

      if (respuesta !== "") {
        li.querySelector(".respuesta-texto span").textContent = respuesta;
        li.querySelector(".respuesta-texto").style.display = "block";
        li.querySelector(".respuesta-form").style.display = "none";
      }
    }
  });
});
