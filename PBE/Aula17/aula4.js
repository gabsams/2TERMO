const fs = require('node:fs');
<<<<<<< HEAD
const path = require ('node:path');

const CAMINHO_ARQUIVO = path.join(__dirname, 'maquinas.json');

function salvarMaquinas(maquinas) {
    const jsonTexto = JSON.stringify(maquinas, null, 2);

    fs.writeFileSync(CAMINHO_ARQUIVO, jsonTexto, 'utf-8');
    console.log("Base de dados atualizada no disco com sucesso.");
}
    const dadosIniciais = [
        {id: 1, nome: "Torno CNC", setor: "Usinagem", status: "Operacional"},
        {id: 2, nome: "Fresadora Ferramenteira", setor: "Usinagem", status: "Manutencao"},
        {id: 3, nome: "Prensa 50T", setor: "Estamparia", status: "Operacional"}
    ]

    
salvarMaquinas(dadosIniciais);
=======
const path = require('node:path');

const caminho_arquivo = path.join(__dirname, 'maquinas.json');

function salvarMaquinas(maquinas){
    const jsonTexto = JSON.stringify(maquinas, null, 2);

    // Gravação das imformações no disco
    fs.writeFileSync(caminho_arquivo, jsonTexto, 'utf-8');
    console.log("Base de dados atualizada no disco com sucesso.")
}
    //Dados para iniciar a gravação
    const dadosIniciais = [
        {id: 1, nome: "Torno CNC", setor: "Usinagem", status: "operacional",
        },
        {id: 2, nome: "Fresadora Ferramenteira", setor: "Usinagem", status: "manutencao",
        },
        {id: 3, nome: "Prensa 50T", setor: "Estamparia", status: "operacional",
        },
    ]

    // Chamar a função:

    
    module.exports = {
    salvarMaquinas
}
>>>>>>> e7c2474f5dcc7f7864dbce7418ef0ae4637db164
