const { generarVentas } = require("./generador");
const {
  totalVendidoInstrumentado,
  ventaMayorInstrumentada,
  totalPorCiudadInstrumentado,
  primeraVentaInstrumentada,
} = require("./instrumentadas");

const tamanos = [100, 1000, 10000, 100000];
const resultados = [];

function contarOperaciones(funcion, ventas) {
  const contador = { ops: 0 };
  funcion(ventas, contador);
  return contador.ops;
}

for (const n of tamanos) {
  const ventas = generarVentas(n);

  resultados.push({
    n,
    totalVendido: contarOperaciones(totalVendidoInstrumentado, ventas),
    ventaMayor: contarOperaciones(ventaMayorInstrumentada, ventas),
    totalPorCiudad: contarOperaciones(totalPorCiudadInstrumentado, ventas),
    primeraVenta: contarOperaciones(primeraVentaInstrumentada, ventas),
  });
}

console.table(resultados);
