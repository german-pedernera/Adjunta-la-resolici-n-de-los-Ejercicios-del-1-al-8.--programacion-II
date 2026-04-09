// German Andres Ramirez Pedernera - 2do año de la tecnicatura en diseño web y aplicaciones móviles - Programación II - Profe Lautaro

/** ## 2. Función "mayorQue"
Escribe una función llamada `mayorQue` que reciba dos números y retorne cuál es mayor. Si son iguales, debe devolver `"Son iguales"`.

**Ejemplo de uso:**
```js
console.log(mayorQue(10, 5)); // 10
console.log(mayorQue(3, 8)); // 8
console.log(mayorQue(7, 7)); // "Son iguales"
``` */

function mayorQue(num1, num2) { // Definición de la función mayorQue que recibe dos números como parámetros
    if (num1 > num2) { // Si el primer número es mayor que el segundo
        return num1; // Retorna el primer número
    } else if (num2 > num1) { // Si el segundo número es mayor que el primero
        return num2; // Retorna el segundo número
    } else { // Si ambos números son iguales
        return "Son iguales"; // Retorna la cadena "Son iguales"
    }
}

// Ejemplo de uso:
console.log(mayorQue(10, 5)); // 10
console.log(mayorQue(3, 8)); // 8
console.log(mayorQue(7, 7)); // "Son iguales"

