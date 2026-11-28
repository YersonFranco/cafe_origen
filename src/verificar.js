const ventas = require("./datos");
const analitica = require("./analitica");
const { clientesRecurrentes } = require("./recurrentes");
const {
  clientesRecurrentesSet,
  clientesRecurrentesMap,
  comboRegalo,
  comboRegaloMap,
  productoEstrellaPorCiudad,
  primerClienteUnico,
  mejorSemanaBruta,
  mejorSemana,
  parMasCercano,
} = require("./optimizadas");
const catalogo = require("./catalogo");
const { ventasDiariasSeptiembre } = require("./datosDiarios");
const { generarVentas } = require("./generador");

const ciudades = ["Medellín", "Bogotá", "Cali", "Pereira"];
const comparaciones = [
  [
    "totalVendido",
    analitica.totalVendido(ventas),
    analitica.totalVendidoM(ventas),
  ],
  [
    "unidadesVendidas",
    analitica.unidadesVendidas(ventas),
    analitica.unidadesVendidasM(ventas),
  ],
];

for (const ciudad of ciudades) {
  comparaciones.push([
    `ventasPorCiudad (${ciudad})`,
    analitica.ventasPorCiudad(ventas, ciudad),
    analitica.ventasPorCiudadM(ventas, ciudad),
  ]);
}

let todoCorrecto = true;

for (const [nombre, resultadoCiclo, resultadoMetodo] of comparaciones) {
  const estado = resultadoCiclo === resultadoMetodo ? "OK" : "DIFERENTE";
  console.log(`${nombre}: ${estado}`);

  if (estado !== "OK") {
    todoCorrecto = false;
  }
}

const ciudadesEsperadas = {
  Medellín: 356000,
  Bogotá: 276000,
  Cali: 185000,
  Pereira: 168000,
};
const unidadesEsperadas = {
  "Origen Huila 500 g": 7,
  "Origen Nariño 250 g": 6,
  "Prensa francesa": 2,
  "Origen Sierra 500 g": 5,
  "Molino manual": 1,
};
const topEsperado = [
  ["Origen Huila 500 g", 294000],
  ["Origen Sierra 500 g", 225000],
  ["Prensa francesa", 190000],
];
const ventasAntes = JSON.stringify(ventas);

const resultadoCiudades = JSON.stringify(analitica.totalPorCiudad(ventas));
const resultadoUnidades = JSON.stringify(
  analitica.unidadesPorProducto(ventas),
);
const resultadoTop = JSON.stringify(analitica.topProductosPorValor(ventas, 3));
const ordenConservado = JSON.stringify(ventas) === ventasAntes;
const ventasDiaConDatos = analitica.ventasDelDia(ventas, "2026-09-05");
const ventasDiaVacio = analitica.ventasDelDia(ventas, "2026-09-07");
const ventasGeneradas = generarVentas(10000);
const ventasGeneradasAntes = JSON.stringify(ventasGeneradas);
const totalCadena = analitica.totalCiudadCadena(
  ventasGeneradas,
  "Medellín",
);
const totalUnaPasada = analitica.totalCiudadUnaPasada(
  ventasGeneradas,
  "Medellín",
);

function clientesOrdenados(clientes) {
  return [...clientes].sort();
}

const recurrentesMuestra = [
  clientesRecurrentes(ventas),
  clientesRecurrentesSet(ventas),
  clientesRecurrentesMap(ventas),
].map(clientesOrdenados);

const ventasPruebaRecurrentes = generarVentas(5000);
const recurrentesGenerados = [
  clientesRecurrentes(ventasPruebaRecurrentes),
  clientesRecurrentesSet(ventasPruebaRecurrentes),
  clientesRecurrentesMap(ventasPruebaRecurrentes),
].map(clientesOrdenados);
const casosBordeRecurrentes = [
  ["arreglo vacío", [], []],
  ["un cliente sin repetición", [{ cliente: "C01" }], []],
  [
    "un cliente con compras repetidas",
    [{ cliente: "C01" }, { cliente: "C01" }],
    ["C01"],
  ],
];
const comboEsperado = ["Origen Huila 500 g", "Origen Sierra 500 g"];
const comboMap87000 = comboRegaloMap(catalogo, 87000);
const comboMap61000 = comboRegaloMap(catalogo, 61000);
const estrellasEsperadas = {
  Medellín: { producto: "Origen Huila 500 g", apariciones: 2 },
  Bogotá: { producto: "Origen Nariño 250 g", apariciones: 3 },
  Cali: { producto: "Prensa francesa", apariciones: 1 },
  Pereira: { producto: "Origen Huila 500 g", apariciones: 1 },
};
const preciosCatalogo = catalogo.map((producto) => producto.precio);
const semanaBrutaSeptiembre = mejorSemanaBruta(ventasDiariasSeptiembre, 7);
const semanaSeptiembre = mejorSemana(ventasDiariasSeptiembre, 7);
const diasGenerados = Array.from(
  { length: 100000 },
  () => Math.floor(Math.random() * 801) + 100,
);
const semanaBrutaGenerada = mejorSemanaBruta(diasGenerados, 7);
const semanaGenerada = mejorSemana(diasGenerados, 7);
const preciosAntes = JSON.stringify(preciosCatalogo);

