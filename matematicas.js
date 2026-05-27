function sumar(a, b) {
   return a + b;
}

function dividir(a, b) {

    if (b === 0) {
        throw new Error("No se puede dividir por 0");
    }

    return a / b;
}

module.exports = {
    sumar,
    dividir
};