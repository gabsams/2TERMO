const fs = require('node:fs');
const path = require("node:path");

<<<<<<< HEAD
const CAMINHO_ARQUIVO = path.join(__dirname, 'maquinas.json');

function carregarDados() {
    try{
        if(!fs.existsSync(CAMINHO_ARQUIVO)){
                console.warn("aviso: 'maquina.json' nao encontrado. Iniciando lista vazia.");
            return[];
        }
        const texto = fs.readFileSync(CAMINHO_ARQUIVO, 'utf-8');

        if(!texto.trim()) {
=======
const caminho_arquivo = path.join(__dirname, 'maquinas.json');

function carregarDados(){
    try{
        if(!fs.existsSync(caminho_arquivo)){
            console.warn("aviso: 'maquinas.json' nao encontrado. Iniciando lista vazia.");
            return[];
        }
        const texto = fs.readFileSync(caminho_arquivo, 'utf-8');

        if (!texto.trim()) {
>>>>>>> e7c2474f5dcc7f7864dbce7418ef0ae4637db164
            return [];
        }
        return JSON.parse(texto);
    }catch (erro) {
        console.error("Erro critico ao carregar dados:", erro.message);
        return [];
    }
<<<<<<< HEAD
=======

>>>>>>> e7c2474f5dcc7f7864dbce7418ef0ae4637db164
}

const dados = carregarDados();
console.log("Maquinas carregadas com sucesso:", dados.length);

module.exports = {
    carregarDados
}