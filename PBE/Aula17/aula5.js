const { carregarDados } = require("./aula01"); 
const { salvarMaquinas } = require("./aula04"); 

function adicionarMaquinaComValidacao(novaMaquina) {
    const maquinas = carregarDados();//Carrega a lista de máquinas.

    const idJaExiste = maquinas.some((m) => m.id === novaMaquina.id);//Confere se o ID existe

    if (idJaExiste) {//Ele vê se o ID já existe.
        console.error(`[Erro] Operacao cancelada. ja existe maquina com ID`);
        return false;//Cancela a operação

    }

    maquinas.push(novaMaquina);//Adiciona uma nova máquina a lista.
    salvarMaquinas(maquinas);//Salva a lista atualizada.
    console.log(`[SUCESSO] Maquina ${novaMaquina.nome} adicionada com sucesso!`);
    return true;//Informa que a máquina foi adicionada.

}

adicionarMaquinaComValidacao({id: 1, nome: "Torno", setor: "Usinagem", status: "operacional"});//Deve falhar / tenta adicionar uma máquina com um ID já existente.
adicionarMaquinaComValidacao({id: 5, nome: "Guilhotina", setor: "Corte", status: "operacional"}); //Deve salvar / Adiciona uma máquina com um novo ID