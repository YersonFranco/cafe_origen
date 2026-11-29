const datosMuestra = require("./datos");
const catalogo = require("./catalogo");
const { ventasDiariasSeptiembre } = require("./datosDiarios");
const { generarVentas } = require("./generador");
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
const {
  clientesRecurrentesMap,
  comboRegaloMap,
  productoEstrellaPorCiudad,
  primerClienteUnico,
  mejorSemana,
  parMasCercano,
} = require("./optimizadas");

function formatearPesos(valor) {
  return `$${valor.toLocaleString("es-CO", { maximumFractionDigits: 2 })} COP`;
}

function leerVentas(argumentos) {
  if (argumentos.length === 0) {
    return datosMuestra;
  }

  const cantidad = Number(argumentos[0]);
  if (
    argumentos[0].trim() === "" ||
    !Number.isSafeInteger(cantidad) ||
    cantidad < 0
  ) {
    throw new RangeError(
      "Indica una cantidad entera de ventas mayor o igual a cero.",
    );
  }

  return generarVentas(cantidad);
}

function mostrarResumenDia(ventas, fecha) {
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

function mostrarReporte(ventas) {
  console.log("====================================================");
  console.log("           CAFÉ ORIGEN | REPORTE v1.0");
  console.log("====================================================");
  console.log(`Ventas analizadas: ${ventas.length}`);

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

  const recurrentes = clientesRecurrentesMap(ventas);
  console.log("\nCLIENTES RECURRENTES");
  console.log(`Clientes recurrentes encontrados: ${recurrentes.length}`);
  console.log(
    `Primeros ${Math.min(recurrentes.length, 10)}: ${
      recurrentes.slice(0, 10).join(", ") || "ninguno"
    }`,
  );

  console.log("\nPRODUCTO ESTRELLA POR CIUDAD");
  const estrellas = productoEstrellaPorCiudad(ventas);
  console.table(
    Object.entries(estrellas).map(([ciudad, estrella]) => ({
      Ciudad: ciudad,
      Producto: estrella.producto,
      Apariciones: estrella.apariciones,
    })),
  );
  if (Object.keys(estrellas).length === 0) {
    console.log("Sin ventas válidas para contar productos.");
  }

  console.log("\nCOMBO DE REGALO SUGERIDO ($87.000)");
  const combo = comboRegaloMap(catalogo, 87000);
  if (combo === null) {
    console.log("No hay dos productos distintos que sumen ese valor.");
  } else {
    const preciosPorProducto = new Map(
      catalogo.map((producto) => [producto.producto, producto.precio]),
    );
    const detalleCombo = combo.map(
      (producto) => `${producto} (${formatearPesos(preciosPorProducto.get(producto))})`,
    );
    console.log(`${detalleCombo.join(" + ")} = ${formatearPesos(87000)}`);
  }

  console.log("\nCLIENTE PARA EL CUPÓN DE REGRESO");
  console.log(
    `Primer cliente con una sola compra: ${primerClienteUnico(ventas) ?? "ninguno"}`,
  );

  console.log("\nMEJOR SEMANA DE VENTAS");
  const semana = mejorSemana(ventasDiariasSeptiembre, 7);
  if (semana === null) {
    console.log("No hay suficientes días para formar una ventana de siete días.");
  } else {
    const diaFinal = semana.diaInicio + 6;
    console.log(
      `Días ${semana.diaInicio}–${diaFinal} de los ${ventasDiariasSeptiembre.length} datos disponibles: ${formatearPesos(semana.total * 1000)}.`,
    );
  }

  console.log("\nCOMBO CORPORATIVO PARA PRESUPUESTO DE $100.000");
  const par = parMasCercano(
    catalogo.map((producto) => producto.precio),
    100000,
  );
  if (par === null) {
    console.log("No hay dos productos dentro del presupuesto.");
  } else {
    const productos = par.precios.map((precio) => {
      const producto = catalogo.find((elemento) => elemento.precio === precio);
      return `${producto.producto} (${formatearPesos(precio)})`;
    });
    console.log(`${productos.join(" + ")} = ${formatearPesos(par.total)}`);
  }

  const fechaConVentas = ventas[0]?.fecha ?? "2026-09-05";
  mostrarResumenDia(ventas, fechaConVentas);
  mostrarResumenDia(ventas, "2026-10-01");
}

if (require.main === module) {
  try {
    mostrarReporte(leerVentas(process.argv.slice(2)));
  } catch (error) {
    console.error(error.message);
    console.error("Uso: node src/reporte.js [cantidad-de-ventas]");
    process.exitCode = 1;
  }
}

module.exports = { leerVentas, mostrarReporte, formatearPesos };
