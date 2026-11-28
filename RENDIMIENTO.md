# Rendimiento del motor de analítica — v0.2

## Alcance y método

Este informe analiza las funciones de Café Origen, las alternativas de consulta por ciudad y las utilidades usadas para medirlas. Las complejidades describen el peor caso al crecer `n`, el número de ventas. En agrupaciones, `c` es la cantidad de ciudades distintas, `p` la cantidad de productos distintos, `m` las ventas que cumplen un filtro y `r` los clientes recurrentes.

Los tiempos se midieron con un historial de 10.000 ventas generado por `generarVentas`. Se hizo una ejecución de calentamiento y se registró la mediana de tres ejecuciones con `process.hrtime.bigint()`. Los contadores de operaciones corresponden a `src/medir.js`. Las estimaciones para 1.000.000 de ventas escalan la mediana medida según el crecimiento de cada función: 100 veces para `O(n)`, 10.000 veces para `O(n²)` y una vez para `O(1)`. Los tiempos están expresados en milisegundos, salvo donde se indica otra unidad.

## Funciones del motor

| Función | Qué hace | Tiempo | Espacio adicional | Justificación | Medición con 10.000 ventas | Proyección a 1.000.000 |
| --- | --- | --- | --- | --- | ---: | ---: |
| `valorVenta` | Calcula cantidad por precio de una venta. | `O(1)` | `O(1)` | Hace una multiplicación y devuelve un número. | Se ejecuta por cada venta; su costo está incluido en los acumuladores. | `O(1)` por llamada. |
| `totalVendido` | Suma el valor de todas las ventas con un ciclo. | `O(n)` | `O(1)` | Un recorrido y un acumulador. | 1,389 ms; 10.000 operaciones instrumentadas. | 138,88 ms. |
| `unidadesVendidas` | Suma las cantidades con un ciclo. | `O(n)` | `O(1)` | Un recorrido y un acumulador. | 0,473 ms. | 47,33 ms. |
| `ventaMayor` | Devuelve el registro de mayor valor. | `O(n)` | `O(1)` | Compara cada registro mientras conserva un único máximo. | 0,415 ms; 20.000 operaciones instrumentadas. | 41,49 ms. |
| `ticketPromedio` | Promedia el valor de las ventas con cantidad positiva. | `O(n)` | `O(1)` | Un recorrido y dos acumuladores; no crea listas. | 0,800 ms. | 80,02 ms. |
| `ventasPorCiudad` | Suma las ventas de una ciudad con un ciclo. | `O(n)` | `O(1)` | Revisa cada ciudad y acumula coincidencias. | 1,264 ms. | 126,43 ms. |
| `totalVendidoM` | Suma valores usando `map` y `reduce`. | `O(n)` | `O(n)` | `map` crea un arreglo con un valor por venta. | 0,619 ms. | 61,85 ms. |
| `unidadesVendidasM` | Suma cantidades usando `map` y `reduce`. | `O(n)` | `O(n)` | `map` crea un arreglo de cantidades antes de sumar. | 1,050 ms. | 104,99 ms. |
| `ventasPorCiudadM` | Filtra por ciudad y suma los valores. | `O(n)` | `O(n)` | `filter` crea un arreglo de coincidencias; en el peor caso tiene `n` elementos. | 1,207 ms. | 120,71 ms. |
| `totalPorCiudad` | Agrupa el valor vendido por ciudad. | `O(n)` | `O(c)`; peor caso `O(n)` | Un `reduce` recorre las ventas y el objeto guarda una entrada por ciudad distinta. Con cuatro ciudades, el espacio es constante respecto a `n`. | 4,703 ms; 10.000 operaciones instrumentadas. | 470,31 ms con cuatro ciudades. |
| `unidadesPorProducto` | Agrupa unidades por producto. | `O(n)` | `O(p)`; peor caso `O(n)` | El objeto conserva una entrada por producto distinto; el catálogo actual tiene cinco. | 1,816 ms. | 181,58 ms con cinco productos. |
| `topProductosPorValor` | Agrupa valores, ordena y devuelve los primeros `k`. | `O(n + p log p)` | `O(p)`; peor caso `O(n)` | Agrupa durante un recorrido y ordena una copia de los pares. Con el catálogo actual (`p = 5`), el costo de ordenamiento es pequeño. | 1,502 ms. | 150,21 ms con cinco productos. |
| `ventasDelDia` | Devuelve las ventas de una fecha. | `O(n)` | `O(m)`; peor caso `O(n)` | `filter` examina toda la entrada y crea el arreglo del día. | 0,881 ms. | 88,14 ms. |
| `totalCiudadCadena` | Normaliza, filtra, calcula valores y suma con métodos. | `O(4n)`, simplificada a `O(n)` | `O(n)` | Recorre la colección con `map`, `filter`, `map` y `reduce`; crea tres arreglos intermedios. | 2,648 ms. | 264,84 ms. |
| `totalCiudadUnaPasada` | Suma una ciudad con un ciclo y un acumulador. | `O(n)` | `O(1)` | Un recorrido, sin arreglos intermedios. | 1,587 ms. | 158,69 ms. |
| `clientesRecurrentes` | Compara pares de ventas para hallar clientes repetidos. | `O(n²)` | `O(r)`; peor caso `O(n)` | Los ciclos anidados comparan `n(n − 1) / 2` parejas; `includes` busca dentro del arreglo de recurrentes. | 1.203,483 ms. | 12.034.830 ms, aproximadamente 200,58 min. |

