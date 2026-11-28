# Bitácora — MiniReto 1: Primer tueste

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

