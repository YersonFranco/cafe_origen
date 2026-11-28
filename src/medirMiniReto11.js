const { mejorSemanaBruta, mejorSemana } = require("./optimizadas");

const cantidadDias = 100000;
const diasPorVenta = Array.from(
  { length: cantidadDias },
  () => Math.floor(Math.random() * 801) + 100,
);
const k = 7;

function medirMediana(funcion, dias, repeticiones = 3) {
  const tiempos = [];

  for (let intento = 0; intento < repeticiones; intento += 1) {
    const inicio = process.hrtime.bigint();
    funcion(dias, k);
    const fin = process.hrtime.bigint();
    tiempos.push(Number(fin - inicio) / 1_000_000);
  }

  tiempos.sort((tiempoA, tiempoB) => tiempoA - tiempoB);
  return tiempos[Math.floor(tiempos.length / 2)];
}

const resultadoBruto = mejorSemanaBruta(diasPorVenta, k);
const resultadoVentana = mejorSemana(diasPorVenta, k);

if (JSON.stringify(resultadoBruto) !== JSON.stringify(resultadoVentana)) {
  throw new Error("Las dos versiones de mejor semana devuelven resultados distintos.");
}

console.log("Mediana de tres ejecuciones con el mismo arreglo de 100.000 días:");
console.table([
  {
    funcion: "mejorSemanaBruta O(n × k)",
    dias: cantidadDias,
    k,
    medianaMs: Number(medirMediana(mejorSemanaBruta, diasPorVenta).toFixed(3)),
  },
  {
    funcion: "mejorSemana O(n)",
    dias: cantidadDias,
    k,
    medianaMs: Number(medirMediana(mejorSemana, diasPorVenta).toFixed(3)),
  },
]);
console.log("Resultado común:");
console.log(resultadoVentana);
