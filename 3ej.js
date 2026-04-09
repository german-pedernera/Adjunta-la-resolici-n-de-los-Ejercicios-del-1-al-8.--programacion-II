// German Andres Ramirez Pedernera - 2do año de la tecnicatura en diseño web y aplicaciones móviles - Programación II - Profe Lautaro

/**## 3. Filtrar números pares
Escribe una función llamada `filtrarPares` que reciba un array de números y devuelva un nuevo array solo con los números pares.

**Ejemplo de uso:**
```js
console.log(filtrarPares([1, 2, 3, 4, 5, 6])); // [2, 4, 6] */

const numeros = [1, 2, 3, 4, 5, 6]; // Array de números de ejemplo

function filtrarPares(numeros) { // Definición de la función filtrarPares que recibe un array (numeros) como parámetro
    return numeros.filter(num => num % 2 === 0); // Utiliza el método filter para crear un nuevo array (numero) con solo los números pares
}

// Ejemplo de uso:
console.log(filtrarPares(numeros)); // [2, 4, 6]









