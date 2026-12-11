const entrada = require('readline-sync');

const materiais = []

for (let i = 1; i <=4; i++){
    const nome = entrada.question("Digite o nome dos materiais: ");
    const qtd = entrada.questionInt("Digite a quantidade de materiais");
    const estoqueMinimo = entrada.question("Digite o estoqueMinimo");
    
    const material={
    nome,
    qtd,
    estoqueMinimo
    };
    materiais.push (material);
}

for (let i = 0; i < componentes.length; i++) {
    const item = materiais[i];

    console.log(`\nComponente: ${item.nome}`);
    console.log(`Quantidade: ${item.quantidade}`);
    console.log(`Estoque mínimo: ${item.estoqueMinimo}`);

    if (item.quantidade < item.estoqueMinimo) {
        console.log("Situação: REPOR ESTOQUE");
    } else {
        console.log("Situação: ESTOQUE OK");
    }
}


