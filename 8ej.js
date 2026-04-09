// German Andres Ramirez Pedernera - 2do año de la tecnicatura en diseño web y aplicaciones móviles - Programación II - Profe Lautaro

// ## 8. Agrupar personas por ciudad
// Crea una función `agruparPorCiudad` que reciba un array de objetos con la estructura `{nombre, ciudad}` y retorne un objeto donde las claves sean las ciudades y los valores sean arrays con los nombres de las personas de cada ciudad.

// **Ejemplo de uso:**
// ```js
// const personas = [
//     { nombre: "Juan", ciudad: "Madrid" },
//     { nombre: "Ana", ciudad: "Barcelona" },
//     { nombre: "Carlos", ciudad: "Madrid" },
//     { nombre: "Luis", ciudad: "Sevilla" },
//     { nombre: "Elena", ciudad: "Barcelona" }
// ];

// console.log(agruparPorCiudad(personas));
// {
//     Madrid: ["Juan", "Carlos"],
//     Barcelona: ["Ana", "Elena"],
//     Sevilla: ["Luis"]
// }

//vector de objetos:
const personas = [
    { nombre: "Juan", ciudad: "Madrid" },
    { nombre: "Ana", ciudad: "Barcelona" },
    { nombre: "Carlos", ciudad: "Madrid" },
    { nombre: "Luis", ciudad: "Sevilla" },
    { nombre: "Elena", ciudad: "Barcelona" }
];

// función para agrupar por ciudad:
function agruparPorCiudad(personas) {

    return personas.reduce((agrupado, persona) => {
        const ciudad = persona.ciudad;
        const nombre = persona.nombre;

        if (!agrupado[ciudad]) { // si la ciudad aún no existe como clave en el objeto agrupado, se crea un nuevo array para esa ciudad
            agrupado[ciudad] = []; // se inicializa un nuevo array para esa ciudad
        }
        agrupado[ciudad].push(nombre); // se agrega el nombre de la persona al array correspondiente a su ciudad
        return agrupado;
    }, {}); // el segundo argumento de reduce ({}) establece el valor inicial del objeto agrupado como un objeto vacío
}

console.log(agruparPorCiudad(personas));

// La función agruparPorCiudad utiliza el método reduce para iterar sobre cada persona en el array. En cada iteración, se extrae la ciudad y el nombre de la persona. Si la ciudad aún no existe como clave en el objeto agrupado, se crea un nuevo array para esa ciudad. Luego, se agrega el nombre de la persona al array correspondiente a su ciudad. Al final, se retorna el objeto agrupado con las ciudades como claves y los arrays de nombres como valores.





