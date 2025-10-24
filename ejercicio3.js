let x1, x2, y1, y2, dist;

x1 = parseFloat(prompt("Ingresa primer punto en x:"));
x2 = parseFloat(prompt("Ingresa segundo punto en x:"));
y1 = parseFloat(prompt("Ingresa primer punto en y:"));
y2 = parseFloat(prompt("Ingresa segundo punto en y:"));

distancia = Math.sqrt((x2-x1)**2+(y2-y1)**2);

console.log(distancia);