
function mostrarAlerta(texto, tipo) {
    const contenedorAlerta = document.getElementById("liveAlertPlaceholder");
    contenedorAlerta.innerHTML = "";

    const alerta = document.createElement("div");
    alerta.className = "alert alert-" + tipo;
    alerta.textContent = texto;

    contenedorAlerta.appendChild(alerta);
}

function validarCorreo(email) {
    return email.includes("@") && email.includes(".");
}

// Función para validar el formulario
function validarFormulario() {
    // Obtener los valores de los campos del formulario
    const nombre = document.getElementById("nombre");
    const email = document.getElementById("correo");
    const mensaje = document.getElementById("mensaje");

    if (nombre.value === "" || email.value === "" || mensaje.value === "") {
        mostrarAlerta("Por favor, complete todos los campos del formulario." , "danger");
    }else if(!validarCorreo(email.value)){
        mostrarAlerta("Correo electrónico invalido." , "danger");
    }else {
        mostrarAlerta("Formulario enviado correctamente." , "success");
        nombre.value = "";
        email.value = "";
        mensaje.value = "";
    }
}
