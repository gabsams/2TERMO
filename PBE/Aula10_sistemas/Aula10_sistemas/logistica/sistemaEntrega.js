// Tarefa: Criar um sistema de gerenciamento de processos Logísticos

// Crie dentro da pasta aula10 uma pasta logistica:


// 🛠️ Passo 1: O nosso "Cérebro" (calculadoraFrete.js)

// "Neste primeiro arquivo, eu quero que vocês construam a nossa caixa de ferramentas. Ele não vai interagir com o usuário, ele apenas vai 'saber calcular'. Eu preciso que vocês criem e exportem três funções específicas:

// 1.  calcularBase(km): Ela deve receber a distância e me retornar o valor do frete, cobrando R$ 2,10 por cada quilômetro rodado.
// 2.  calcularSeguro(valorCarga): O seguro da nossa transportadora é de 1% sobre o valor da carga. Criem essa lógica aqui dentro.
// 3.  verificarPrazo(km): Aqui eu quero uma decisão. Se a distância for menor que 100km, a função deve me retornar o texto: '1 dia útil'. Caso contrário, deve retornar: '3 a 5 dias úteis'.

// Atenção: No final desse arquivo, não esqueçam de usar o module.exports para que eu possa usar essas ferramentas em outro lugar!"

// 🚀 Passo 2: O nosso "Gerente" (sistemaEntrega.js)

// "Agora, no segundo arquivo, é onde a mágica acontece. Este será o nosso programa principal. Eu quero que vocês sigam este roteiro:

// 1.  Primeiro, importem a biblioteca readline-sync para podermos conversar com o terminal.
// 2.  Depois, usem o require para buscar as ferramentas que nós acabamos de criar no arquivo anterior. Lembrem-se do ./ para o Node não se perder!
// 3.  Eu quero que o programa pergunte ao usuário:
//       - O nome do produto;
//       - A distância da entrega em KM;
//       - E o valor total da carga.
// 4.  Agora, chamem as funções do nosso módulo para calcular o frete base, o seguro e descobrir o prazo.
// 5.  Por fim, somem o frete com o seguro e imprimam na tela um Relatório de Postagem bem organizado, usando as Template Strings que nós já praticamos.

const entrada = require('readline-sync');
const logistica = require('./calculadoraFrete');

console.log("===SISTEMA DE GERENCIAMENTO DE PROCESSOS LOGISTICOS===");

const nomeProduto = entrada.question("Nome do Produto: ");
const distancia = entrada.questionFloat("Qual a distancia da entrega(km): ");
const carga = entrada.questionFloat("Qual o valor da carga: ");



const freteCalculado = logistica.calcularBase(distancia);
const valorDoSeguro = logistica.calcularSeguro(carga);
const verificarPrazo = logistica.verificarPrazo(distancia);

console.log("\n ---RESULTADOS FINAIS---");

console.log(`prazo: ${verificarPrazo}`);
console.log(`valor frete:  ${freteCalculado.toFixed(2)}`);
console.log(`valor seguro:  ${valorDoSeguro.toFixed(2)}`);
console.log(`Total entrega:  ${(freteCalculado + valorDoSeguro).toFixed(2)}`);

