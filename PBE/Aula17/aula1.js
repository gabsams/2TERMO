//Importa outrro arquivo
const fs = require('node.fs');
//É o que ajuda a encontrar o "caminho" dos arquivos.
const path = require("node:path");

//Guarda onde o caminho do arquivo maquinas.json esta.
const CAMINHO_ARQUIVO = path.join(__dirname, 'maquinas.json');


//Função que serve para carregar as maquinas que estão salvas no arquivo.
function carregarDados() {
    try{
        if(!fs.existsSync(CAMINHO_ARQUIVO)){
            console.warn("aviso: 'maquinas.json' nao encontrado. Inicianso lista vazia");
        return[];
        }   
        const texto = fs.readFileSync(CAMINHO_ARQUIVO, 'utf-8');
//O trim remove os espaços que ficam no texto.
        if(!texto.trim()){
            return[];
        }
        //O JSON.parse retorna o conteúdo em dados que o JavaScript consegue usar.
        return JSON.parse(texto);
    } catch(erro) {
        console.error("Erro critico ao carregar dados:", error.message);
        return[];
    }
}

const dados = carregarDados();
//Mostra uma mensagem no terminal dizendo que as maquinas foram carregadas com sucesso.
console.log("Maquinas carregadas com sucesso:", dados.length);

module.exports = {
    carregarDados
}