# Bitácora — Café Origen

## Diccionario de datos

Cada elemento de `ventas` representa una transacción de la muestra. El arreglo tiene 12 registros.

| Propiedad | Tipo en JavaScript | Significado |
| --- | --- | --- |
| `id` | número | Identificador de la transacción. |
| `fecha` | cadena de texto | Fecha de la venta en formato `AAAA-MM-DD`. |
| `cliente` | cadena de texto | Código del cliente asociado a la compra. |
| `producto` | cadena de texto | Nombre y presentación del producto vendido. |
| `ciudad` | cadena de texto | Ciudad asociada a la transacción, conservada como aparece en la fuente. |
| `cantidad` | número | Unidades compradas en la transacción. |
| `precio` | número | Precio por unidad en pesos colombianos. |

## Casos borde detectados

| Caso | Evidencia en la muestra | Decisión para el proyecto |
| --- | --- | --- |
| Ciudad con mayúsculas distintas y espacio final | Venta 5: `"medellín "`; venta 6: `"Bogotá "`. | Conservar el dato original en `datos.js`. Al comparar o agrupar, normalizar con `trim()` y `toLowerCase()`; para mostrar resultados, usar un nombre legible y consistente. |
| Cantidad igual a cero | Venta 8 (`id: 8`) tiene `cantidad: 0`. | Conservar la fila sin corregirla silenciosamente. No representa unidades ni aporta ingresos; excluirla del conteo de transacciones válidas para el ticket promedio. |
| Clientes que aparecen en más de una compra | C01 aparece en las ventas 1, 4 y 11; C02 en 2 y 7; C03 en 3 y 9. | No eliminar registros: cada fila es una transacción distinta. Los códigos repetidos representan clientes recurrentes y se tendrán en cuenta al hacer análisis por cliente. |

## Exploración realizada

El script `src/explorar.js` muestra el número de registros, el primero y el último, el producto de `ventas[4]` (índice 4, quinta venta) y la tabla completa. También imprime las ciudades entre corchetes para hacer visibles los espacios sobrantes.

## MiniReto 2 — Los números del día

### Planes en pseudocódigo

**`valorVenta(venta)`**

```text
Recibir una venta.
Multiplicar su cantidad por su precio unitario.
Devolver el resultado.
```

**`totalVendido(ventas)`**

```text
Iniciar total en 0.
Para cada venta del arreglo:
    Calcular cantidad por precio.
    Sumar el valor de la venta al total.
Devolver el total.
```

**`unidadesVendidas(ventas)`**

```text
Iniciar unidades en 0.
Para cada venta del arreglo:
    Sumar la cantidad de la venta a unidades.
Devolver unidades.
```

**`ventaMayor(ventas)`**

```text
Iniciar ventaMayor sin registro (nulo).
Para cada venta del arreglo:
    Si todavía no hay ventaMayor o el valor de la venta actual es mayor:
        Guardar la venta actual completa como ventaMayor.
Devolver ventaMayor.
```

**`ticketPromedio(ventas)`**

```text
Iniciar total y cantidadDeVentasValidas en 0.
Para cada venta del arreglo:
    Si la cantidad es mayor que 0:
        Sumar cantidad por precio al total.
        Aumentar cantidadDeVentasValidas en 1.
Si cantidadDeVentasValidas es 0, devolver 0.
Devolver total dividido entre cantidadDeVentasValidas.
```

**`ventasPorCiudad(ventas, ciudad)`**

```text
Normalizar ciudad: quitar espacios externos y pasar a minúsculas.
Iniciar total en 0.
Para cada venta del arreglo:
    Normalizar la ciudad de la venta de la misma manera.
    Si coincide con ciudad:
        Sumar cantidad por precio al total.
Devolver total.
```

### Decisiones para arreglos vacíos

| Función | Resultado con `[]` | Motivo |
| --- | --- | --- |
| `totalVendido` | `0` | No hay valores que acumular. |
| `unidadesVendidas` | `0` | No hay unidades en el arreglo. |
| `ventaMayor` | `null` | No existe un registro que pueda devolverse como máximo. |
| `ticketPromedio` | `0` | No hay ventas válidas para formar el denominador. |
| `ventasPorCiudad` | `0` | No hay ventas que correspondan a ninguna ciudad. |

`valorVenta` recibe una venta individual; para la primera venta, devuelve `84.000`.

### Trazas manuales

**Traza de `totalVendido(ventas)`**

| Venta (id) | `cantidad × precio` | Total acumulado |
| ---: | ---: | ---: |
| 1 | 84.000 | 84.000 |
| 2 | 26.000 | 110.000 |
| 3 | 95.000 | 205.000 |
| 4 | 42.000 | 247.000 |
| 5 | 135.000 | 382.000 |
| 6 | 52.000 | 434.000 |
| 7 | 120.000 | 554.000 |
| 8 | 0 | 554.000 |
| 9 | 90.000 | 644.000 |
| 10 | 168.000 | 812.000 |
| 11 | 95.000 | 907.000 |
| 12 | 78.000 | 985.000 |

