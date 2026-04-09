// German Andres Ramirez Pedernera - 2do año de la tecnicatura en diseño web y aplicaciones móviles - Programación II - Profe Lautaro


/** Crea una clase llamada Circulo que reciba un radio en su constructor y tenga dos métodos:

area(): Retorna el área del círculo.
perimetro(): Retorna el perímetro del círculo.
Ejemplo de uso:

const c = new Circulo(5);
console.log(c.area()); // 78.54
console.log(c.perimetro()); // 31.42 */


class Circulo { // Definición de la clase Circulo
    constructor(radio) { // El constructor recibe el radio del círculo
        this.radio = radio;// Se asigna el valor del radio a una propiedad de la clase
    }

    area() {// Método para calcular el área del círculo
        return Math.PI * this.radio * this.radio; // Fórmula para calcular el área del círculo: A = π * r^2
    }

    perimetro() {// Método para calcular el perímetro del círculo
        return 2 * Math.PI * this.radio; // Fórmula para calcular el perímetro del círculo: P = 2 * π * r
    }
}

// Ejemplo de uso:
const c = new Circulo(5);
console.log(c.area().toFixed(2)); // 78.54
console.log(c.perimetro().toFixed(2)); // 31.42


//.toFixed(2) se utiliza para redondear el resultado a dos decimales, ya que el área y el perímetro pueden tener muchos decimales debido al uso de π (Math.PI).













