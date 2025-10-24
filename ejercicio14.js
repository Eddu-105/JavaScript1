let numIngresado = parseInt(prompt("Ingrese un número entero positivo: "));

let primos = [];
for (let i = 2; i <= numIngresado; i++) {
    let esPrimo = true;
    for (let j = 2; j <= Math.sqrt(i); j++) {
        if (i % j === 0) {
            esPrimo = false;
            break;
        }
    }
    if (esPrimo) {
        primos.push(i);
    }
}

console.log("Números primos entre 2 y " + numIngresado + ": " + primos.join(", ")); //  Investigación previa para uso de join
console.log("Cantidad de números primos encontrados: " + primos.length);