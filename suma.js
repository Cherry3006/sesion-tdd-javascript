function suma(...numeros) {
    // Test 2: Retornar 0 si no hay parámetros
    if (numeros.length === 0) return 0;

    let total = 0;
    for (let n of numeros) {
        // Test 1: Retornar null si algún parámetro no es numérico
        if (typeof n !== 'number') return null;
        total += n;
    }

    // Test 3 y 4: Retorna la suma total
    return total;
}

// Es fundamental exportar la función para que el test pueda leerla
module.exports = suma;