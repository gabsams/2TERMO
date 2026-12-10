const entrada = require('readline-sync');

const nomematerial = entrada.question("Digite o nome do material: ")
const qtdadquirida = entrada.question("Quantos materiais voce pegou: ")
const precomaterial = entrada.questionFloat("Digite o preco dos materiais: ")

const total = qtdadquirida * precomaterial

console.log("\n === RELATORIO DE INFORMACOES ===")
console.log(`O nome do material é ${nomematerial}`)
console.log(`Quantidade o preco: ${precomaterial}`)
console.log(`O valor total é: ${total.toFixed(2)}`)


