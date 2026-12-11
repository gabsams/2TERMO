function gerarRelatorioStatus(maquinas){ //Define a função para gerar o relatório das máquinas.
    console.log("=== RELATORIO DO SUPERVISOR ===");

    console.log(`Total de maquinas cadastradas: ${maquinas.length}`)//Mostra todas as máquinas cadastradas.

    // Aplicação de Filtro por status
    const emManutencao = maquinas.filter((m) => m.status === "manutencao");//Seleciona as máquinas que os status é igual a manutenção.
    console.log(`Maquinas em manutencao(${emManutencao.length}):`);//Mostra todas as máquinas em manutenção.
    emManutencao.forEach((m) => console.log(` - ID ${m.id}: ${m.nome}`));//Mostra o ID e o nome de cada máquina em manutenção.

    //Por setor
    const setorUsinagem = maquinas.filter((m) => m.setor === "usinagem");//Filtra somente as máquinas do setor de usinagem.
    console.log(`Maquinas no setor de Usinagem: (${setorUsinagem.length})`);
}

const lista = carregarDados(); //Carrega os dados das máquinas.
gerarRelatorioStatus(lista); //Gera o relatório usando os dados carregados.