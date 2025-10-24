let num1, num2, operador, rpta;

console.log("Ingresar dos números y su operador para dar su resultado.");

num1 = parseFloat(prompt("Ingrese primer número: "));
num2 = parseFloat(prompt("Ingrese segundo número: "));
operador = prompt("Ingrese operador (+, -, *, /, %, **): ");

if (operador=="+")
    rpta = num1 + num2;
if (operador=="-")
    rpta = num1 - num2;
if (operador=="*")
    rpta = num1*num2;
if (operador=="/")
    rpta = num1/num2;
if (operador=="%")
    rpta = num1%num2;
if (operador=="**")
    rpta = num1**num2;

console.log("Respuesta de la operación: " + rpta);