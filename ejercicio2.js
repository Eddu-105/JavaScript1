let gradosCelcius;
let gradosKelvin;
let gradosFahrenheit;

gradosCelcius = parseFloat(prompt("Ingrese los grados en Celcius: "))

gradosFahrenheit = gradosCelcius*9/5 + 32;
gradosKelvin = gradosCelcius + 273.15;

console.log("Equivalente en Fahrenheit: "+gradosFahrenheit);
console.log("Equivalente en Kelvin: "+gradosKelvin);