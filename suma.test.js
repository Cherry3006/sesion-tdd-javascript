const suma = require('./suma');

describe('Pruebas de la función suma', () => {
    
    test('1. La función debe retornar null si algún parámetro no es numérico', () => {
        expect(suma("2", 2)).toBeNull();
    });

    test('2. La función debe retornar 0 si no se pasó ningún parámetro', () => {
        expect(suma()).toBe(0); //
    });

    test('3. La función debe poder realizar la suma correctamente', () => {
        expect(suma(1, 2)).toBe(3); //
    });

    test('4. La función debe poder hacer la suma de cualquier cantidad de números', () => {
        expect(suma(1, 2, 3, 4, 5)).toBe(15); //
    });
});