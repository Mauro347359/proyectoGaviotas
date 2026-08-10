const validacionReserva = require('./src/core/validacionReservas');

//email invalido
test('rechaza si el email es inválido', function() {
  const resultado = validacionReserva('Juan Pérez', 'correo-invalido', '099123456',
    '1', '2', '2026-08-01', '2026-08-05', '', '' );
      expect(resultado).toBe(false);
});

//fechas
test('rechaza si fechaInicio es posterior a fechaFin', function() {
  const resultado = validacionReserva(    'Juan Pérez', 'juan@mail.com', '099123456',
    '1', '2', '2026-08-10', '2026-08-01', '', '');
  expect(resultado).toBe(false);
});


//reserva correcta
test('acepta una reserva con todos los datos correctos', function() {
  const resultado = validacionReserva('Juan Pérez', 'juan@mail.com', '099123456',
    '1', '2', '2026-08-01', '2026-08-05', '', '');
  expect(resultado).toBe(true);
});

// --- Nombre ---
test('rechaza si nombre está vacío', function() {
  const resultado = validacionReserva('', 'juan@mail.com', '099123456',
    '1', '2', '2026-08-01', '2026-08-05', '', '');
  expect(resultado).toBe(false);
});

test('rechaza si nombre es solo un espacio', function() {
  const resultado = validacionReserva(' ', 'juan@mail.com', '099123456',
    '1', '2', '2026-08-01', '2026-08-05', '', '');
  expect(resultado).toBe(false);
});

test('rechaza si nombre es null', function() {
  const resultado = validacionReserva( null, 'juan@mail.com', '099123456',
    '1', '2', '2026-08-01', '2026-08-05', '', '' );
  expect(resultado).toBe(false);
});

// --- Email ---
test('rechaza si email está vacío', function() {
  const resultado = validacionReserva('Juan Pérez', '', '099123456',
    '1', '2', '2026-08-01', '2026-08-05', '', '');
  expect(resultado).toEqual(false);
});

test('rechaza si email es solo un espacio', function() {
  const resultado = validacionReserva('Juan Pérez', ' ', '099123456',
    '1', '2', '2026-08-01', '2026-08-05', '', '');
  expect(resultado).toBe(false);
});

test('rechaza si email es null', function() {
  const resultado = validacionReserva('Juan Pérez', null, '099123456',
    '1', '2', '2026-08-01', '2026-08-05', '', '' );
  expect(resultado).toBe(false);
});

// --- Teléfono ---
test('rechaza si telefono está vacío', function() {
  const resultado = validacionReserva('Juan Pérez', 'juan@mail.com', '',
    '1', '2', '2026-08-01', '2026-08-05', '', '' );
  expect(resultado).toBe(false);
});

test('rechaza si telefono es solo un espacio', function() {
  const resultado = validacionReserva('Juan Pérez', 'juan@mail.com', ' ',
    '1', '2', '2026-08-01', '2026-08-05', '', '' );
  expect(resultado).toBe(false);
});

test('rechaza si telefono es null', function() {
  const resultado = validacionReserva('Juan Pérez', 'juan@mail.com', null,
    '1', '2', '2026-08-01', '2026-08-05', '', '');
  expect(resultado).toBe(false);
});

// --- Tipo de habitación ---
test('rechaza si tipoHabitacion está vacío', function() {
  const resultado = validacionReserva('Juan Pérez', 'juan@mail.com', '099123456',
    '', '2', '2026-08-01', '2026-08-05', '', '' );
  expect(resultado).toBe(false);
});

// --- Cantidad de huéspedes ---
test('rechaza si cantHuespedes está vacío', function() {
  const resultado = validacionReserva('Juan Pérez', 'juan@mail.com', '099123456',
    '1', '', '2026-08-01', '2026-08-05', '', '');
  expect(resultado).toBe(false);
});

// --- Fecha inicio ---
test('rechaza si fechaInicio está vacía', function() {
  const resultado = validacionReserva('Juan Pérez', 'juan@mail.com', '099123456',
    '1', '2', '', '2026-08-05', '', '');
  expect(resultado).toBe(false);
});

test('rechaza si fechaInicio es solo un espacio', function() {
  const resultado = validacionReserva('Juan Pérez', 'juan@mail.com', '099123456',
    '1', '2', ' ', '2026-08-05', '', '' );
  expect(resultado).toBe(false);
});

test('rechaza si fechaInicio es null', function() {
  const resultado = validacionReserva('Juan Pérez', 'juan@mail.com', '099123456',
    '1', '2', null, '2026-08-05', '', '' );
  expect(resultado).toBe(false);
});

// --- Fecha fin ---
test('rechaza si fechaFin está vacía', function() {
  const resultado = validacionReserva('Juan Pérez', 'juan@mail.com', '099123456',
    '1', '2', '2026-08-01', '', '', '' );
  expect(resultado).toBe(false);
});

test('rechaza si fechaFin es solo un espacio', function() {
  const resultado = validacionReserva('Juan Pérez', 'juan@mail.com', '099123456',
    '1', '2', '2026-08-01', ' ', '', '');
  expect(resultado).toBe(false);
});

test('rechaza si fechaFin es null', function() {
  const resultado = validacionReserva( 'Juan Pérez', 'juan@mail.com', '099123456',
    '1', '2', '2026-08-01', null, '', '');
  expect(resultado).toBe(false);
});