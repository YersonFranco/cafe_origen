# Rendimiento del motor de analítica — v1.0

## Alcance y método

El motor procesa un arreglo de `n` ventas. En las tablas, `u` es el número de clientes distintos, `r` los clientes recurrentes, `c` las ciudades distintas, `p` los productos distintos y `m` los artículos del catálogo. Las operaciones de búsqueda de `Map` y `Set` se consideran constantes en promedio.

Las mediciones se ejecutaron con Node.js v24.22.3 en este equipo. `src/medirRecurrentes.js` mide la mediana de tres ejecuciones por tamaño, sin incluir la generación de ventas. `src/medirReporte.js` mide tres ejecuciones del proceso completo, incluido el arranque de Node, la generación y la escritura del reporte. Los tiempos son evidencia de esta ejecución y pueden variar según el equipo.

## Funciones del motor

| Función | Qué hace | Tiempo | Memoria adicional | Justificación |
| --- | --- | --- | --- | --- |
| `valorVenta` | Calcula cantidad por precio. | `O(1)` | `O(1)` | Una operación aritmética. |
| `totalVendido`, `unidadesVendidas`, `ventaMayor`, `ticketPromedio`, `ventasPorCiudad` | Calculan indicadores con ciclos. | `O(n)` | `O(1)` | Un recorrido con acumuladores o un máximo. |
| `totalVendidoM`, `unidadesVendidasM` | Suman con `map` y `reduce`. | `O(n)` | `O(n)` | `map` crea un arreglo intermedio proporcional a las ventas. |
| `ventasPorCiudadM` | Filtra ventas y suma sus valores. | `O(n)` | `O(n)` | `filter` crea hasta `n` registros intermedios. |
| `totalPorCiudad` | Agrupa el total por ciudad. | `O(n)` | `O(c)`; peor caso `O(n)` | Recorre las ventas y conserva un total por ciudad. |
| `unidadesPorProducto` | Agrupa unidades por producto. | `O(n)` | `O(p)`; peor caso `O(n)` | Conserva un acumulado por producto. |
| `topProductosPorValor` | Agrupa y ordena los totales por producto. | `O(n + p log p)` | `O(p)`; peor caso `O(n)` | Recorre las ventas y ordena las `p` claves agrupadas. |
| `ventasDelDia` | Selecciona las ventas de una fecha. | `O(n)` | `O(q)`; peor caso `O(n)` | `filter` revisa todas las ventas y devuelve `q` coincidencias. |
| `totalCiudadCadena` | Normaliza y calcula el total con métodos encadenados. | `O(n)` | `O(n)` | Varios métodos recorren y crean arreglos intermedios. |
| `totalCiudadUnaPasada` | Calcula el total por ciudad con un ciclo. | `O(n)` | `O(1)` | Un recorrido y un acumulador. |
| `clientesRecurrentes` (referencia v0.1) | Busca clientes repetidos comparando parejas. | `O(n²)` | `O(n)` | Los ciclos anidados comparan `n(n − 1) / 2` parejas. |
| `clientesRecurrentesSet` | Detecta clientes repetidos con dos conjuntos. | `O(n)` esperado | `O(u + r)`; peor caso `O(n)` | Un recorrido con búsquedas e inserciones en conjuntos. |
| `clientesRecurrentesMap` | Cuenta compras y devuelve quienes repiten. | `O(n)` esperado | `O(u + r)`; peor caso `O(n)` | Un recorrido para contar y otro sobre las claves del mapa. |
| `comboRegalo` | Prueba parejas del catálogo. | `O(m²)` | `O(1)` | Compara cada par de artículos. Solo se conserva como referencia. |
| `comboRegaloMap` | Busca el precio complementario. | `O(m)` esperado | `O(m)` | Un recorrido y un mapa de precios vistos. |
| `productoEstrellaPorCiudad` | Cuenta productos y elige el más frecuente por ciudad. | `O(n)` esperado | `O(n)` | Los mapas guardan los grupos de ciudad y producto. |
| `primerClienteUnico` | Devuelve al primer cliente con una compra. | `O(n)` esperado | `O(u)` | Cuenta en un mapa y recorre de nuevo en orden original. |
| `mejorSemanaBruta` | Suma cada ventana desde cero. | `O(n × k)` | `O(1)` | Cada uno de los bloques vuelve a sumar sus `k` días; con `k` fijo es `O(n)`. |
| `mejorSemana` | Mantiene una ventana de `k` días. | `O(n)` | `O(1)` | Por cada avance suma el dato que entra y resta el que sale. |
| `parMasCercano` | Ordena precios y busca el mejor par bajo el presupuesto. | `O(m log m)` | `O(m)` | Ordena una copia y luego recorre con dos punteros. |
| `generarVentas` | Genera un historial de `n` ventas. | `O(n)` | `O(n)` | Construye y devuelve los registros. |
| `leerVentas` | Usa la muestra o solicita al generador un tamaño indicado. | `O(n)` al generar; `O(1)` con la muestra | `O(n)` al generar; `O(1)` con la muestra | La generación construye el arreglo; con la muestra devuelve la referencia existente. |
| `mostrarResumenDia` | Presenta indicadores de una fecha. | `O(n)` | `O(q)`; peor caso `O(n)` | Filtra las ventas del día y recorre las `q` coincidencias para los indicadores. |
| `mostrarReporte` | Integra los indicadores y análisis de negocio. | `O(n + p log p)` | `O(n)` | Combina recorridos lineales y el ranking de productos; el reporte conserva agrupaciones proporcionales a las categorías. |