La suma manual es `985.000`, igual al resultado del programa.

**Traza de `ventasPorCiudad(ventas, "Medellín")`**

| Venta (id) | Ciudad normalizada | Valor de la venta | Total de Medellín |
| ---: | --- | ---: | ---: |
| 1 | `medellín` | 84.000 | 84.000 |
| 4 | `medellín` | 42.000 | 126.000 |
| 5 | `medellín` | 135.000 | 261.000 |
| 11 | `medellín` | 95.000 | 356.000 |

Las demás ventas pertenecen a otras ciudades y no cambian el acumulado. El espacio final y las mayúsculas distintas se eliminan para comparar, por lo que el total manual es `356.000`.

### Comprobación de entradas

Para `ventasPorCiudad`, la ciudad consultada en estas comprobaciones es `"Medellín"`.

| Función | Arreglo completo | Una venta (`ventas[0]`) | Arreglo vacío |
| --- | ---: | ---: | ---: |
| `totalVendido` | `985.000` | `84.000` | `0` |
| `unidadesVendidas` | `21` | `2` | `0` |
| `ventaMayor` | Registro con `id: 10` (`168.000`) | Registro con `id: 1` (`84.000`) | `null` |
| `ticketPromedio` | `89.545,45` | `84.000` | `0` |
| `ventasPorCiudad` | `356.000` | `84.000` | `0` |

`ticketPromedio` usa 11 ventas válidas en la muestra: `985.000 ÷ 11 = 89.545,45`. La venta 8, cuya cantidad es 0, no se cuenta en el denominador.

## MiniReto 3 — Del ciclo al método

### Equivalencia entre ciclos y métodos

| Indicador | Versión con ciclo | Versión con métodos | Resultado con la muestra |
| --- | --- | --- | ---: |
| Total vendido | `totalVendido` | `totalVendidoM` | `985.000` |
| Unidades vendidas | `unidadesVendidas` | `unidadesVendidasM` | `21` |
| Ventas por ciudad | `ventasPorCiudad` | `ventasPorCiudadM` | Medellín: `356.000`; Bogotá: `276.000`; Cali: `185.000`; Pereira: `168.000` |

### Preguntas sobre las colecciones

| Función | ¿Qué recorro? | ¿Qué filtro? | ¿Qué transformo? | ¿Qué acumulo? | ¿Cómo agrupo? |
| --- | --- | --- | --- | --- | --- |
| `totalVendidoM` | Todas las ventas. | Nada. | Cada venta se convierte en su valor (`cantidad × precio`) con `map`. | Los valores con `reduce`, iniciado en `0`. | No agrupa. |
| `unidadesVendidasM` | Todas las ventas. | Nada. | Cada venta se convierte en su cantidad con `map`. | Las cantidades con `reduce`, iniciado en `0`. | No agrupa. |
| `ventasPorCiudadM` | Las ventas para seleccionar las de la ciudad consultada. | Ciudad normalizada con `trim()` y `toLowerCase()`. | Cada venta coincidente aporta `cantidad × precio`. | Los valores coincidentes con `reduce`, iniciado en `0`. | No agrupa; calcula una ciudad por llamada. |
| `totalPorCiudad` | Todas las ventas. | Nada. | El nombre de ciudad se normaliza y se presenta con inicial mayúscula. | El valor de venta en la clave de su ciudad. | Usa un objeto cuyas claves son las ciudades. |
| `unidadesPorProducto` | Todas las ventas. | Nada. | El nombre de cada producto se usa como clave. | La cantidad en la clave del producto. | Usa un objeto cuyas claves son los productos. |
| `topProductosPorValor` | Todas las ventas. | Conserva los primeros `k` después de ordenar por valor descendente. | Convierte los totales agrupados en pares `[producto, valor]` mediante `Object.entries`. | El valor vendido por producto durante la agrupación. | Agrupa por producto; luego ordena los pares y selecciona el top `k`. |

### Resultados de agrupación y ranking

`totalPorCiudad` devuelve cuatro grupos: Medellín (`356.000`), Bogotá (`276.000`), Cali (`185.000`) y Pereira (`168.000`). Las variantes de escritura `medellín ` y `Bogotá ` se integran con sus ciudades respectivas.

`unidadesPorProducto` devuelve: Origen Huila 500 g (`7`), Origen Nariño 250 g (`6`), Prensa francesa (`2`), Origen Sierra 500 g (`5`) y Molino manual (`1`).

