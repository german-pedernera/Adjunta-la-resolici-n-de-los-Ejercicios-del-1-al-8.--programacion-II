// German Andres Ramirez Pedernera - 2do año de la tecnicatura en diseño web y aplicaciones móviles - Programación II - Profe Lautaro

// ## 6. Filtrar objetos por propiedad
// Escribe una función llamada `filtrarPorEdad` que reciba un array de objetos con la estructura `{nombre, edad}` y devuelva solo aquellos con edad mayor o igual a 18.

// **Ejemplo de uso:**
// ```js
// const personas = [
//     { nombre: "Juan", edad: 16 },
//     { nombre: "Ana", edad: 22 },
//     { nombre: "Carlos", edad: 18 },
//     { nombre: "Luis", edad: 15 }
// ];

// console.log(filtrarPorEdad(personas));
// [{ nombre: "Ana", edad: 22 }, { nombre: "Carlos", edad: 18 }]
// ```

// Ejemplo de uso:
const personas = [
    { nombre: "Juan", edad: 16 },
    { nombre: "Ana", edad: 22 },
    { nombre: "Carlos", edad: 18 },
    { nombre: "Luis", edad: 15 }
];

function filtrarPorEdad(personas) {
    return personas.filter(persona => persona.edad >= 18); // con filter se recorre el array de personas y se devuelve un nuevo array con aquellos objetos que cumplen la condición de tener edad mayor o igual a 18. La función flecha dentro del filter evalúa cada objeto persona y retorna true si la edad es mayor o igual a 18, lo que hace que ese objeto sea incluido en el nuevo array resultante.
}

console.log(filtrarPorEdad(personas));
// [{ nombre: "Ana", edad: 22 }, { nombre: "Carlos", edad: 18 }]











