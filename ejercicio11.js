let num, nIngresado, promedio;
promedio = 0;

nIngresado = parseFloat(prompt("Ingrese cuántos números va a ingresar: "));

for (let i=0; i<nIngresado; i++) {
    num = parseFloat(prompt("Ingresa el número: "));
    promedio += num;
}

promedio = promedio/nIngresado;

console.log("El promedio es: " + promedio);