`topProductosPorValor(ventas, 3)` devuelve, de mayor a menor: Origen Huila 500 g (`294.000`), Origen Sierra 500 g (`225.000`) y Prensa francesa (`190.000`). El ordenamiento opera sobre una copia de los pares, así que `ventas` conserva su orden original.

`src/verificar.js` compara los indicadores implementados con ciclos y métodos para la muestra y las cuatro ciudades. También comprueba los totales agrupados, el top 3 y que el arreglo de ventas no cambie de orden.

## MiniReto 4 — Analítica v0.1: el primer reporte

### Errores reportados y depuración

**1. Bogotá aparece dos veces en el reporte**

- **Síntoma:** el reporte muestra dos grupos para Bogotá.
- **Entrada que lo produce:** las ciudades de las ventas 2, 6, 7 y 12 incluyen `"Bogotá"` y `"Bogotá "`.
- **Hipótesis:** la agrupación usa el texto original como clave y considera distintos los nombres con espacios finales.
- **Prueba realizada:** la agrupación con la cadena original produce dos claves distintas:

  ```js
  const gruposSinNormalizar = ventas.reduce((grupos, venta) => {
    const ciudad = venta.ciudad;
    grupos[ciudad] = (grupos[ciudad] || 0) + valorVenta(venta);
    return grupos;
  }, {});

  Object.keys(gruposSinNormalizar).filter(
    (ciudad) => ciudad.trim().toLowerCase() === "bogotá",
  );
  // ["Bogotá", "Bogotá "]
  ```

  Con `totalPorCiudad(ventas)`, el resultado tiene cuatro ciudades y una sola clave `Bogotá`, con total de `276.000`.
- **Causa:** los espacios sobrantes hacen que dos cadenas que representan la misma ciudad se conviertan en claves distintas.
- **Corrección:** `totalPorCiudad` quita espacios externos con `trim()`, normaliza el texto para agrupar y presenta una sola etiqueta legible. La verificación confirma cuatro grupos y ningún duplicado.

**2. El ticket promedio de un día sin ventas da `NaN`**

- **Síntoma:** el promedio del día sin ventas no es un número.
- **Entrada que lo produce:** `ventasDelDia(ventas, "2026-09-07")` devuelve un arreglo vacío.
- **Hipótesis:** el cálculo divide el total entre la cantidad de ventas del día, que es cero.
- **Prueba realizada:** para el arreglo vacío, el total es `0` y la cantidad de ventas es `0`; la división `0 / 0` produce `NaN`. Con el mismo arreglo, `ticketPromedio` devuelve `0`:

  ```js
  const ventasVacias = ventasDelDia(ventas, "2026-09-07");
  const total = ventasVacias.reduce(
    (acumulado, venta) => acumulado + valorVenta(venta),
    0,
  );
  Number.isNaN(total / ventasVacias.length); // true
  ticketPromedio(ventasVacias); // 0
  ```
- **Causa:** el cálculo no contempla el caso en que no hay transacciones válidas para el denominador.
- **Corrección:** `ticketPromedio` cuenta únicamente ventas con cantidad mayor que cero y devuelve `0` si no hay ventas válidas. El reporte muestra “Sin ventas registradas” y valores en cero para el 7 de septiembre de 2026.

### Reporte integrado

`src/reporte.js` presenta el resumen general, las ventas por ciudad, las unidades por producto y el top 3 de productos por valor. También compara el 5 de septiembre de 2026, que tiene ventas, con el 7 de septiembre, que no tiene ventas. Los valores monetarios se muestran con formato colombiano mediante `toLocaleString("es-CO")`.

## Día 2 — Análisis de algoritmos y Big O

### MiniReto 5 — Predicción antes de medir

Se cuenta una operación por cada venta que visita `totalVendido` y `totalPorCiudad`. Para `ventaMayor` se cuentan dos: la visita y la comparación del máximo. `primeraVenta` cuenta una consulta al índice cero.

| Función | Predicción de operaciones | Si `n` se multiplica por 10 |
| --- | --- | --- |
| `totalVendido` | `n` | Las operaciones se multiplican por 10; crecimiento `O(n)`. |
| `ventaMayor` | `2n` | Las operaciones se multiplican por 10; crecimiento `O(n)`. |
| `totalPorCiudad` | `n` | Las operaciones se multiplican por 10; crecimiento `O(n)`. |
| `primeraVenta` | `1` | Las operaciones no cambian; crecimiento `O(1)`. |

### Medición de operaciones

`generarVentas(n)` crea exactamente `n` registros con los campos del historial de Café Origen. La cantidad está entre 1 y 5, y los productos, sus precios y las ciudades se eligen de listas fijas. El identificador de cliente se genera entre 1 y `n / 3` (con un mínimo de un cliente).

