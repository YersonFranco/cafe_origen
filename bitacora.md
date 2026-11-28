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

