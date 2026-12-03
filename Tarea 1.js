const calificacionesEstudiante = [8, 7, 9, 6, 10];

// Función de orden superior: reduce recibe una función flecha callback (acumulador, notaActual)
// que suma cada elemento del arreglo a partir de un valor inicial de 0.
const sumaTotalCalificaciones = calificacionesEstudiante.reduce(
    (acumuladorSuma, calificacionActual) => acumuladorSuma + calificacionActual,
    0
);

const promedioCalificaciones = sumaTotalCalificaciones / calificacionesEstudiante.length;

console.log(`Calificaciones registradas: ${calificacionesEstudiante.join(", ")}`);
console.log(`Promedio general del estudiante: ${promedioCalificaciones.toFixed(2)}`);