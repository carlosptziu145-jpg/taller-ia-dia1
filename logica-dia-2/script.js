//Ejercicio: Array y objetos
//1. Array (listas)
// Crea una lista de tus 3 comidas favoritass 
var comidasFavoritas = ["Pizza", "Tacos", "Sushi"];

//2. Objeto (key value)
var persona = {
    nombre: "Carlos",
    edad: 25,
    ciudad: "Madrid",
    habilidades: ["programar", "Python", "CSS"],
    estarura: 1.75,
    programador: true,
};
//Como accedo a la propiedad 'nombre' del objeto persona?
console.log(`Nombre:` , persona.nombre);
// como acceder a la propiedad de habulidades de mi objeto persona
console.log("habilidades:" ,persona.habilidades);
//como accedo a la habilidad de "programar" de mi objeto persona
console.log("Habilidad de programar:", persona.habilidades[1]);

//1. array de objetos 
//crea una lista de 3 alumnos(objetos)con nombre y calificacion
var alumnos = [
    { nombre: "Ana", calificacion: 85 },
    { nombre: "Luis", calificacion: 92 },
    { nombre: "Marta", calificacion: 78 },
    { nombre: "Carlos", },
];
//escribe un bucle que recorra el array de alumnos e imprima solo los que tengan calificacion mayor a 80
for (var i = 0; i < alumnos.length; i++) {
    if (alumnos[i].calificacion > 80) {
        console.log("Alumno con calificacion mayor a 80:",
             alumnos[i].nombre);
    }
}