const verificacionesAdicionales = [
  [
    "totalPorCiudad",
    resultadoCiudades === JSON.stringify(ciudadesEsperadas),
  ],
  [
    "unidadesPorProducto",
    resultadoUnidades === JSON.stringify(unidadesEsperadas),
  ],
  ["topProductosPorValor", resultadoTop === JSON.stringify(topEsperado)],
  ["orden original de ventas", ordenConservado],
  ["ventasDelDia con ventas", ventasDiaConDatos.length === 2],
  [
    "ventasDelDia sin ventas",
    ventasDiaVacio.length === 0 && analitica.ticketPromedio(ventasDiaVacio) === 0,
  ],
  [
    "clientesRecurrentes con la muestra del Día 1",
    JSON.stringify(recurrentesMuestra[0]) ===
      JSON.stringify(["C01", "C02", "C03"]) &&
      recurrentesMuestra.every(
        (resultado) =>
          JSON.stringify(resultado) === JSON.stringify(recurrentesMuestra[0]),
      ),
  ],
  [
    "tres versiones de clientes recurrentes con 5.000 ventas",
    recurrentesGenerados.every(
      (resultado) =>
        JSON.stringify(resultado) === JSON.stringify(recurrentesGenerados[0]),
    ),
  ],
  ...casosBordeRecurrentes.map(([nombre, entradas, esperado]) => {
    const resultados = [
      clientesRecurrentes(entradas),
      clientesRecurrentesSet(entradas),
      clientesRecurrentesMap(entradas),
    ].map(clientesOrdenados);
    const esperadoOrdenado = JSON.stringify(clientesOrdenados(esperado));

    return [
      `clientes recurrentes: ${nombre}`,
      resultados.every(
        (resultado) => JSON.stringify(resultado) === esperadoOrdenado,
      ),
    ];
  }),
  [
    "combo de regalo de 87.000 (fuerza bruta y Map)",
    JSON.stringify(comboRegalo(catalogo, 87000)) ===
      JSON.stringify(comboEsperado) &&
      JSON.stringify(comboMap87000) === JSON.stringify(comboEsperado),
  ],
  [
    "combo de regalo de 61.000",
    JSON.stringify(comboRegaloMap(catalogo, 61000)) ===
      JSON.stringify(["Origen Nariño 250 g", "Taza de cerámica"]),
  ],
  [
    "combo sin solución y catálogo vacío",
    comboRegaloMap(catalogo, 10000) === null &&
      comboRegaloMap([], 87000) === null &&
      comboRegalo([], 87000) === null,
  ],
  [
    "combo de productos distintos",
    comboRegaloMap(
      [
        { producto: "Café A", precio: 30000 },
        { producto: "Café A", precio: 57000 },
      ],
      87000,
    ) === null,
  ],
  [
    "producto estrella por ciudad y desempate",
    JSON.stringify(productoEstrellaPorCiudad(ventas)) ===
      JSON.stringify(estrellasEsperadas),
  ],
  [
    "producto estrella con arreglo vacío",
    JSON.stringify(productoEstrellaPorCiudad([])) === "{}",
  ],
  [
    "primer cliente de compra única",
    primerClienteUnico(ventas) === "C04",
  ],
  [
    "sin cliente de compra única o arreglo vacío",
    primerClienteUnico([]) === null &&
      primerClienteUnico([
        { cliente: "C01" },
        { cliente: "C01" },
      ]) === null,
  ],
  [
    "mejor semana: fuerza bruta y ventana con septiembre",
    JSON.stringify(semanaBrutaSeptiembre) === JSON.stringify(semanaSeptiembre) &&
      JSON.stringify(semanaSeptiembre) ===
        JSON.stringify({ total: 3690, diaInicio: 14 }),
  ],
  [
    "mejor semana: fuerza bruta y ventana con 100.000 días",
    JSON.stringify(semanaBrutaGenerada) === JSON.stringify(semanaGenerada),
  ],
  [
    "mejor semana: k inválido o mayor que el arreglo",
    mejorSemana([], 7) === null &&
      mejorSemanaBruta([100, 200], 3) === null &&
      mejorSemana([100, 200], 0) === null,
  ],
  [
    "par más cercano con presupuesto de 100.000",
    JSON.stringify(parMasCercano(preciosCatalogo, 100000)) ===
      JSON.stringify({ precios: [18000, 79000], total: 97000 }),
  ],
  [
    "par más cercano con presupuesto de 140.000",
    JSON.stringify(parMasCercano(preciosCatalogo, 140000)) ===
      JSON.stringify({ precios: [45000, 95000], total: 140000 }),
  ],
  [
    "par más cercano sin solución o precios insuficientes",
    parMasCercano(preciosCatalogo, 40000) === null &&
      parMasCercano([18000], 100000) === null &&
      parMasCercano([], 100000) === null,
  ],
  [
    "par más cercano conserva el arreglo original",
    JSON.stringify(preciosCatalogo) === preciosAntes,
  ],
  [
    "totalCiudadCadena y totalCiudadUnaPasada (10.000 ventas)",
    totalCadena === totalUnaPasada,
  ],
  [
    "orden de ventas generadas conservado",
    JSON.stringify(ventasGeneradas) === ventasGeneradasAntes,
  ],
];

for (const [nombre, correcto] of verificacionesAdicionales) {
  const estado = correcto ? "OK" : "DIFERENTE";
  console.log(`${nombre}: ${estado}`);

  if (!correcto) {
    todoCorrecto = false;
  }
}

if (!todoCorrecto) {
  process.exitCode = 1;
}
