function abrirVent() {
  document.getElementById("desplegable").style.display = "block";
}

function cerrarVent() {
  document.getElementById("desplegable").style.display = "none";
}

const menuDesplegable = document.getElementById("desplegable");
const btnAbrirMenu = document.getElementById("abrirMenu");

function menuEstaAbierto() {
  return window.getComputedStyle(menuDesplegable).display !== "none";
}

// 1. Cerrar al presionar la tecla Escape
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menuEstaAbierto()) {
    cerrarVent();
  }
});

// 2. Cerrar al hacer clic fuera del menú
document.addEventListener("click", (e) => {
  if (!menuEstaAbierto()) return;

  const clicDentroDelMenu = menuDesplegable.contains(e.target);
  const clicEnBotonAbrir = btnAbrirMenu && btnAbrirMenu.contains(e.target);

  if (!clicDentroDelMenu && !clicEnBotonAbrir) {
    cerrarVent();
  }
});

const enlacesMenu = document.querySelectorAll("#desplegable .listas a");

enlacesMenu.forEach((enlace) => {
  enlace.addEventListener("click", () => {
    cerrarVent();
  });
});

//Tema oscuro
const btnTema = document.getElementById("btn-tema");
const icono = btnTema.querySelector("i");
const logoCabecera = document.querySelector(".logo img");

function actualizarTema(esOscuro) {
  icono.classList.toggle("fa-moon", !esOscuro);
  icono.classList.toggle("fa-sun", esOscuro);
  btnTema.setAttribute(
    "aria-label",
    esOscuro ? "Cambiar a modo claro" : "Cambiar a modo oscuro",
  );
  if (logoCabecera) {
    logoCabecera.src = esOscuro
      ? "img/ejdev_logo_blanco.svg"
      : "img/ejdev_logo.svg";
  }
}

const temaGuardado = localStorage.getItem("tema") === "oscuro";
document.body.classList.toggle("modo-oscuro", temaGuardado);
actualizarTema(temaGuardado);

btnTema.addEventListener("click", (e) => {
  e.preventDefault();
  const esOscuro = document.body.classList.toggle("modo-oscuro");
  actualizarTema(esOscuro);
  localStorage.setItem("tema", esOscuro ? "oscuro" : "claro");
});

// Botón de WhatsApp con mensaje prellenado
const btnWhatsapp = document.querySelector(".btn-whatsapp");

if (btnWhatsapp) {
  const telefono = "51962755374";
  const mensaje = "Hola, quiero contactarme para un diseño y/o una web";
  const urlWhatsapp = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;

  btnWhatsapp.href = urlWhatsapp;
  btnWhatsapp.target = "_blank";
  btnWhatsapp.rel = "noopener noreferrer";
}

//envio de correo por suscripción

// Envío de correo por suscripción con Formspree
const formSuscripcion = document.getElementById("form-suscripcion");
const estadoSuscripcion = document.getElementById("estado-suscripcion");

if (formSuscripcion && estadoSuscripcion) {
  const btnEnviar = formSuscripcion.querySelector('button[type="submit"]');
  const tiempoCarga = Date.now();
  let ultimoEnvio = 0;

  formSuscripcion.addEventListener("submit", async (e) => {
    e.preventDefault();

    const datos = new FormData(formSuscripcion);
    const correo = String(datos.get("email") || "").trim();
    const trampa = String(datos.get("_gotcha") || "");

    if (trampa !== "") return;

    const ahora = Date.now();
    if (ahora - tiempoCarga < 3000) {
      estadoSuscripcion.textContent = "Espera un momento e inténtalo de nuevo.";
      return;
    }

    if (ahora - ultimoEnvio < 15000) {
      estadoSuscripcion.textContent = "Espera unos segundos antes de reenviar.";
      return;
    }

    if (!correo || correo.length > 254) {
      estadoSuscripcion.textContent = "Ingresa un correo válido.";
      return;
    }

    estadoSuscripcion.textContent = "Enviando...";
    if (btnEnviar) btnEnviar.disabled = true;

    try {
      const respuesta = await fetch(formSuscripcion.action, {
        method: "POST",
        body: datos,
        headers: { Accept: "application/json" },
      });

      if (respuesta.ok) {
        ultimoEnvio = Date.now();
        estadoSuscripcion.textContent = "¡Gracias por suscribirte!";
        formSuscripcion.reset();
      } else {
        estadoSuscripcion.textContent =
          "Revisa tu correo e inténtalo de nuevo.";
      }
    } catch {
      estadoSuscripcion.textContent = "Error de conexión. Inténtalo más tarde.";
    } finally {
      if (btnEnviar) btnEnviar.disabled = false;
    }
  });
}
