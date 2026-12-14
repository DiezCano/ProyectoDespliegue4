function calcularPrecioFinal(precioBase, cantidad, descuentoPorcentaje = 0) {
    const subtotal = precioBase * cantidad;
    const descuento = subtotal * (descuentoPorcentaje / 100);
    return Number((subtotal - descuento).toFixed(2));
}

module.exports = { calcularPrecioFinal };