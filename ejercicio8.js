let peso, altura, IMC, cond;

console.log("Ingrese su peso y altura para calcular su IMC y condición.");

peso = parseFloat(prompt("Ingrese peso (kg):"));
altura = parseFloat(prompt("Ingrese altura (m):"));

IMC = peso/altura**2;

if (IMC<18.5) {
    cond = "Bajo Peso";
}
if (IMC>=18.5 && IMC<25) {
    cond = "Normal";
}
if (IMC>=25 && IMC<30) {
    cond = "Sobrepeso";
}
if(IMC>=30) {
    cond = "Obesidad";
}

console.log(`Su IMC es: ${IMC} y su condición es: ${cond}.`);