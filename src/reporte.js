const ventas = require("./datos");
const {
  totalVendido,
  unidadesVendidas,
  ventaMayor,
  ticketPromedio,
  totalPorCiudad,
  unidadesPorProducto,
  topProductosPorValor,
  ventasDelDia,
} = require("./analitica");

function formatearPesos(valor) {
  return `$${valor.toLocaleString("es-CO", { maximumFractionDigits: 2 })} COP`;
}

function mostrarResumenDia(fecha) {
  const ventasDelDiaSeleccionado = ventasDelDia(ventas, fecha);

  console.log(`\nResumen del día ${fecha}`);

  if (ventasDelDiaSeleccionado.length === 0) {
    console.log("Sin ventas registradas.");
  }

  console.log(`Transacciones: ${ventasDelDiaSeleccionado.length}`);
  console.log(
    `Total vendido: ${formatearPesos(totalVendido(ventasDelDiaSeleccionado))}`,
  );
  console.log(`Unidades: ${unidadesVendidas(ventasDelDiaSeleccionado)}`);
  console.log(
    `Ticket promedio: ${formatearPesos(ticketPromedio(ventasDelDiaSeleccionado))}`,
  );
}

console.log("====================================================");
console.log("           CAFÉ ORIGEN | REPORTE v0.1");
console.log("====================================================");

console.log("\nRESUMEN GENERAL");
console.log(`Total vendido: ${formatearPesos(totalVendido(ventas))}`);
console.log(`Unidades vendidas: ${unidadesVendidas(ventas)}`);

const mayorVenta = ventaMayor(ventas);
if (mayorVenta === null) {
  console.log("Venta mayor: no hay ventas registradas.");
} else {
  console.log(
    `Venta mayor: ${mayorVenta.producto} — ${formatearPesos(
      mayorVenta.cantidad * mayorVenta.precio,
    )} (${mayorVenta.ciudad}, cliente ${mayorVenta.cliente})`,
  );
}

console.log(`Ticket promedio: ${formatearPesos(ticketPromedio(ventas))}`);

console.log("\nVENTAS POR CIUDAD");
console.table(
  Object.entries(totalPorCiudad(ventas)).map(([ciudad, total]) => ({
    Ciudad: ciudad,
    "Total vendido": formatearPesos(total),
  })),
);

console.log("\nUNIDADES POR PRODUCTO");
console.table(
  Object.entries(unidadesPorProducto(ventas)).map(
    ([producto, unidades]) => ({ Producto: producto, Unidades: unidades }),
  ),
);

console.log("\nTOP 3 DE PRODUCTOS POR VALOR VENDIDO");
console.table(
  topProductosPorValor(ventas, 3).map(([producto, total]) => ({
    Producto: producto,
    "Total vendido": formatearPesos(total),
  })),
);

console.log("\nRESUMEN DIARIO");
mostrarResumenDia("2026-09-05");
mostrarResumenDia("2026-09-07");
