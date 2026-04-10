// ==========================
// 📅 FORMULARIO DE CITAS
// ==========================
// ==========================
// 📅 FORMULARIO DE CITAS PRO
// ==========================
const form = document.getElementById("formCita");
const mensajeBox = document.getElementById("mensajeForm");

// 🔗 PEGA AQUÍ TU URL DE GOOGLE SCRIPT
const URL_SCRIPT = "https://script.google.com/macros/s/AKfycbxizMwldRLofg4tKaxk4HckuF_WPgJBJlDvM6UWBkZLj12KWPGnLQvY9czJJmbe6II0aQ/exec";

if (form) {
    form.addEventListener("submit", async function(e) {
        e.preventDefault();

        let nombre = document.getElementById("nombre").value.trim();
        let telefono = document.getElementById("telefono").value.trim();
        let fecha = document.getElementById("fecha").value.trim();
        let servicio = document.getElementById("servicio").value;

        if (!nombre || !telefono || !fecha || !servicio) {
            mostrarMensaje("⚠️ Completa todos los campos", "error");
            return;
        }

        if (!/^[A-Za-zÁÉÍÓÚáéíóúñÑ ]+$/.test(nombre)) {
            mostrarMensaje("⚠️ Nombre inválido", "error");
            return;
        }

        if (!/^[0-9]{9}$/.test(telefono)) {
            mostrarMensaje("⚠️ Teléfono inválido", "error");
            return;
        }

        const data = {
            nombre,
            telefono,
            fecha,
            servicio
        };

        // 💾 ENVIAR A GOOGLE SHEETS
        try {
            await fetch(URL_SCRIPT, {
                method: "POST",
                body: JSON.stringify(data)
            });
        } catch (error) {
            mostrarMensaje("Error al guardar datos", "error");
            return;
        }

        // 📲 WHATSAPP
        let mensaje = `🦷 *ALPEDENT - Nueva cita*

👤 ${nombre}
📱 ${telefono}
📅 ${fecha}
🛠️ ${servicio}`;

        let url = `https://wa.me/51916691959?text=${encodeURIComponent(mensaje)}`;

        window.open(url, "_blank");

        mostrarMensaje("✅ Cita registrada correctamente", "ok");

        form.reset();
    });
}

function mostrarMensaje(texto, tipo) {
    mensajeBox.innerText = texto;
    mensajeBox.className = "mensaje-form " + tipo;
    mensajeBox.style.display = "block";
}

// FUNCIÓN MENSAJES
function mostrarMensaje(texto, tipo) {
    mensajeBox.innerText = texto;
    mensajeBox.classList.add(tipo);
    mensajeBox.style.display = "block";
}

// ==========================
// ✨ ANIMACIONES AL SCROLL
// ==========================
const elementosAnimados = document.querySelectorAll(".animado");

function mostrarElementos() {
    elementosAnimados.forEach(el => {
        const top = el.getBoundingClientRect().top;

        if (top < window.innerHeight - 50) {
            el.classList.add("visible");
        }
    });
}

// Ejecutar al hacer scroll
window.addEventListener("scroll", mostrarElementos);

// Ejecutar al cargar la página
window.addEventListener("load", mostrarElementos);


// ==========================
// 🎯 EFECTO EXTRA (OPCIONAL PRO)
// Navbar cambia al hacer scroll
// ==========================
const nav = document.querySelector("nav");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        nav.style.boxShadow = "0 5px 15px rgba(0,0,0,0.1)";
    } else {
        nav.style.boxShadow = "none";
    }
});

document.addEventListener("DOMContentLoaded", function() {
    flatpickr("#fecha", {
        dateFormat: "d/m/Y",
        minDate: "today"
    });
});