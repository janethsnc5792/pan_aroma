function generarTicket() {
    const inputs = document.querySelectorAll('.cantidad');
    const carrito = [];
    let total = 0;

    inputs.forEach(input => {
        const cantidad = parseInt(input.value);
        if (cantidad > 0) {
            const nombre = input.getAttribute('data-nombre');
            const precio = parseFloat(input.getAttribute('data-precio'));
            const subtotal = precio * cantidad;
            carrito.push({ nombre, cantidad, precio, subtotal });
            total += subtotal;
        }
    });

    if (carrito.length === 0) {
        alert('Por favor selecciona al menos un producto');
        return;
    }

    let contenido = '';
    carrito.forEach(item => {
        contenido += item.nombre + ' - ' + item.cantidad + ' x $' + item.precio + ' = $' + item.subtotal + '<br>';
    });

    document.getElementById('contenido-ticket').innerHTML = contenido;
    document.getElementById('total-ticket').innerHTML = 'Total a pagar: $' + total;

    const pagoEfectivo = confirm('¿Pagará con EFECTIVO?\n\nAceptar = Efectivo\nCancelar = Tarjeta');
    let formaPago = '';
    let mensajePago = '';

    if (pagoEfectivo) {
        formaPago = 'Forma de pago: Efectivo';
        let pagoCon;
        do {
            pagoCon = parseFloat(prompt('Total a pagar: $' + total + '\nIngrese con cuánto paga:'));
            if (isNaN(pagoCon)) {
                alert('Por favor ingrese una cantidad válida');
            } else if (pagoCon < total) {
                alert('La cantidad es insuficiente. Faltan $' + (total - pagoCon));
            }
        } while (isNaN(pagoCon) || pagoCon < total);

        const cambio = pagoCon - total;
        mensajePago = 'Pago con: $' + pagoCon + '<br>Cambio: $' + cambio;
    } else {
        formaPago = 'Forma de pago: Tarjeta';
        
        let numeroTarjeta;
        do {
            numeroTarjeta = prompt('Ingrese los 10 dígitos de su tarjeta:');
            if (numeroTarjeta === null) return;
            if (numeroTarjeta.length !== 10 || isNaN(numeroTarjeta)) {
                alert('Por favor ingrese exactamente 10 dígitos numéricos');
            }
        } while (numeroTarjeta.length !== 10 || isNaN(numeroTarjeta));

        let nip;
        do {
            nip = prompt('Ingrese su NIP de 4 dígitos:');
            if (nip === null) return;
            if (nip.length !== 4 || isNaN(nip)) {
                alert('Por favor ingrese un NIP válido de 4 dígitos');
            }
        } while (nip.length !== 4 || isNaN(nip));

        mensajePago = 'Tarjeta terminación: ' + numeroTarjeta.slice(-4) + '<br>Pago aprobado';
    }

    document.getElementById('forma-pago').innerHTML = formaPago;
    document.getElementById('pago-info').innerHTML = mensajePago + '<br><br>¡Gracias por su compra!';

    document.getElementById('ticket').style.display = 'block';
}