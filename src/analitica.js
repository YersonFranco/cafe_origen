function valorVenta(venta) {
  return venta.cantidad * venta.precio;
}

function totalVendido(ventas) {
  let total = 0;

  for (const venta of ventas) {
    total += valorVenta(venta);
  }

  return total;
}

function unidadesVendidas(ventas) {
  let unidades = 0;

  for (const venta of ventas) {
    unidades += venta.cantidad;
  }

  return unidades;
}

function ventaMayor(ventas) {
  let mayor = null;

  for (const venta of ventas) {
    if (mayor === null || valorVenta(venta) > valorVenta(mayor)) {
      mayor = venta;
    }
  }

  return mayor;
}

function ticketPromedio(ventas) {
  let total = 0;
  let cantidadVentasValidas = 0;

  for (const venta of ventas) {
    if (venta.cantidad > 0) {
      total += valorVenta(venta);
      cantidadVentasValidas += 1;
    }
  }

  if (cantidadVentasValidas === 0) {
    return 0;
  }

  return total / cantidadVentasValidas;
}

function ventasPorCiudad(ventas, ciudad) {
  let total = 0;
  const ciudadBuscada = ciudad.trim().toLowerCase();

  for (const venta of ventas) {
    const ciudadVenta = venta.ciudad.trim().toLowerCase();

    if (ciudadVenta === ciudadBuscada) {
      total += valorVenta(venta);
    }
  }

  return total;
}

function totalVendidoM(ventas) {
  return ventas
    .map((venta) => valorVenta(venta))
    .reduce((total, valor) => total + valor, 0);
}

function unidadesVendidasM(ventas) {
  return ventas
    .map((venta) => venta.cantidad)
    .reduce((total, unidades) => total + unidades, 0);
}

function ventasPorCiudadM(ventas, ciudad) {
  const ciudadBuscada = ciudad.trim().toLowerCase();

  return ventas
    .filter((venta) => venta.ciudad.trim().toLowerCase() === ciudadBuscada)
    .reduce((total, venta) => total + valorVenta(venta), 0);
}

function totalPorCiudad(ventas) {
  return ventas.reduce((totales, venta) => {
    const ciudadNormalizada = venta.ciudad.trim().toLowerCase();
    const ciudad =
      ciudadNormalizada.charAt(0).toUpperCase() + ciudadNormalizada.slice(1);

    if (!Object.prototype.hasOwnProperty.call(totales, ciudad)) {
      totales[ciudad] = 0;
    }

    totales[ciudad] += valorVenta(venta);
    return totales;
  }, {});
}

function unidadesPorProducto(ventas) {
  return ventas.reduce((unidades, venta) => {
    const producto = venta.producto;

    if (!Object.prototype.hasOwnProperty.call(unidades, producto)) {
      unidades[producto] = 0;
    }

    unidades[producto] += venta.cantidad;
    return unidades;
  }, {});
}

function topProductosPorValor(ventas, k) {
  const totalesPorProducto = ventas.reduce((totales, venta) => {
    const producto = venta.producto;

    if (!Object.prototype.hasOwnProperty.call(totales, producto)) {
      totales[producto] = 0;
    }

    totales[producto] += valorVenta(venta);
    return totales;
  }, {});

  if (k <= 0) {
    return [];
  }

  return [...Object.entries(totalesPorProducto)]
    .sort(([, valorA], [, valorB]) => valorB - valorA)
    .slice(0, k);
}

function ventasDelDia(ventas, fecha) {
  return ventas.filter((venta) => venta.fecha === fecha);
}

function totalCiudadCadena(ventas, ciudad) {
  const ciudadBuscada = ciudad.trim().toLowerCase();

  return ventas
    .map((venta) => ({
      ...venta,
      ciudad: venta.ciudad.trim().toLowerCase(),
    }))
    .filter((venta) => venta.ciudad === ciudadBuscada)
    .map((venta) => valorVenta(venta))
    .reduce((total, valor) => total + valor, 0);
}

function totalCiudadUnaPasada(ventas, ciudad) {
  const ciudadBuscada = ciudad.trim().toLowerCase();
  let total = 0;

  for (const venta of ventas) {
    const ciudadVenta = venta.ciudad.trim().toLowerCase();

    if (ciudadVenta === ciudadBuscada) {
      total += valorVenta(venta);
    }
  }

  return total;
}

module.exports = {
  valorVenta,
  totalVendido,
  unidadesVendidas,
  ventaMayor,
  ticketPromedio,
  ventasPorCiudad,
  totalVendidoM,
  unidadesVendidasM,
  ventasPorCiudadM,
  totalPorCiudad,
  unidadesPorProducto,
  topProductosPorValor,
  ventasDelDia,
  totalCiudadCadena,
  totalCiudadUnaPasada,
};