| `n` | `totalVendido` | `ventaMayor` | `totalPorCiudad` | `primeraVenta` |
| ---: | ---: | ---: | ---: | ---: |
| 100 | 100 | 200 | 100 | 1 |
| 1.000 | 1.000 | 2.000 | 1.000 | 1 |
| 10.000 | 10.000 | 20.000 | 10.000 | 1 |
| 100.000 | 100.000 | 200.000 | 100.000 | 1 |

Los resultados coinciden con la predicción: al multiplicar `n` por 10, las operaciones de `totalVendido`, `ventaMayor` y `totalPorCiudad` también se multiplican por 10. Las tres funciones son `O(n)`; el factor 2 de `ventaMayor` no cambia su clase de crecimiento. `primeraVenta` mantiene una operación con todos los tamaños, por lo que es `O(1)`. La medición cuenta visitas y comparaciones según la convención declarada en la tabla de predicción; no mide segundos.

### MiniReto 6 — El reporte que se volvió lento

La función `clientesRecurrentes` compara cada venta con las que aparecen después y devuelve una sola vez cada código de cliente que se repite.

#### Traza con cinco ventas

Clientes de ejemplo: `[C01, C02, C01, C03, C02]`. Cada pareja de posiciones se compara una vez.

| Índice `i` | Índices `j` comparados | Comparaciones de esa vuelta | Acumulado |
| ---: | --- | ---: | ---: |
| 0 | 1, 2, 3, 4 | 4 | 4 |
| 1 | 2, 3, 4 | 3 | 7 |
| 2 | 3, 4 | 2 | 9 |
| 3 | 4 | 1 | 10 |
| 4 | Ninguno | 0 | 10 |

La función devuelve `[C01, C02]`. En general, compara `n × (n − 1) / 2` parejas; el crecimiento es cuadrático, `O(n²)`.

#### Resultados de tiempo

Mediciones con historiales generados. Los tiempos se registran en milisegundos.

| `n` | Tiempo medido |
| ---: | ---: |
| 1.000 | 17,858 ms |
| 2.000 | 60,702 ms |
| 4.000 | 172,341 ms |
| 8.000 | 754,502 ms |
| 16.000 | 3.405,059 ms |

Los factores observados al duplicar `n` fueron aproximadamente 3,4; 2,8; 4,4 y 4,5. La variación depende de la ejecución, pero el aumento se aproxima al patrón cuadrático: duplicar la entrada multiplica el trabajo por cerca de cuatro.

#### Proyecciones

Usando la medición de 16.000 ventas y el crecimiento `O(n²)`:

| Tamaño | Factor frente a 16.000 | Tiempo estimado |
| ---: | ---: | ---: |
| 100.000 | `(100.000 / 16.000)²` | 133,01 s (aprox. 2 min 13 s) |
| 1.000.000 | `(1.000.000 / 16.000)²` | 221,68 min (aprox. 3 h 42 min) |

No se ejecutaron 100.000 ventas porque la estimación supera el límite de dos minutos indicado para la prueba. La proyección de un millón se calcula a partir del tiempo medido para 16.000 ventas.

#### Costo de `includes`

`recurrentes.includes(cliente)` también puede recorrer el arreglo `recurrentes`. En esta función solo se consulta después de encontrar dos ventas del mismo cliente, por el cortocircuito de `&&`; añade trabajo a la búsqueda, pero la función mantiene crecimiento cuadrático. Si esa búsqueda se ejecutara en cada pareja, sin la condición previa, el costo podría llegar a `O(n³)`.

#### Conclusión para el negocio

El reporte compara cada compra con las que vienen después para encontrar clientes que repiten. Cuando se duplica el historial, el trabajo crece cerca de cuatro veces. Por eso una operación que responde rápido con pocas ventas puede tardar varios minutos cuando el historial anual aumenta; antes de conectarla al marketplace necesita una estrategia que evite repetir comparaciones.

### MiniReto 7 — Tiempo, memoria y cadenas de métodos

#### Versiones de total por ciudad

`totalCiudadCadena(ventas, ciudad)` normaliza con `map`, selecciona la ciudad con `filter`, calcula el valor con otro `map` y suma con `reduce`. Crea tres arreglos: el primero con las ventas normalizadas, el segundo con las coincidencias y el tercero con sus valores.

`totalCiudadUnaPasada(ventas, ciudad)` recorre las ventas con `for...of`, compara la ciudad normalizada y acumula el valor en una variable. No crea arreglos intermedios.

| Versión | Recorridos de la cadena | Arreglos nuevos | Complejidad temporal | Complejidad espacial |
| --- | ---: | ---: | --- | --- |
| `totalCiudadCadena` | 4 (`map`, `filter`, `map`, `reduce`; hasta `n` elementos en cada paso) | 3 | `O(4n)`, se simplifica a `O(n)` | `O(n)` |
| `totalCiudadUnaPasada` | 1 | 0 | `O(n)` | `O(1)` |

