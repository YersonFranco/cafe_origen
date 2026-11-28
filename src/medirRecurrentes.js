const { generarVentas } = require("./generador");
const { clientesRecurrentes } = require("./recurrentes");
const {
  clientesRecurrentesSet,
  clientesRecurrentesMap,
} = require("./optimizadas");

const tamanos = [1000, 10000, 100000];
const versiones = [
  ["Original O(n²)", clientesRecurrentes],
  ["Set O(n)", clientesRecurrentesSet],
  ["Map O(n)", clientesRecurrentesMap],
];

function medirMediana(funcion, ventas, repeticiones = 3) {
  const tiempos = [];

  for (let intento = 0; intento < repeticiones; intento += 1) {
    const inicio = process.hrtime.bigint();
    funcion(ventas);
    const fin = process.hrtime.bigint();
    tiempos.push(Number(fin - inicio) / 1_000_000);
  }

  tiempos.sort((a, b) => a - b);
  return tiempos[Math.floor(tiempos.length / 2)];
}

const resultados = [];

for (const n of tamanos) {
  const ventas = generarVentas(n);
  const resultadoSet = clientesRecurrentesSet(ventas).sort();
  const resultadoMap = clientesRecurrentesMap(ventas).sort();

  if (JSON.stringify(resultadoSet) !== JSON.stringify(resultadoMap)) {
    throw new Error(`Las versiones Set y Map difieren con n=${n}.`);
  }

  for (const [nombre, funcion] of versiones) {
    if (nombre === "Original O(n²)" && n > 10000) {
      resultados.push({ n, version: nombre, medianaMs: "omitida" });
      continue;
    }

    const medianaMs = medirMediana(funcion, ventas);
    resultados.push({
      n,
      version: nombre,
      medianaMs: Number(medianaMs.toFixed(3)),
    });
  }
}

console.log("Mediana de tres ejecuciones (sin incluir la generación de ventas):");
console.table(resultados);
console.log(
  "La versión original se omite con 100.000 ventas porque su crecimiento cuadrático puede prolongar mucho la medición.",
);
