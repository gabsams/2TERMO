const fs = require('node:fs');
const path = require('node:path');

const lista = path.join(__dirname, 'maquinas.json');
//Trecho base pra carregamento do array json
function carregarDados() {
    if (!fs.existsSync(lista)) return [];
    const texto = fs.readFileSync(lista, 'utf-8');
    if(!texto.trim()) return [];
    return JSON.parse(texto);
}
function salvarMaquinas(maquinas) {
    fs.writeFileSync(lista, JSON.stringify(maquinas, null, 2), 'utf-8');
}

//Ativar a trava de segurança do ID
function atualizarMaquina(id, dadosAtualizados) {//Cria uma função que atualiza uma máquina.
    const maquinas = carregarDados();
    const indice = maquinas.findIndex((m) => m.id === id);//Encontra o indice da máquina pelo ID.

    if (indice === -1) {
        console.warn(`[AVISO] Maquina com ID ${id} nao foi encontrada.`);//Verifica se a máquina não foi encontrada.
        return false;
    }
    //Trava:
    if ('id' in dadosAtualizados && dadosAtualizados.id !== id) { //Verifica se tentaram alterar o ID
        console.warn("[SEGURANÇA] Tentativa de alterar o ID bloqueada. O ID original foi mantido.");
        delete dadosAtualizados.id;  //Remove a tentativa de alterar o ID
    }
    //Mesclar dados atualizados com antigos
    maquinas[indice] = { //Cria uma máquina atualizada
        ...maquinas[indice],
        ...dadosAtualizados //Adiciona novos dados
    };
    salvarMaquinas(maquinas);
    console.log(`[SUCESSO] Maquina ID ${id} atualizada com sucesso`),
    maquinas [indice];//Mostra que a máquina foi atualizada.
    return true;
}
console.log("Teste de atualizacao seguro")
atualizarMaquina(3, {
    setor: "Estampagem Pesada",
    status: "manutencao",
    id: 888
});
