const ventas = require("./datos");
const analitica = require("./analitica");
const { clientesRecurrentes } = require("./recurrentes");
const {
  clientesRecurrentesSet,
  clientesRecurrentesMap,
} = require("./optimizadas");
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
