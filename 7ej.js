// German Andres Ramirez Pedernera - 2do año de la tecnicatura en diseño web y aplicaciones móviles - Programación II - Profe Lautaro

// ## 7. Contar el total de un carrito de compras
// Crea una función `calcularTotal` que reciba un array de objetos representando productos con las propiedades `{nombre, precio, cantidad}` y retorne el total a pagar.

// **Ejemplo de uso:**
// ```js
// const carrito = [
//     { nombre: "Laptop", precio: 1000, cantidad: 2 },
//     { nombre: "Mouse", precio: 50, cantidad: 3 },
//     { nombre: "Teclado", precio: 80, cantidad: 1 }
// ];

// console.log(calcularTotal(carrito)); // 2230
// ```

// Ejemplo de uso:
const carrito = [
    { nombre: "Laptop", precio: 1000, cantidad: 2 },
    { nombre: "Mouse", precio: 50, cantidad: 3 },
    { nombre: "Teclado", precio: 80, cantidad: 1 }
];

function calcularTotal(carrito) {
    return carrito.reduce((total, producto) => total + (producto.precio * producto.cantidad), 0);
}


console.log(calcularTotal(carrito)); // resultado al ejecutar en la terminal 2230

// La función calcularTotal utiliza el método reduce para iterar sobre cada producto en el carrito. En cada iteración, se multiplica el precio del producto por su cantidad y se suma al total acumulado. El segundo argumento de reduce (0) establece el valor inicial del total en cero. Al final, la función retorna el total a pagar por los productos en el carrito.   