La verificación con 10.000 ventas generadas confirmó que ambas funciones devuelven el mismo total para Medellín. También confirmó que el arreglo mantiene su orden después de las llamadas.

#### Complejidad espacial del motor

En las agrupaciones, `c` representa el número de ciudades distintas, `p` el de productos distintos, `m` las ventas que cumplen un filtro y `r` los clientes recurrentes encontrados. Estas cantidades no superan `n`, el número de ventas.

| Función | Tiempo | Memoria adicional | Justificación |
| --- | --- | --- | --- |
| `valorVenta` | `O(1)` | `O(1)` | Calcula un producto y devuelve un número. |
| `totalVendido`, `unidadesVendidas`, `ventaMayor`, `ticketPromedio`, `ventasPorCiudad` | `O(n)` | `O(1)` | Recorren con ciclos y guardan acumuladores o un registro máximo. |
| `totalVendidoM`, `unidadesVendidasM` | `O(n)` | `O(n)` | `map` crea un arreglo proporcional a las ventas; `reduce` devuelve un escalar. |
| `ventasPorCiudadM` | `O(n)` | `O(n)` | `filter` crea un arreglo de coincidencias, que en el peor caso puede tener `n` ventas. |
| `totalCiudadCadena` | `O(n)` | `O(n)` | Crea tres arreglos intermedios de hasta `n` elementos. |
| `totalCiudadUnaPasada` | `O(n)` | `O(1)` | Solo conserva la ciudad consultada y el acumulador. |
| `totalPorCiudad`, `totalPorCiudadInstrumentado` | `O(n)` | `O(c)`; peor caso `O(n)` | El objeto conserva un total por cada ciudad distinta; con cuatro ciudades es constante respecto a `n`. |
| `unidadesPorProducto` | `O(n)` | `O(p)`; peor caso `O(n)` | El diccionario guarda una entrada por producto distinto; el catálogo actual tiene cinco. |
| `topProductosPorValor` | `O(n + p log p)` | `O(p)`; peor caso `O(n)` | Agrupa por producto y ordena una copia de los pares. |
| `ventasDelDia` | `O(n)` | `O(m)`; peor caso `O(n)` | `filter` devuelve las ventas de la fecha solicitada. |
| `clientesRecurrentes` | `O(n²)` | `O(r)`; peor caso `O(n)` | Conserva los códigos de clientes que se repiten. |
| `generarVentas` | `O(n)` | `O(n)` | Construye y devuelve `n` registros. |
| `totalVendidoInstrumentado`, `ventaMayorInstrumentada` | `O(n)` | `O(1)` | Recorren las ventas y modifican el contador recibido. |
| `primeraVentaInstrumentada`, `enteroAleatorio`, `instrumentadas.valorVenta` | `O(1)` | `O(1)` | Acceden a un índice, seleccionan un entero o calculan un valor. |
| `medirTiempo` | `O(n²)` | `O(n)` | Genera las ventas y ejecuta `clientesRecurrentes`; el historial ocupa espacio lineal. |
| `contarOperaciones` | La de la función recibida | `O(1)` adicional | Inicializa un contador y delega el recorrido a la función instrumentada. |
| `formatearPesos` | `O(1)` | `O(1)` | Formatea un único valor monetario. |
| `mostrarResumenDia` | `O(n)` | `O(m)`; peor caso `O(n)` | Filtra las ventas del día y analiza el subconjunto resultante. |

`O(4n)` se simplifica a `O(n)` porque Big O omite factores constantes. Ambas versiones recorren la entrada en tiempo lineal, pero la cadena conserva arreglos proporcionales al tamaño de los datos, mientras que la versión de una pasada utiliza memoria constante. Para consultas por ciudad en un servidor con memoria limitada, se elige `totalCiudadUnaPasada`; `totalCiudadCadena` se conserva para comparar legibilidad y recursos. El reporte general sigue usando `totalPorCiudad`, que agrupa todas las ciudades en una sola pasada.

### MiniReto 8 — Informe de rendimiento v0.2

`RENDIMIENTO.md` clasifica las funciones del motor en tiempo y espacio y justifica cada clase según sus recorridos, arreglos intermedios, diccionarios y ciclos anidados. Las mediciones de las funciones de negocio se hicieron con 10.000 ventas generadas; las proyecciones a un millón escalan las medianas de tres ejecuciones según su complejidad.

El mayor riesgo es `clientesRecurrentes`, con una proyección cercana a 200,58 minutos para un millón de ventas. En el MiniReto 9 se implementan alternativas con `Set` y `Map` para evitar volver a comparar todas las ventas.

### MiniReto 9 — Clientes recurrentes en tiempo lineal

#### Método de resolución

