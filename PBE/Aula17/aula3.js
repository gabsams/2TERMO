const { carregarDados } = require("./aula1");

function gerarRelatorioStatus(maquinas) {
    console.log("=== RELATORIO DO SUPERVISOR ===");

<<<<<<< HEAD
    console.log(`Total de maquinas cadastradas: ${maquinas.length}`);
    
    const emManutencao = maquinas.filter((m) => m.status === "manutencao");
    console.log(`Maquinas em manutencao (${emManutencao.length}):`);
    emManutencao.forEach((m) => console.log(` - ID ${m.id}: ${m.nome}`));

    const setorUsinagem = maquinas.filter((m) => m.setor === 'Usinagem');
    console.log(`Maquinas no setor de Usinagem: ${setorUsinagem.length}`);
}

const lista = carregarDados();
gerarRelatorioStatus(lista);
=======
    console.log(`total de maquinas cadastradas: ${maquinas.length}`);

    //Aplicação de filtro por status
    const emManutencao= maquinas.filter((m) => m.status === "manutencao");
    console.log(`Maquinas em manutencao (${emManutencao.length}):`);
    emManutencao.forEach((m) => console.log(` - ID ${m.id}: ${m.nome}`));

    //Por setor
    const setorUsinagem = maquinas.filter((m) => m.setor === 'Usinagem');
    console.log(`Maquinas no setor de Usinagem: ${setorUsinagem.length}`);

}

//teste
const lista = carregarDados();
gerarRelatorioStatus(lista);
>>>>>>> e7c2474f5dcc7f7864dbce7418ef0ae4637db164
