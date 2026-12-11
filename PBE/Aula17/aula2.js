<<<<<<< HEAD
const busca = require('./aula1')

=======
>>>>>>> e7c2474f5dcc7f7864dbce7418ef0ae4637db164
function buscarPorId(maquinas, id) {
    const encontrada = maquinas.find((m) => m.id === id);
    return encontrada ?? null;
}

<<<<<<< HEAD
const lista = busca.carregarDados();

const busca1 = buscarPorId(lista, 2);
console.log("Busca ID 2:", busca1 ? busca1.nome : "Maquina nao encontrada.");

const busca2 = buscarPorId(lista, 99);
console.log("Busca ID 99:", busca2 ? busca2.nome : "Maquina nao encontrada.");
=======
const lista = carregarDados();
const busca1 = buscarPorId(lista, 2);
console.log("Busca ID 2:", busca1 ? busca1.nome: "Maquina nao encontrada.");

const busca2 = buscarPorId(lista, 99);
console.log("Busca ID 99:", busca1 ? busca1.nome: "Maquina nao encontrada.");
>>>>>>> e7c2474f5dcc7f7864dbce7418ef0ae4637db164
