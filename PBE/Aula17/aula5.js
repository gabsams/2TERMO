const { carregarDados } = require("./aula1");
<<<<<<< HEAD

function adicionarMaquinaComValidacao (novaMaquina) {
    const maquinas = carregarDados;
=======
// const { salvarMaquinas } = require("./aula4");


function adicionarMaquinacomValidacao (novaMaquina) {
    const maquinas = carregarDados();
>>>>>>> e7c2474f5dcc7f7864dbce7418ef0ae4637db164

    //Verificar se existe o mesmo ID:
    const idJaExiste = maquinas.some((m) => m.id === novaMaquina.id);

    if (idJaExiste) {
<<<<<<< HEAD
        console.error(`[Erro] Operacao cancelada: Ja existe uma maquina com o ID ${novaMaquina.id}.`)
    }
    maquinas.push(novaMaquina);
    salvarMaquinas(maquinas);
    console.log(`[SUCESSO] Maquina '${novaMaquina.nome}' adicionada com sucesso!`);
    return true;
}

//Teste de gravação
adicionarMaquinaComValidacao({id: 1, nome: "Torno", setor: "Usinagem", status: "operacional"}); //Deve Falhar
adicionarMaquinaComValidacao({id: 5, nome: "Guilhotina Hidraulica", setor: "Corte", status: "operacional"}); //Deve Salvar' 
=======
        console.error(`[Erro] Operacao cancelada: Já existe uma maquina com o ID ${novaMaquina.id}.`);
        return false
    }

        maquinas.push(novaMaquina);
    salvarMaquinas(maquinas);
    console.log(`[SUCESSO] Maquina '${novaMaquina.nome}' adicionada com sucesso!`);
    return true;
    
    
    
}

//Teste de gravação
adicionarMaquinacomValidacao({id: 1, nome: "Torno", setor: "Usinagem", status: "operacional"}) //Deve Falhar
adicionarMaquinacomValidacao({id: 5, nome: "Guilhotina Hidraulica", setor: "Corte", status: "operacional"}) // Deve salvar 
>>>>>>> e7c2474f5dcc7f7864dbce7418ef0ae4637db164
