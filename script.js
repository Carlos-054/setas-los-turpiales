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
    para un total de ${formatoPesos.format(window.totalPedido)}
    Mi teléfono: ${telefono}`;

    // Abrir WhatsApp

    let numero = "573187404134";

    let url = "https://wa.me/" + numero +
              "?text=" + encodeURIComponent(mensaje);

    window.open(url, "_blank");

});



// ========================================
// CALCULO AUTOMATICO DEL PEDIDO
// ========================================


// IDENTIFICAR LOS ELEMENTOS DEL HTML

const producto = document.getElementById("producto");

const cantidad = document.getElementById("cantidad");

const precioUnitario = document.getElementById("precio-unitario");

const total = document.getElementById("total");


// FORMATO DE MONEDA COLOMBIANA

const formatoPesos = new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0
});










// FUNCION PARA CALCULAR EL TOTAL_________________________________________________________

function calcularTotal() {

    // Obtener el precio del producto seleccionado

    let opcion = producto.options[producto.selectedIndex];

    let precio = Number(opcion.dataset.precio);

    // Obtener la cantidad solicitada

    let unidades = Number(cantidad.value);

    // Calcular el valor acumulado

    let resultado = precio * unidades;

        window.totalPedido = resultado;

    // Mostrar precio unitario

    precioUnitario.value = formatoPesos.format(precio);

    // Mostrar total del pedido

    total.value = formatoPesos.format(resultado);

}


// ACTUALIZAR CUANDO CAMBIE EL PRODUCTO

producto.addEventListener("change", calcularTotal);


// ACTUALIZAR CUANDO CAMBIE LA CANTIDAD

cantidad.addEventListener("input", calcularTotal);


// CALCULAR AL CARGAR LA PAGINA

calcularTotal();