1. **Entender:** la entrada es un arreglo de ventas; la salida es una lista sin duplicados con los códigos de clientes que aparecen más de una vez. El orden puede variar. La solución debe procesar 100.000 ventas en menos de un segundo.
2. **Ejemplos y casos borde:** la muestra del Día 1 debe devolver C01, C02 y C03. Un arreglo vacío devuelve `[]`; un único cliente sin repetición no aparece; varias compras del mismo cliente deben incluirlo una sola vez.
3. **Fuerza bruta:** `clientesRecurrentes` compara cada venta con las posteriores. Hace `n(n − 1) / 2` comparaciones y su tiempo es `O(n²)`.
4. **Optimizar:** almacenar los clientes vistos permite responder búsquedas en tiempo constante promedio. La versión con `Set` usa un conjunto de vistos y otro para no repetir los recurrentes. La versión con `Map` cuenta las compras de cada cliente y luego selecciona los que tienen más de una.
5. **Implementar:** las dos funciones optimizadas están en `src/optimizadas.js`; la función original se conserva en `src/recurrentes.js` como referencia.
6. **Probar y analizar:** `src/verificar.js` compara los resultados ordenados de las tres versiones con la muestra y con 5.000 ventas generadas. `src/medirRecurrentes.js` registra la mediana de tres ejecuciones con tamaños crecientes.

#### Equivalencia de resultados

La comparación se hace ordenando copias de los resultados, porque la versión original incorpora cada cliente al encontrar su primera pareja, la de `Set` al detectar su segunda compra y la de `Map` al recorrer las claves agrupadas. El orden de salida no cambia el conjunto de clientes recurrentes.

| Datos de entrada | Resultado esperado | Comparación |
| --- | --- | --- |
| Muestra del Día 1 (12 ventas) | C01, C02, C03 | Las tres versiones coinciden. |
| 5.000 ventas generadas | Clientes con más de una compra | Las tres versiones coinciden al comparar resultados ordenados. |

#### Mediciones

Mediana de tres ejecuciones registrada durante el MiniReto 9; se excluye el tiempo de generación de datos. Los tiempos pueden variar entre ejecuciones y equipos. La comparación de la ejecución final v1.0 se encuentra en `RENDIMIENTO.md`.

| Ventas | Original `O(n²)` | `Set` `O(n)` | `Map` `O(n)` |
| ---: | ---: | ---: | ---: |
| 1.000 | 14,559 ms | 0,924 ms | 0,545 ms |
| 10.000 | 1.320,167 ms | 1,888 ms | 2,014 ms |
| 100.000 | Omitida por costo cuadrático | 32,356 ms | 25,823 ms |

Con 100.000 ventas, las versiones optimizadas cumplen el objetivo de menos de un segundo en esta medición. No se ejecutó la versión original con ese tamaño porque ya tarda aproximadamente 1,32 segundos con 10.000 ventas y su crecimiento es cuadrático.

#### Complejidad y decisión

| Versión | Tiempo | Memoria adicional | Motivo |
| --- | --- | --- | --- |
| `clientesRecurrentes` | `O(n²)` | `O(r)`; peor caso `O(n)` | Compara parejas de ventas y conserva clientes recurrentes. |
| `clientesRecurrentesSet` | `O(n)` esperado | `O(u + r)`; peor caso `O(n)` | Recorre una vez y almacena clientes vistos y recurrentes. |
| `clientesRecurrentesMap` | `O(n)` esperado | `O(u + r)`; peor caso `O(n)` | Cuenta por cliente en un `Map` y construye la lista de recurrentes. |

`u` es el número de clientes distintos y `r` el de clientes recurrentes. Las versiones optimizadas usan memoria proporcional a los clientes para evitar el crecimiento cuadrático del tiempo; en promedio, las búsquedas e inserciones de `Set` y `Map` son constantes. Se conservan ambas: `Set` expresa directamente la detección de repetidos y `Map` deja disponible el conteo de compras para análisis posteriores.

### MiniReto 10 — Combos de regalo y frecuencias

#### Catálogo y combo de regalo

`src/catalogo.js` representa los ocho productos como objetos con las propiedades `producto` y `precio`. `comboRegalo` prueba cada pareja de posiciones una sola vez y sirve como referencia de fuerza bruta. `comboRegaloMap` recorre el catálogo una vez: primero consulta si ya guardó el precio complementario y después registra el producto actual. La consulta previa evita combinar un producto consigo mismo cuando el valor objetivo es el doble de su precio. Solo se aceptan nombres de producto distintos.

Traza manual para el valor de `87.000`:

| Producto actual | Precio | Complemento buscado | Decisión |
| --- | ---: | ---: | --- |
| Origen Nariño 250 g | 26.000 | 61.000 | No está; guardar el producto. |
| Origen Huila 500 g | 42.000 | 45.000 | No está; guardar el producto. |
| Origen Sierra 500 g | 45.000 | 42.000 | Está guardado; devolver Huila 500 g y Sierra 500 g. |

