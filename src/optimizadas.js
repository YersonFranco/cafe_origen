function clientesRecurrentesSet(ventas) {
  const vistos = new Set();
  const recurrentes = new Set();

  for (const venta of ventas) {
    if (vistos.has(venta.cliente)) {
      recurrentes.add(venta.cliente);
    } else {
      vistos.add(venta.cliente);
    }
  }

  return [...recurrentes];
}

function clientesRecurrentesMap(ventas) {
  const comprasPorCliente = new Map();

  for (const venta of ventas) {
    const compras = comprasPorCliente.get(venta.cliente) ?? 0;
    comprasPorCliente.set(venta.cliente, compras + 1);
  }

  const recurrentes = [];

  for (const [cliente, compras] of comprasPorCliente) {
    if (compras > 1) {
      recurrentes.push(cliente);
    }
  }

  return recurrentes;
}

module.exports = { clientesRecurrentesSet, clientesRecurrentesMap };
