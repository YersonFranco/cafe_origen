const { generarVentas } = require("./generador");
const { clientesRecurrentes } = require("./recurrentes");

const tamanos = [1000, 2000, 4000, 8000, 16000];
const resultados = [];

function medirTiempo(n) {
  const ventas = generarVentas(n);
  const etiqueta = `clientesRecurrentes n=${n}`;

  console.time(etiqueta);
  const inicio = process.hrtime.bigint();
  clientesRecurrentes(ventas);
  const fin = process.hrtime.bigint();
  console.timeEnd(etiqueta);

  return Number(fin - inicio) / 1_000_000;
}

for (const n of tamanos) {
  const tiempoMs = medirTiempo(n);
  resultados.push({ n, tiempoMs: Number(tiempoMs.toFixed(3)) });
}

console.log("\nMediciones de clientes recurrentes:");
console.table(resultados);

const ultimaMedicion = resultados[resultados.length - 1];
const factor100000 = (100000 / ultimaMedicion.n) ** 2;
const estimacion100000Ms = ultimaMedicion.tiempoMs * factor100000;
const estimacion1000000Ms =
  ultimaMedicion.tiempoMs * (1000000 / ultimaMedicion.n) ** 2;

console.log(
  `Estimación para 100.000 ventas: ${(estimacion100000Ms / 1000).toFixed(2)} s`,
);
console.log(
  `Proyección para 1.000.000 de ventas: ${(estimacion1000000Ms / 60000).toFixed(2)} min`,
);

if (estimacion100000Ms < 120000) {
  const tiempo100000 = medirTiempo(100000);
  resultados.push({ n: 100000, tiempoMs: Number(tiempo100000.toFixed(3)) });
  console.log("\nMedición adicional de 100.000 ventas:");
  console.table(resultados.slice(-1));
} else {
  console.log("No se ejecutan 100.000 ventas: la estimación supera dos minutos.");
}
