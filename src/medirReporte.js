const { spawnSync } = require("node:child_process");
const path = require("node:path");

const rutaReporte = path.join(__dirname, "reporte.js");
const seccionesEsperadas = [
  "RESUMEN GENERAL",
  "VENTAS POR CIUDAD",
  "UNIDADES POR PRODUCTO",
  "TOP 3 DE PRODUCTOS POR VALOR VENDIDO",
  "CLIENTES RECURRENTES",
  "PRODUCTO ESTRELLA POR CIUDAD",
  "COMBO DE REGALO SUGERIDO",
  "CLIENTE PARA EL CUPÓN DE REGRESO",
  "MEJOR SEMANA DE VENTAS",
  "COMBO CORPORATIVO PARA PRESUPUESTO",
];
const ciudadesEsperadas = ["Medellín", "Bogotá", "Cali", "Pereira"];

function mediana(valores) {
  const ordenados = [...valores].sort((a, b) => a - b);
  return ordenados[Math.floor(ordenados.length / 2)];
}

function medirReporte(argumentos, etiqueta, repeticiones = 3) {
  const tiemposMs = [];

  for (let intento = 0; intento < repeticiones; intento += 1) {
    const inicio = process.hrtime.bigint();
    const ejecucion = spawnSync(process.execPath, [rutaReporte, ...argumentos], {
      encoding: "utf8",
      timeout: 20000,
      maxBuffer: 2 * 1024 * 1024,
    });
    const fin = process.hrtime.bigint();

    if (ejecucion.error || ejecucion.status !== 0) {
      throw ejecucion.error ?? new Error(ejecucion.stderr);
    }

    const salida = ejecucion.stdout;
    if (
      /NaN|undefined/.test(salida) ||
      !seccionesEsperadas.every((seccion) => salida.includes(seccion))
    ) {
      throw new Error(`El reporte ${etiqueta} está incompleto o contiene valores inválidos.`);
    }

    const inicioTablaCiudades = salida.indexOf("VENTAS POR CIUDAD");
    const finTablaCiudades = salida.indexOf("UNIDADES POR PRODUCTO");
    const tablaCiudades = salida.slice(inicioTablaCiudades, finTablaCiudades);
    const gruposUnicos = ciudadesEsperadas.every(
      (ciudad) => tablaCiudades.split(ciudad).length - 1 === 1,
    );
    if (!gruposUnicos) {
      throw new Error(`El reporte ${etiqueta} contiene grupos de ciudad faltantes o duplicados.`);
    }

    tiemposMs.push(Number(fin - inicio) / 1_000_000);
  }

  return Number(mediana(tiemposMs).toFixed(3));
}

const resultados = [
  {
    entrada: "Muestra del Día 1 (12 ventas)",
    medianaMs: medirReporte([], "de la muestra"),
  },
  {
    entrada: "Datos generados (100.000 ventas)",
    medianaMs: medirReporte(["100000"], "de 100.000 ventas"),
  },
];

console.log("Mediana de tres ejecuciones completas del reporte, incluido el inicio de Node:");
console.table(resultados);
console.log("Ambos tamaños mostraron todas las secciones, un grupo por ciudad y ningún NaN ni undefined.");
