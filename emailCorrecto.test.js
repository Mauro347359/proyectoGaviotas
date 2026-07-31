const emailCorrecto = require('./src/core/emailCorrecto')

test ('Formato Correcto', function(){

    expect(emailCorrecto('gaviotas@hotmail.com')).toBe(true);
    expect(emailCorrecto('@gaviotas.com')).toBe(false);
    expect(emailCorrecto('gaviotas.com')).toBe(false);
    expect(emailCorrecto('gaviotas@hotmailcom')).toBe(false);
});

test('Campo vacio/null/undefined', function(){
    expect(emailCorrecto(' ')).toBeFalsy();
    expect(emailCorrecto(null)).toBeFalsy();
    expect(emailCorrecto(undefined)).toBeFalsy();
})
