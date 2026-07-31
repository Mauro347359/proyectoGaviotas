// Función a probar
function esEmailValido(email) {
  if (!email) {
    return false;
  }
  
  var tieneLongitudAdecuada = email.length >= 5 && email.length <= 50;
  if (!tieneLongitudAdecuada) {
    return false;
  }
  
  var tieneArroba = false;
  var tienePunto = false;
  var posicionArroba = -1;
  
  // Buscar @ y verificar que no esté al inicio o final
  for (var i = 1; i < email.length - 1; i++) {
    if (email[i] === '@') {
      if (tieneArroba) {
        return false; // Más de una @
      }
      tieneArroba = true;
      posicionArroba = i;
    }
  }
  
  if (!tieneArroba) {
    return false;
  }
  
  // Buscar punto después de @
  for (var i = posicionArroba + 2; i < email.length; i++) {
    if (email[i] === '.') {
      tienePunto = true;
      break;
    }
  }
  
  return tienePunto;
}

module.exports = esEmailValido;