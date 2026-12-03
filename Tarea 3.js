const catalogoProductos = [
    { nombre: "Laptop", precio: 800 },
    { nombre: "Mouse inalámbrico", precio: 25 },
    { nombre: "Monitor 27 pulgadas", precio: 240 },
    { nombre: "Alfombrilla de escritorio", precio: 15 },
    { nombre: "Teclado mecánico", precio: 120 }
];

console.log("=== Catálogo completo de productos ===");

// Función de orden superior forEach: recibe un callback flecha para imprimir
// cada producto sin modificar el arreglo original.
catalogoProductos.forEach((productoActual, indice) => {
    console.log(
        `${indice + 1}. Producto: ${productoActual.nombre} | Precio: $${productoActual.precio.toFixed(2)}`
    );
});

// Función de orden superior filter: evalúa cada objeto con un callback flecha
// y retorna un nuevo arreglo solo con los productos cuyo precio sea mayor a 100.
const productosMayorA100 = catalogoProductos.filter(
    (productoActual) => productoActual.precio > 100
);

console.log("\n=== Productos con precio mayor a $100 ===");
console.log(productosMayorA100);