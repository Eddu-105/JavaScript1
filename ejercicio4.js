let capital, tasa, tiempo, interes, monto;

console.log("Ingrese el capital, tasa (anual) y tiempo (en años).");

capital = parseFloat(prompt("Ingrese capital: "));
tasa = parseFloat(prompt("Ingrese tasa(%): "));
tiempo = parseFloat(prompt("Ingrese tiempo:"));

monto = capital*(1 + tasa/100)**tiempo;
interes = monto - capital;

console.log("El monto final es: " + monto);
console.log("El interés generado es: " + interes);