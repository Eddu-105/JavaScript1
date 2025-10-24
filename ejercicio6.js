let num1, num2, num3, numMayor;

num1 = parseFloat(prompt("Ingrese primer número: "));
num2 = parseFloat(prompt("Ingrese segundo número: "));
num3 = parseFloat(prompt("Ingrese tercer número: "));

if (num1>=num2 && num1>=num3)
    numMayor = num1; 
if (num2>=num1 && num2>=num3)
    numMayor = num2; 
if (num3>=num1 && num3>=num1)
    numMayor = num3;

console.log("El mayor es: " + numMayor);