//Investigación previa de cómo crear listas y arreglos en JavaScript
let notas = []; 
let pesos = [];
let promedio = 0;

console.log("Ingresa 3 notas y sus respectivos pesos: ");

for (let i = 1; i <= 3; i++) {
    let nota = parseFloat(prompt("Nota " + i + ":"));
    let peso = parseFloat(prompt("Peso " + i + ":"));

    notas.push(nota);
    pesos.push(peso);

    promedio += nota * peso;
}

console.log("El promedio es: " + promedio.toFixed(2));