## Comparación de clientes recurrentes: v0.1 y v1.0

La versión v0.1 comparaba cada venta con las siguientes y su tiempo crecía cuadráticamente. En v1.0, `Set` y `Map` procesan el historial con recorridos lineales y usan memoria proporcional a los clientes para evitar repetir comparaciones.

Medianas de tres ejecuciones, en milisegundos; la generación de ventas no está incluida:

| Ventas | v0.1: ciclos anidados | v1.0: `Set` | v1.0: `Map` |
| ---: | ---: | ---: | ---: |
| 1.000 | 11,096 | 0,278 | 0,613 |
| 10.000 | 1.152,544 | 1,899 | 2,563 |
| 100.000 | No medida por su costo cuadrático | 30,660 | 31,058 |

Con 10.000 ventas, `Set` tardó cerca de 607 veces menos que la versión de referencia en esta medición. A 100.000 ventas, las alternativas optimizadas tardaron cerca de 31 ms. La versión cuadrática no se ejecutó con ese tamaño: extrapolar su medición de 10.000 ventas da unos 115 segundos para 100.000 y cerca de 192 minutos para 1.000.000; esas cifras son proyecciones, no mediciones.

## Tiempo del reporte integrado

`node src/medirReporte.js` ejecuta tres veces el reporte completo para cada tamaño y comprueba que aparezcan todas las secciones, que cada ciudad aparezca en un solo grupo y que no haya `NaN` ni `undefined`.

| Entrada | Mediana del proceso completo |
| --- | ---: |
| Muestra del Día 1 (12 ventas) | 215,691 ms |
| Generador (100.000 ventas) | 598,105 ms |

La ejecución con 100.000 ventas cumple el límite de cinco segundos. Los valores de 12 ventas y 100.000 ventas incluyen el arranque de Node y la impresión del reporte.

## Proyección y riesgos

Con el catálogo actual de cinco productos generados y cuatro ciudades, el trabajo principal del reporte crece linealmente con `n`. Tomando como referencia los 598 ms medidos con 100.000 ventas, una proyección simple para 1.000.000 de ventas es de unos 6 segundos. Es una estimación lineal, no una medición; el tiempo real dependerá del equipo, la memoria y la salida de consola.

El mayor riesgo de tiempo, `clientesRecurrentes`, se conserva únicamente como referencia para contrastar métodos. El reporte v1.0 llama a `clientesRecurrentesMap`, por lo que no ejecuta el algoritmo cuadrático. Las agrupaciones usan memoria adicional que crece con las categorías o los clientes; esa memoria es el costo del acceso rápido y del conteo. El reporte no llama a `comboRegalo`, la búsqueda por fuerza bruta, ni a `mejorSemanaBruta`; ambas se mantienen para comparación y verificación.

## Reproducir las mediciones

Desde la raíz del repositorio:

```bash
node src/medirRecurrentes.js
node src/medirReporte.js
node src/reporte.js 100000
```
