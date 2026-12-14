const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { calcularPrecioFinal } = require('./precio');

describe('calcularPrecioFinal', () => {
    it('calcula el precio total sin descuento', () => {
        assert.equal(calcularPrecioFinal(25, 4), 100);
    });

    it('aplica correctamente un porcentaje de descuento', () => {
        assert.equal(calcularPrecioFinal(50, 2, 10), 90);
    });
});