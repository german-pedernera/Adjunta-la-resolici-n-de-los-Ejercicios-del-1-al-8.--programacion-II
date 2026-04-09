// German Andres Ramirez Pedernera - 2do año de la tecnicatura en diseño web y aplicaciones móviles - Programación II - Profe Lautaro

// ## 4. Método "promedio" en una clase "Estudiante"
// Crea una clase `Estudiante` que reciba un nombre y un array de calificaciones en su constructor. Agrega un método `promedio()` que calcule el promedio de las calificaciones.

// **Ejemplo de uso:**
// ```js
// const estudiante = new Estudiante("Ana", [90, 80, 100, 70]);
// console.log(estudiante.promedio()); // 85
// ```

class Estudiante { // con class se define una clase en JavaScript
    constructor(nombre, calificaciones) { // con contructor se inicializan las propiedades de la clase
        this.nombre = nombre; // con this se hace referencia a la instancia actual de la clase
        this.calificaciones = calificaciones;
    }

    promedio() {
        const suma = this.calificaciones.reduce((acc, calificacion) => acc + calificacion, 0);
        return suma / this.calificaciones.length;
    }
}

// Ejemplo de uso:
const estudiante = new Estudiante("Ana", [90, 80, 100, 70]);
console.log(estudiante.promedio()); // 85






