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

function comboRegalo(catalogo, valor) {
  for (let i = 0; i < catalogo.length; i += 1) {
    for (let j = i + 1; j < catalogo.length; j += 1) {
      const productoA = catalogo[i];
      const productoB = catalogo[j];

      if (
        productoA.producto !== productoB.producto &&
        productoA.precio + productoB.precio === valor
      ) {
        return [productoA.producto, productoB.producto];
      }
    }
  }

  return null;
}

function comboRegaloMap(catalogo, valor) {
  const productosPorPrecio = new Map();

  for (const producto of catalogo) {
    const complemento = valor - producto.precio;
    const candidatos = productosPorPrecio.get(complemento) ?? [];
    const productoComplementario = candidatos.find(
      (candidato) => candidato.producto !== producto.producto,
    );

    if (productoComplementario) {
      return [productoComplementario.producto, producto.producto];
    }

    const productosMismoPrecio = productosPorPrecio.get(producto.precio) ?? [];
    if (
      productosMismoPrecio.length < 2 &&
      !productosMismoPrecio.some(
        (candidato) => candidato.producto === producto.producto,
      )
    ) {
      productosMismoPrecio.push(producto);
      productosPorPrecio.set(producto.precio, productosMismoPrecio);
    }
  }

  return null;
}

function normalizarCiudad(ciudad) {
  const ciudadNormalizada = ciudad.trim().toLowerCase();
  return (
    ciudadNormalizada.charAt(0).toUpperCase() + ciudadNormalizada.slice(1)
  );
}

function productoEstrellaPorCiudad(ventas) {
  const frecuenciasPorCiudad = new Map();

  for (const venta of ventas) {
    if (venta.cantidad <= 0) {
      continue;
    }

    const ciudad = normalizarCiudad(venta.ciudad);
    let frecuenciasPorProducto = frecuenciasPorCiudad.get(ciudad);

    if (!frecuenciasPorProducto) {
      frecuenciasPorProducto = new Map();
      frecuenciasPorCiudad.set(ciudad, frecuenciasPorProducto);
    }

    const frecuencia = frecuenciasPorProducto.get(venta.producto) ?? 0;
    frecuenciasPorProducto.set(venta.producto, frecuencia + 1);
  }

  const productosEstrella = {};

  for (const [ciudad, frecuenciasPorProducto] of frecuenciasPorCiudad) {
    let productoEstrella = null;

    for (const [producto, apariciones] of frecuenciasPorProducto) {
      if (
        productoEstrella === null ||
        apariciones > productoEstrella.apariciones
      ) {
        productoEstrella = { producto, apariciones };
      }
    }

    productosEstrella[ciudad] = productoEstrella;
  }

  return productosEstrella;
}

function primerClienteUnico(ventas) {
  const comprasPorCliente = new Map();

  for (const venta of ventas) {
    const compras = comprasPorCliente.get(venta.cliente) ?? 0;
    comprasPorCliente.set(venta.cliente, compras + 1);
  }

  for (const venta of ventas) {
    if (comprasPorCliente.get(venta.cliente) === 1) {
      return venta.cliente;
    }
  }

  return null;
}

function mejorSemanaBruta(dias, k) {
  if (!Number.isInteger(k) || k <= 0 || k > dias.length) {
    return null;
  }

  let mejorTotal = -Infinity;
  let diaInicio = 0;

  for (let inicio = 0; inicio <= dias.length - k; inicio += 1) {
    let total = 0;

    for (let desplazamiento = 0; desplazamiento < k; desplazamiento += 1) {
      total += dias[inicio + desplazamiento];
    }

    if (total > mejorTotal) {
      mejorTotal = total;
      diaInicio = inicio + 1;
    }
  }

  return { total: mejorTotal, diaInicio };
}

function mejorSemana(dias, k) {
  if (!Number.isInteger(k) || k <= 0 || k > dias.length) {
    return null;
  }

  let totalVentana = 0;
  for (let indice = 0; indice < k; indice += 1) {
    totalVentana += dias[indice];
  }

  let mejorTotal = totalVentana;
  let diaInicio = 1;

  for (let indice = k; indice < dias.length; indice += 1) {
    totalVentana += dias[indice] - dias[indice - k];

    if (totalVentana > mejorTotal) {
      mejorTotal = totalVentana;
      diaInicio = indice - k + 2;
    }
  }

  return { total: mejorTotal, diaInicio };
}

function parMasCercano(precios, presupuesto) {
  if (precios.length < 2) {
    return null;
  }

  const ordenados = [...precios].sort((precioA, precioB) => precioA - precioB);
  let izquierda = 0;
  let derecha = ordenados.length - 1;
  let mejorPar = null;

  while (izquierda < derecha) {
    const total = ordenados[izquierda] + ordenados[derecha];

    if (total > presupuesto) {
      derecha -= 1;
    } else {
      if (mejorPar === null || total > mejorPar.total) {
        mejorPar = {
          precios: [ordenados[izquierda], ordenados[derecha]],
          total,
        };
      }
      izquierda += 1;
    }
  }

  return mejorPar;
}

module.exports = {
  clientesRecurrentesSet,
  clientesRecurrentesMap,
  comboRegalo,
  comboRegaloMap,
  productoEstrellaPorCiudad,
  primerClienteUnico,
  mejorSemanaBruta,
  mejorSemana,
  parMasCercano,
};
