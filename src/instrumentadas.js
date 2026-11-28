function valorVenta(venta) {
  return venta.cantidad * venta.precio;
}

function totalVendidoInstrumentado(ventas, contador) {
  let total = 0;

  for (const venta of ventas) {
    contador.ops += 1;
    total += valorVenta(venta);
  }

  return total;
}

function ventaMayorInstrumentada(ventas, contador) {
  let mayor = null;

  for (const venta of ventas) {
    contador.ops += 1;
    contador.ops += 1;

    if (mayor === null || valorVenta(venta) > valorVenta(mayor)) {
      mayor = venta;
    }
  }

  return mayor;
}

function totalPorCiudadInstrumentado(ventas, contador) {
  const totales = {};

  for (const venta of ventas) {
    contador.ops += 1;
    const ciudadNormalizada = venta.ciudad.trim().toLowerCase();
    const ciudad =
      ciudadNormalizada.charAt(0).toUpperCase() + ciudadNormalizada.slice(1);

    if (!Object.prototype.hasOwnProperty.call(totales, ciudad)) {
      totales[ciudad] = 0;
    }

    totales[ciudad] += valorVenta(venta);
  }

  return totales;
}

function primeraVentaInstrumentada(ventas, contador) {
  contador.ops += 1;
  return ventas.length === 0 ? null : ventas[0];
}

module.exports = {
  totalVendidoInstrumentado,
  ventaMayorInstrumentada,
  totalPorCiudadInstrumentado,
  primeraVentaInstrumentada,
};
