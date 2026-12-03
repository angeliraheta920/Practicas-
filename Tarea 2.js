// Función de orden superior (fábrica de funciones): recibe el factor y retorna
// una nueva función flecha que multiplica cualquier número ingresado por dicho factor.
const crearMultiplicador = (factorMultiplicacion) => (numeroEntrada) =>
    numeroEntrada * factorMultiplicacion;

// Se generan funciones especializadas a partir de la fábrica
const duplicarNumero = crearMultiplicador(2);
const triplicarNumero = crearMultiplicador(3);

const numeroPrueba = 15;

// Se prueban ambas funciones generadas con el mismo número de prueba
console.log(`Número base de prueba: ${numeroPrueba}`);
console.log(`Resultado con duplicador (x2): ${duplicarNumero(numeroPrueba)}`);
console.log(`Resultado con triplicador (x3): ${triplicarNumero(numeroPrueba)}`);