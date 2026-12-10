const entrada = require('readline-sync');

let acumulador = 0;

for (let i = 1; i<=6; i++){
    const inspecoes = entrada.questionFloat("Digite a quantidade de pecas com defeito: ")
    acumulador =+ inspecoes
}
const media = acumulador/6

console.log(`A quantidade de inspecoes ${acumulador} e a media final e de ${media}`)


