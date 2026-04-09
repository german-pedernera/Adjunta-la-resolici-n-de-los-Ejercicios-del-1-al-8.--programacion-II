// German Andres Ramirez Pedernera - 2do año de la tecnicatura en diseño web y aplicaciones móviles - Programación II - Profe Lautaro

// ## 5. Contar ocurrencias en un array
// Crea una función llamada `contarOcurrencias` que reciba un array y un valor, y retorne cuántas veces aparece ese valor en el array.

// **Ejemplo de uso:**
// ```js
// console.log(contarOcurrencias([1, 2, 3, 1, 4, 1], 1)); // 3
// console.log(contarOcurrencias(["a", "b", "a", "c", "a"], "a")); // 3
// ```

function contarOcurrencias(array, valor) {
    return array.reduce((contador, elemento) => {
        return elemento === valor ? contador + 1 : contador;
    }, 0);
}

// Ejemplo de uso:
console.log(contarOcurrencias([1, 2, 3, 1, 4, 1], 1)); // 3
console.log(contarOcurrencias(["a", "b", "a", "c", "a"], "a")); // 3


//atraves de reduce se recorre el array y se compara cada elemento con el valor buscado, si es igual se incrementa el contador, sino se mantiene igual. El contador se inicializa en 0.

//con el metodo ternario se evalua si el elemento actual es igual al valor buscado, si es asi se suma 1 al contador, sino se deja igual. Al final se retorna el contador con el total de ocurrencias encontradas.




