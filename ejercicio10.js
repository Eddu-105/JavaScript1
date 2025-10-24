let lado1, lado2, lado3;

lado1 = parseFloat(prompt("Ingrese primer lado: "));
lado2 = parseFloat(prompt("Ingrese segundo lado: "));
lado3 = parseFloat(prompt("Ingrese tercer lado: "));

if (lado1+lado2>lado3 && lado1+lado3>lado2 && lado2+lado3>lado1) {
    if(lado1==lado2 && lado1==lado3) {
        console.log("Es un triángulo equilátero.");
    }
    else if(lado1==lado2 || lado2==lado3 || lado1==lado3) {
        console.log("Es un triángulo isósceles.");
    }
    else {
        console.log("Es un triángulo escaleno.")
    }
}
else {
    console.log("El triángulo no existe.");
}