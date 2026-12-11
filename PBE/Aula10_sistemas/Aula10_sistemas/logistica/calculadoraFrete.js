function calcularBase(distancia, frete) {
    const valordoFrete = 2.10;
    const valorKm = distancia * valordoFrete;
    return valorKm;
}

function calcularSeguro(valorCarga) {
    const valorSeguro = 0.01;
    const seguroCalculado = valorCarga * valorSeguro;
    return seguroCalculado;
}


function verificarPrazo(distancia) {
    if (distancia>=100) {
        return "1 dia util";
    }else {
        return "3 a 5 dias";
    }

}

module.exports = {
    calcularBase,
    calcularSeguro,
    verificarPrazo
}
