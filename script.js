// Guardar múltiples usuarios (ahora como lista)
function registrarUsuario(event) {
  event.preventDefault();

  let dpi = document.getElementById("dpi").value.trim();
  let nombre = document.getElementById("nombre").value.trim();
  let ubicacion = document.getElementById("ubicacion").value.trim();
  let genero = document.getElementById("genero").value;
  let fecha = document.getElementById("fecha").value;
  let mensaje = document.getElementById("mensaje");

  if (dpi.length !== 13 || isNaN(dpi)) {
    mensaje.style.color = "red";
    mensaje.innerText = "❌ El DPI debe tener 13 números.";
    return;
  }

  let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

  let nuevoUsuario = {
    dpi,
    nombre,
    ubicacion,
    genero,
    fecha
  };

  usuarios.push(nuevoUsuario);

  localStorage.setItem("usuarios", JSON.stringify(usuarios));

  mensaje.style.color = "green";
  mensaje.innerText = "✅ Usuario registrado correctamente";

  document.querySelector("form").reset();
}


// Cargar panel de usuarios
function cargarPanel() {
  let contenedor = document.getElementById("panel");
  let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

  if (usuarios.length === 0) {
    contenedor.innerHTML = "<p>No hay usuarios registrados.</p>";
    return;
  }

  let html = "";

  usuarios.forEach((u, index) => {
    html += `
      <div style="background:white; margin:10px auto; padding:10px; width:300px; border-radius:8px;">
        <h3>Usuario ${index + 1}</h3>
        <p><b>DPI:</b> ${u.dpi}</p>
        <p><b>Nombre:</b> ${u.nombre}</p>
        <p><b>Ubicación:</b> ${u.ubicacion}</p>
        <p><b>Género:</b> ${u.genero}</p>
        <p><b>Fecha:</b> ${u.fecha}</p>
      </div>
    `;
  });

  contenedor.innerHTML = html;
}
function irRegistro() {
  window.location.href = "usuario.html";
}

function info() {
  window.location.href = "registro.html";
}

// Detectar si estás en panel.html
if (window.location.pathname.includes("panel.html")) {
  window.onload = cargarPanel;
}

function verificarIdentidad() {

    let dpi = document.getElementById("dpi").value.trim();
    let mensaje = document.getElementById("mensajeError");

    // Solo números
    if (!/^\d+$/.test(dpi)) {
        mensaje.style.color = "red";
        mensaje.innerHTML =
        "❌ Solo se permiten números.";
        return;
    }

    // Exactamente 13 dígitos
    if (dpi.length !== 13) {
        mensaje.style.color = "red";
        mensaje.innerHTML =
        "❌ El DPI debe contener exactamente 13 dígitos.";
        return;
    }

    // Buscar usuarios guardados
    let usuarios =
    JSON.parse(localStorage.getItem("usuarios")) || [];

    // Verificar si existe
    let usuarioEncontrado =
    usuarios.find(usuario => usuario.dpi === dpi);

    if (usuarioEncontrado) {

        mensaje.style.color = "green";
        mensaje.innerHTML =
        "✅ Identidad verificada correctamente.";

    } else {

        mensaje.style.color = "red";
        mensaje.innerHTML =
        "❌ DPI o NIT no registrado en el sistema.";

    }
}