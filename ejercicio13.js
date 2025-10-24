let numIngresado, promedio = 0, edad, mayorEdad = 0;

numIngresado = parseFloat(prompt("Ingrese cuántas edades desea ingresar: "));

for (let i=0; i<numIngresado; i++) {
    edad = parseFloat(prompt("Ingresa edad: "));
    promedio += edad;
    if (edad>=18) {
        mayorEdad++;
    }
}

promedio = promedio/numIngresado;

console.log("El promedio de edad es: " + promedio);
console.log("Personas mayores de edad: " + mayorEdad);
