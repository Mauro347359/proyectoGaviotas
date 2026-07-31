const validarFechas = require ('./src/core/validarFechas')

test('Fecha uno vacia',function(){
expect(validarFechas(null,'2026-08-24')).toBeFalsy();
expect(validarFechas(' ','2026-08-24')).toBeFalsy();
});

test('Fecha dos vacia',function(){
expect(validarFechas('2026-08-24', null)).toBeFalsy();
expect(validarFechas('2026-08-24',' ')).toBeFalsy();
});

test('Fecha menor al dia de hoy',function(){

expect(validarFechas('2025-05-22', '2026-08-01')).toBeFalsy();
expect(validarFechas( '2026-08-01','2025-05-22')).toBeFalsy();
});

test('fechas correctas',function(){
    expect(validarFechas('2026-07-29','2026-08-01')).toBe(true);
});