La búsqueda con `61.000` devuelve Origen Nariño 250 g y Taza de cerámica. Para `10.000`, un catálogo vacío o cuando no existe una pareja, ambas funciones devuelven `null`.

#### Frecuencias y cliente único

`productoEstrellaPorCiudad` normaliza espacios y mayúsculas de las ciudades y cuenta en mapas anidados las apariciones de cada producto. Para este conteo solo se consideran ventas con `cantidad` mayor que cero, pues una fila con cero unidades no representa una compra. Si hay empate, se conserva el producto que apareció primero en el historial. Así, Cali queda con Prensa francesa: empata con Origen Sierra 500 g, pero aparece antes. Los resultados son Medellín → Origen Huila 500 g (2), Bogotá → Origen Nariño 250 g (3), Cali → Prensa francesa (1) y Pereira → Origen Huila 500 g (1).

`primerClienteUnico` hace dos recorridos: primero usa un `Map` para contar compras por cliente; luego vuelve al arreglo en su orden original y devuelve el primer código cuyo conteo es uno. Con la muestra devuelve C04. Si no hay ventas o todos los clientes repiten, devuelve `null`.

#### Complejidad y comprobaciones

| Función | Tiempo esperado | Memoria adicional | Justificación |
| --- | --- | --- | --- |
| `comboRegalo` | `O(m²)` | `O(1)` | Revisa todas las parejas del catálogo. |
| `comboRegaloMap` | `O(m)` | `O(m)` | Recorre el catálogo una vez y guarda precios vistos. Las operaciones de `Map` son constantes en promedio. |
| `productoEstrellaPorCiudad` | `O(n)` esperado | `O(n)` | Cuenta ventas en mapas de ciudad y producto, y luego elige el máximo de cada grupo. |
| `primerClienteUnico` | `O(n)` esperado | `O(u)` | Cuenta los `u` clientes distintos en un `Map` y recorre de nuevo las ventas. |

`m` es la cantidad de productos del catálogo, `n` la cantidad de ventas y `u` la cantidad de clientes distintos. La verificación automática confirma el combo de 87.000, el de 61.000, la ausencia de combinación, la regla de productos distintos, las estrellas por ciudad y su desempate, el cliente C04 y los casos de entrada vacía o sin cliente único.

### MiniReto 11 — La mejor racha y el presupuesto exacto

#### Mejor semana

`mejorSemanaBruta(dias, k)` suma desde cero cada bloque de `k` días. `mejorSemana(dias, k)` suma la primera ventana y, al avanzar, añade el día que entra y resta el que sale. Ambas devuelven `{ total, diaInicio }`, con el día de inicio contado desde 1. Si `k` no es un entero positivo o supera la cantidad de días, devuelven `null`. En caso de empate se conserva la primera ventana.

Con los primeros tres bloques de siete días de la muestra, las trazas manuales son:

| Días | Total (miles de pesos) |
| --- | ---: |
| 1–7 | 3.230 |
| 2–8 | 3.210 |
| 3–9 | 3.090 |

El mejor bloque en los datos adjuntos inicia el día 14 y suma 3.690 (miles de pesos), es decir, $3.690.000. La lista de la imagen contiene 29 valores diarios. La transcripción menciona una mejor semana del día 24 al 30 con $3.670.000, pero ese intervalo no puede comprobarse con la lista adjunta porque falta un valor; al usar exactamente los datos visibles, el máximo obtenido es el de los días 14–20.

#### Par más cercano al presupuesto

`parMasCercano(precios, presupuesto)` ordena una copia numérica de los precios, coloca un puntero en cada extremo y ajusta los punteros según la suma. Devuelve `{ precios: [precioA, precioB], total }` para el par válido más alto o `null` si ningún par cabe. El arreglo recibido conserva su orden.

Traza para el presupuesto de $100.000 con precios ordenados en pesos:

| Precio menor | Precio mayor | Suma | Decisión |
| ---: | ---: | ---: | --- |
| 18.000 | 120.000 | 138.000 | Supera el presupuesto; mover el puntero derecho. |
| 18.000 | 95.000 | 113.000 | Supera el presupuesto; mover el puntero derecho. |
| 18.000 | 79.000 | 97.000 | Cabe; guardar el par y mover el puntero izquierdo. |
| 26.000 | 79.000 | 105.000 | Supera el presupuesto; mover el puntero derecho. |
| 26.000 | 45.000 | 71.000 | Cabe; conservar 97.000 como mejor suma. |

La función devuelve $97.000: Filtros de papel x100 ($18.000) y Origen Huila 1 kg ($79.000). Para $140.000 devuelve $140.000, con Origen Sierra 500 g ($45.000) y Prensa francesa ($95.000). Para $40.000 devuelve `null`, ya que los dos precios menores suman $44.000.