## Funciones de generación e instrumentación

| Función | Tiempo | Espacio adicional | Evidencia con 10.000 ventas |
| --- | --- | --- | --- |
| `generarVentas` | `O(n)` | `O(n)` | 4,397 ms; crea y devuelve los 10.000 registros. Proyección lineal: 439,69 ms para un millón. |
| `enteroAleatorio` | `O(1)` por llamada | `O(1)` | Se llama un número fijo de veces por registro; el trabajo total del generador es `O(n)`. |
| `instrumentadas.valorVenta` | `O(1)` por llamada | `O(1)` | Cálculo aritmético usado por los contadores. |
| `totalVendidoInstrumentado` | `O(n)` | `O(1)` | 10.000 operaciones. |
| `ventaMayorInstrumentada` | `O(n)` | `O(1)` | 20.000 operaciones: una visita y una comparación por venta. |
| `totalPorCiudadInstrumentado` | `O(n)` | `O(c)`; peor caso `O(n)` | 10.000 operaciones; cuatro grupos de ciudad en estos datos. |
| `primeraVentaInstrumentada` | `O(1)` | `O(1)` | Una operación para cualquier tamaño de entrada. |
| `contarOperaciones` | La de la función recibida | `O(1)` adicional | Crea el contador y delega el cálculo en la función instrumentada. |
| `medirTiempo` | `O(n²)` | `O(n)` | Genera el historial y mide `clientesRecurrentes`; el arreglo generado ocupa espacio lineal. |

`formatearPesos` usa `O(1)` tiempo y espacio por valor. `mostrarResumenDia` tarda `O(n)` y conserva el arreglo filtrado de `m` ventas, por lo que usa `O(m)` espacio adicional (hasta `O(n)`).

## Proyección

La columna de proyección escala cada mediana de 10.000 ventas hasta 1.000.000 según la clase de crecimiento justificada en el código. Las funciones lineales quedan en el orden de decenas a cientos de milisegundos en esta estimación. `clientesRecurrentes` pasa de 1.203,483 ms a unos 200,58 minutos, porque el tamaño se multiplica por 100 y el trabajo cuadrático por 10.000. Esta proyección coincide en orden de magnitud con la estimación de MiniReto 6 basada en 16.000 ventas (221,68 minutos).

La proyección de `topProductosPorValor` supone el catálogo actual de cinco productos. Si la cantidad de productos distintos creciera junto con las ventas, habría que considerar también el término `p log p` del ordenamiento.

## Riesgos

1. **`clientesRecurrentes` — riesgo más alto.** Su costo es `O(n²)` y el tiempo proyectado para un millón de ventas supera tres horas. Compara repetidamente una venta con las posteriores.
2. **Funciones que crean arreglos proporcionales a las ventas.** `totalVendidoM`, `unidadesVendidasM`, `ventasPorCiudadM`, `ventasDelDia` y `totalCiudadCadena` tienen costo espacial `O(n)` en el peor caso. El uso de memoria crece con la entrada.
3. **Agrupaciones y ranking.** `totalPorCiudad`, `unidadesPorProducto` y `topProductosPorValor` guardan una entrada por categoría. Con los catálogos actuales el número de claves es pequeño; si aumentan las categorías, también crece su memoria y, en el ranking, el costo de ordenar.
4. **Recorridos lineales de una pasada.** `totalVendido`, `ventaMayor`, `ticketPromedio`, `ventasPorCiudad` y `totalCiudadUnaPasada` crecen como `O(n)`, pero usan memoria adicional constante. Son las alternativas más estables entre las consultas que recorren todos los registros.
5. **Acceso por índice.** `primeraVenta` se mantiene en `O(1)` tiempo y espacio, independiente del tamaño del historial.

El orden prioriza el crecimiento del tiempo y, después, la memoria adicional que aumenta con `n`.

## Plan de optimización

La primera función a optimizar es `clientesRecurrentes`. El trabajo repetido es comparar cada cliente con las ventas que aparecen después y volver a buscar clientes recurrentes en un arreglo con `includes`.

En una futura versión, un `Set` de clientes ya vistos y otro de clientes recurrentes permitirían recorrer las ventas una sola vez. Cada cliente se consulta en las estructuras de búsqueda y se agrega cuando aparece por segunda vez. El tiempo esperado pasaría a `O(n)` y la memoria adicional sería `O(u)`, donde `u` es la cantidad de clientes distintos. La mejora no se implementa en la versión 0.2.
