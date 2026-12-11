//Update
const fs = require('node:fs'); 
const path = require('node:path');

const lista = path.join(__dirname, 'maquinas.json');

//Trecho base pra carregamento do array json
function carregarDados() {
    if (!fs.existsSync(lista)) return [];
    const texto = fs.readFileSync(lista, 'utf-8');
    if(!texto.trim()) return []; //Verifica se o arquivo está vazio.
    return JSON.parse(texto);
}
function salvarMaquinas(maquinas) { 
    fs.writeFileSync(lista, JSON.stringify(maquinas, null, 2), 'utf-8');//Grava os dados no arquivo JSON
}
//Trecho de atualização (update)
function atualizarStatus (id, novoStatus) { 
    const maquinas = carregarDados(); //Carregar a lista de máquinas
    const maquina = maquinas.find((m) => m.id === id);//Procura a máquina pelo ID

    if (!maquina) { //Verifica se a máquina foi encontrada
        console.warn(`[AVISO] Maquina com ID ${id} nao foi encontrada`);
        return false; //Informa que a atualização falhou.
    }
    const statusAnterior = maquina.status;//Guarda o status atual da máquina.
    maquina.status = novoStatus; //Faz a alteração em memória.

    salvarMaquinas(maquinas)
    console.log(`[SUCESSO] Maquina ID ${id} alterada: '${statusAnterior}' -> '${novoStatus}'`);//Mostra o status alterado
    return true;
}

//Teste
console.log("=== Teeste Exercicio 6: Atualizar Status ===");
atualizarStatus(2, "operacional"); //Atualiza a máquina ID 2
atualizarStatus(999, "operacional"); //Testa um ID so existente
