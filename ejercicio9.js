let num, letra;

num = parseFloat(prompt("Ingresar un número del 0 al 100:"));

if (num<=100 && num>=90) {
    letra = "A";
}
else if (num<=89 && num>=80) {
    letra = "B";
}
else if (num<=79 && num>=70) {
    letra = "C";
}
else if (num<=69 && num>=60) {
    letra = "D";
}
else if (num<=59 && num>=0) {
    letra = "F";
}
else {
    console.log("Escribir un número dentro de los límites.");
}

console.log("Su nota es:" + letra);