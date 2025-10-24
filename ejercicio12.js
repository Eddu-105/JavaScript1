let numIngresado, numFibonacci, numAnterior = 1, numAnteriorAnterior = 0;

numIngresado = parseFloat(prompt("Ingrese cuántos términos desea: "));

if (numIngresado==1){
    numFibonacci = 0;
    console.log(numFibonacci);
}
if (numIngresado==2) {
    numFibonacci = 1;
    console.log(0);
    console.log(numFibonacci)
}
if (numIngresado>=3) {
    console.log(0);
    console.log(1);
    for (let i=3; i<=numIngresado; i++) {
        numFibonacci = numAnterior + numAnteriorAnterior;
        numAnteriorAnterior = numAnterior;
        numAnterior = numFibonacci;
        console.log(numFibonacci);
    }
}