const formulario = document.getElementById("formulario-pedido");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    // Capturar los datos

    let nombre = document.getElementById("nombre").value;

    let telefono = document.getElementById("telefono").value;

    let producto = document.getElementById("producto").value;

    let cantidad = document.getElementById("cantidad").value;

    // Crear mensaje

    let mensaje = `Hola, soy ${nombre}.

    Quiero realizar un pedido:

    Producto: ${producto}
    Cantidad: ${cantidad}
    Mi teléfono: ${telefono}`;

    // Abrir WhatsApp

    let numero = "573187404134";

    let url = "https://wa.me/" + numero +
              "?text=" + encodeURIComponent(mensaje);

    window.open(url, "_blank");

});