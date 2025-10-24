let numSecreto = Math.random().toFixed(2)* 100;
let intentos = 0;
let num;

while (intentos < 6) {
    num = parseInt(prompt("Adivina el número (1-100):"));
    intentos++;

    if (num === numSecreto) {
        console.log("¡Ganaste! Lo adivinaste en " + intentos + " intento(s).");
        break;
    } else if (num > numSecreto) {
        alert("El número secreto es menor.");
    } else {
        alert("El número secreto es mayor.");
    }
}

if (num !== numSecreto) {
    console.log("Perdiste. El número era " + secreto + ".");
}