#### Complejidad y mediciones

| Función | Tiempo | Memoria adicional | Justificación |
| --- | --- | --- | --- |
| `mejorSemanaBruta(dias, k)` | `O(n × k)`; `O(n)` si `k` es fijo | `O(1)` | Vuelve a sumar cada ventana desde cero. |
| `mejorSemana(dias, k)` | `O(n)` | `O(1)` | Recorre una vez para sumar la primera ventana y actualizarla. |
| `parMasCercano(precios, presupuesto)` | `O(p log p)` | `O(p)` | Ordena una copia en `O(p log p)`; el recorrido de dos punteros es `O(p)`. |

`n` representa los días y `p` los precios. Con 100.000 días generados y `k = 7`, la mediana de tres ejecuciones fue 1,597 ms para la fuerza bruta y 0,354 ms para la ventana deslizante. Las dos versiones devolvieron el mismo total y el mismo día inicial. El script `src/medirMiniReto11.js` repite la comparación; los tiempos dependen del equipo y de la ejecución.

### MiniReto 12 — Analítica Café Origen v1.0

`src/reporte.js` integra las funciones del motor y muestra en una sola ejecución el resumen general, ventas por ciudad, unidades por producto, top 3 por valor, clientes recurrentes, producto estrella por ciudad, combo de regalo, cliente para cupón, mejor semana y combo corporativo bajo presupuesto. Usa `clientesRecurrentesMap`, `comboRegaloMap`, `productoEstrellaPorCiudad`, `primerClienteUnico`, `mejorSemana` y `parMasCercano`; no ejecuta las versiones cuadráticas de referencia.

Sin argumentos, el reporte utiliza las 12 ventas reales del Día 1. Con un entero opcional, `src/generador.js` construye ese número de ventas, por ejemplo `node src/reporte.js 100000`. Si el día no tiene registros, los indicadores devuelven cero y el reporte lo indica con claridad. Las ciudades se agrupan normalizadas y los cálculos no producen `NaN` ni `undefined`; `src/medirReporte.js` también confirma que cada ciudad aparezca en un solo grupo.

La comparación de rendimiento en `RENDIMIENTO.md` documenta el cambio de la búsqueda cuadrática de clientes a las alternativas lineales con `Set` y `Map`, las mediciones del reporte completo y la proyección a un millón de ventas. En esta ejecución con Node.js v24.22.3, el reporte de 100.000 ventas tardó una mediana de 598,105 ms, incluyendo generación, inicio de Node y salida por consola. La prueba con 12 ventas tardó 215,691 ms.

#### Resumen de construcción de la semana

| MiniReto | Componente construido | Estrategia aplicada |
| ---: | --- | --- |
| 1 | Repositorio, arreglo de ventas, exploración y diccionario de datos. | Inspección de registros y documentación de casos borde antes de calcular. |
| 2 | Indicadores básicos con ciclos. | Contadores, acumuladores, máximo y decisiones explícitas para entradas vacías. |
| 3 | Agrupaciones y ranking con métodos de arreglos. | `map`, `filter`, `reduce` y ordenamiento; comprobación frente a los ciclos. |
| 4 | Primer reporte por consola (v0.1). | Integración y depuración de ciudades duplicadas y promedio sin ventas. |
| 5 | Generador de datos y contadores de operaciones. | Predicción de crecimiento y medición a distintos tamaños. |
| 6 | Diagnóstico de clientes recurrentes. | Fuerza bruta, ciclos anidados, trazas y proyección cuadrática. |
| 7 | Comparación de memoria en consultas por ciudad. | Cadena de métodos frente a recorrido de una pasada. |
| 8 | Informe v0.2 de rendimiento. | Clasificación temporal y espacial, evidencia, riesgos y plan de optimización. |
| 9 | Clientes recurrentes con `Set` y `Map`. | Eliminar búsquedas repetidas y comparar resultados equivalentes. |
| 10 | Combos de regalo, frecuencias por ciudad y cliente de compra única. | Complemento con `Map`, conteo de frecuencias y recorridos ordenados. |
| 11 | Mejor semana y par de precios cercano al presupuesto. | Ventana deslizante y dos punteros sobre una copia ordenada. |
| 12 | Reporte integrado v1.0, README y rendimiento actualizado. | Componer las versiones optimizadas, medir el producto completo y documentar cómo ejecutarlo. |

El método aplicado en los retos de optimización fue entender entradas, salidas y restricciones; resolver ejemplos y casos borde; definir una versión directa; identificar el trabajo repetido; optimizar; y verificar tanto los resultados como las complejidades. El lanzamiento queda listo para revisión y commit de versión v1.0.

