// Función a probar
function esNumero(valor) {
  return typeof valor === 'number' && !isNaN(valor);
}

module.exports = esNumero;