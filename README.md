# Café Origen — Motor de analítica v1.0

Motor de analítica de ventas para Café Origen. Integra indicadores de negocio, agrupaciones, rankings, clientes recurrentes, combos y técnicas de recorrido eficientes. El reporte funciona con la muestra del Día 1 o con historiales generados para medir su comportamiento al crecer los datos.

## Requisitos e inicio rápido

- Node.js LTS. No requiere dependencias externas.

Clona el repositorio y ejecuta el reporte:

```bash
git clone https://github.com/YersonFranco/cafe_origen.git cafe-origen-analitica
cd cafe-origen-analitica
node src/reporte.js
```

Para generar un historial de 100.000 ventas:

```bash
node src/reporte.js 100000
```

El argumento es opcional y debe ser un entero mayor o igual que cero. Si se omite, se utiliza la muestra real de 12 ventas.

## Explorar los datos

Desde la raíz del proyecto, ejecuta:

```bash
node src/explorar.js
```

El script muestra la cantidad de registros, el primero y el último, el producto de la venta en el índice 4, las ciudades entre corchetes y la tabla completa.

Para comprobar las funciones, los casos borde, las agrupaciones y la equivalencia de las estrategias:

```bash
node src/verificar.js
```

Para generar el reporte integrado de negocio con la muestra real:

```bash
node src/reporte.js
```

Para generar historiales de prueba y comparar el crecimiento de las operaciones:

```bash
node src/medir.js
```

Para analizar clientes recurrentes y medir su tiempo de ejecución:

```bash
node src/medirRecurrentes.js
```

El análisis compara la versión cuadrática de referencia con implementaciones basadas en `Set` y `Map`. La versión original se mide hasta 10.000 ventas por su costo de crecimiento.

Para comparar la fuerza bruta y la ventana deslizante con 100.000 días generados:

```bash
node src/medirMiniReto11.js
```

Para medir el proceso completo del reporte con la muestra y con 100.000 ventas:

```bash
node src/medirReporte.js
```

## Preguntas que responde

- ¿Cuánto se vendió y cuántas unidades salieron?
- ¿Cuál fue la venta de mayor valor y cuál fue el ticket promedio?
- ¿Cuánto se vendió en cada ciudad y cuántas unidades se vendieron de cada producto?
- ¿Qué tres productos generaron más ingresos?
- ¿Cómo se comportó un día con ventas y un día sin ventas?
- ¿Qué clientes realizaron compras más de una vez?
- ¿Qué productos forman un combo de regalo para un valor dado?
- ¿Cuál es el producto más vendido por ciudad y cuál es el primer cliente con una sola compra?
- ¿Cómo se comparan las estrategias con ciclos, `Set` y `Map` para encontrar clientes recurrentes?
- ¿Cuál fue la mejor racha de ventas y qué par de precios aprovecha mejor un presupuesto?
- ¿Qué memoria adicional requieren las versiones encadenada y de una pasada para consultar una ciudad?
- ¿Cómo crecen el tiempo y la memoria de las funciones cuando aumenta el historial?

## Estructura

```text
src/
  analitica.js
  catalogo.js
  datos.js
  datosDiarios.js
  explorar.js
  generador.js
  instrumentadas.js
  medir.js
  medirRecurrentes.js
  medirMiniReto11.js
  medirReporte.js
  optimizadas.js
  reporte.js
  recurrentes.js
  verificar.js
bitacora.md
README.md
RENDIMIENTO.md
```

Los datos de `src/datos.js` se mantienen tal como aparecen en la muestra, incluidos los espacios sobrantes en algunas ciudades y la venta con cantidad cero. Las decisiones de tratamiento están documentadas en `bitacora.md`; la clasificación de complejidad y las proyecciones están en `RENDIMIENTO.md`.
