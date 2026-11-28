# Café Origen — Motor de analítica

Proyecto de Algoritmia 2 que analiza una muestra de ventas de Café Origen mediante ciclos y métodos de arreglos. Calcula indicadores básicos, agrupa ventas por ciudad y producto, genera rankings y documenta el rendimiento del motor.

## Requisitos

- Node.js (versión LTS)

## Explorar los datos

Desde la raíz del proyecto, ejecuta:

```bash
node src/explorar.js
```

El script muestra la cantidad de registros, el primero y el último, el producto de la venta en el índice 4, las ciudades entre corchetes y la tabla completa.

Para comparar las versiones con ciclos y métodos, validar las agrupaciones y probar los recorridos de 10.000 ventas:

```bash
node src/verificar.js
```

Para generar el reporte integrado de negocio:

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

## Preguntas que responde

- ¿Cuánto se vendió y cuántas unidades salieron?
- ¿Cuál fue la venta de mayor valor y cuál fue el ticket promedio?
- ¿Cuánto se vendió en cada ciudad y cuántas unidades se vendieron de cada producto?
- ¿Qué tres productos generaron más ingresos?
- ¿Cómo se comportó un día con ventas y un día sin ventas?
- ¿Qué clientes realizaron compras más de una vez?
- ¿Cómo se comparan las estrategias con ciclos, `Set` y `Map` para encontrar clientes recurrentes?
- ¿Qué memoria adicional requieren las versiones encadenada y de una pasada para consultar una ciudad?
- ¿Cómo crecen el tiempo y la memoria de las funciones cuando aumenta el historial?

## Estructura

```text
src/
  analitica.js
  datos.js
  explorar.js
  generador.js
  instrumentadas.js
  medir.js
  medirRecurrentes.js
  optimizadas.js
  reporte.js
  recurrentes.js
  verificar.js
bitacora.md
README.md
RENDIMIENTO.md
```

Los datos de `src/datos.js` se mantienen tal como aparecen en la muestra, incluidos los espacios sobrantes en algunas ciudades y la venta con cantidad cero. Las decisiones de tratamiento están documentadas en `bitacora.md`; la clasificación de complejidad y las proyecciones están en `RENDIMIENTO.md`.
