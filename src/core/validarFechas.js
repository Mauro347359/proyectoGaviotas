function validarFechas(fechaUno, fechaDos) {
    if (fechaUno == null || fechaDos == null ||
       fechaUno === '' || fechaDos == '' ||
       fechaUno == ' ' || fechaDos == ' ') {
    return false;
  }
  var f1 = new Date(fechaUno);
  var f2 = new Date(fechaDos);

  if (f1 > f2) {          // ← ahora sí compara Date con Date
    return false;
  }

  var fechaHoy = new Date();
  fechaHoy.setHours(0, 0, 0, 0);

  if (f1 < fechaHoy || f2 < fechaHoy) {   // ← ahora sí compara Date con Date
    return false;
  }

  return true;
}

module.exports = validarFechas;
