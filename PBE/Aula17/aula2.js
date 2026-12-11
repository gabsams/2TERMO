//Importa o arquivo aula1.
const busca = require('./aula1')
//Uma função para buscar uma máquina por ID
function buscarPorId(maquinas, id) {
    //Procura na lista uma máquina que tenha o mesmo ID.
    const encontrada = maquinas.find((m) => m.id === id);
    //se encontrar a maquina retorna ela, se não encontrar retorna null
    return encontrada ?? null;
}

//Chama a função carregarDados para pegar a lista máquinas
const lista = busca.carregarDados();
//Procura a máquina com o ID 2
const busca1 = buscarPorId(lista, 2);

//Mostra no terminal o nome da máquina, e se não encontrar mostra a mensagem "Maquina nao encontrada".
console.log("Busca ID 2: ", busca1 ? busca1.nome : "Maquina nao encontrada.");

const busca2 = buscarPorId(lista, 99);

console.log("Busca ID 99: ", busca2 ? busca2.nome : "Maquina nao encontrada.");