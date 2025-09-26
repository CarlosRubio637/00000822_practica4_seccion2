//Ordenamiento paea el array
function ordenarArray(arr) {
    return arr.sort((a, b) => a - b);
}
console.log("Array ordenado:", ordenarArray([14, 23, 99, 874, 93, 12]));

//Verificacion de numero par o impar
function esPar(num) {
    return num % 2 === 0;
}
console.log("¿7 es par?:", esPar(7));
console.log("¿10 es par?:", esPar(10));

//Planta con crecimiento y decrecimiento
function calcularDiasCrecimiento(velocidadCrecimiento, velocidadDecrecimiento, alturaDeseada) {
    let altura = 0;
    let dias = 0;
    while (altura < alturaDeseada) {
        altura += velocidadCrecimiento; 
        dias++;
        if (altura >= alturaDeseada) return dias;
        altura -= velocidadDecrecimiento; 
    }
    return dias;
}
console.log("Días para alcanzar altura:", calcularDiasCrecimiento(3, 1, 10));
