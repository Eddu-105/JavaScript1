let kilometrosPorHora, metrosPorSegundo, millasPorHora;

kilometrosPorHora = parseFloat(prompt("Ingresar kilómetros: "));

const CONVERTIR_KPH_MPS = 5/18;
const CONVERTIR_KPH_MPH = 1.609

metrosPorSegundo = kilometrosPorHora/CONVERTIR_KPH_MPS;
millasPorHora = kilometrosPorHora/CONVERTIR_KPH_MPH;

console.log("Metros por Segundo: " + metrosPorSegundo +
            "\nMillas por Hora: " + millasPorHora);