# Café Origen — Motor de analítica

Proyecto de Algoritmia 2 que analiza una muestra de 12 ventas de Café Origen mediante ciclos y métodos de arreglos. Calcula indicadores básicos, agrupa ventas por ciudad y producto, y genera un ranking de productos por valor vendido.

## Requisitos

- Node.js (versión LTS)

## Explorar los datos

Desde la raíz del proyecto, ejecuta:

```bash
node src/explorar.js
```

El script muestra la cantidad de registros, el primero y el último, el producto de la venta en el índice 4, las ciudades entre corchetes y la tabla completa.

Para comparar las versiones con ciclos y métodos y revisar las agrupaciones:

```bash
node src/verificar.js
```

## Estructura

```text
src/
  analitica.js
  datos.js
  explorar.js
  verificar.js
bitacora.md
README.md
```

Los datos de `src/datos.js` se mantienen tal como aparecen en la muestra, incluidos los espacios sobrantes en algunas ciudades y la venta con cantidad cero. Las decisiones de tratamiento están documentadas en `bitacora.md`.
