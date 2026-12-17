function comprar() {
    let lugares = document.getElementById('tipo-ingresso').value;
    let quantidade = parseInt(document.getElementById('qtd').value);

    if (lugares == 'pista') {
        ingressoPista(quantidade);
    } else if (lugares == 'superior') {
        ingressoSuperior(quantidade);
    } else {
        ingressoInferior(quantidade);
    }
    document.getElementById('qtd').value = '';
}
//Declarar valores: lugares, quantidade
function ingressoPista(quantidade) {
    let qtdPista = parseInt(document.getElementById('qtd-pista').textContent);
    if (quantidade > qtdPista || quantidade < 0) {
        alert ('Quantidade Indisponível');
    } else {
        qtdPista = qtdPista - quantidade;
        document.getElementById('qtd-pista').textContent = qtdPista;
        alert ('Compra realizada com sucesso!');
    }
    document.getElementById('qtd-pista').textContent = qtdPista;
}

function ingressoSuperior(quantidade) {
    let qtdSuperior= parseInt(document.getElementById('qtd-superior').textContent);
    if (quantidade > qtdSuperior || quantidade < 0) {
        alert ('Quantidade Indisponível');
    } else {
        qtdSuperior = qtdSuperior - quantidade;
        document.getElementById('qtd-superior').textContent = qtdSuperior;
        alert ('Compra realizada com sucesso!');
    }
    document.getElementById('qtd-superior').textContent = qtdSuperior;
}

function ingressoInferior(quantidade) {
    let qtdInferior = parseInt(document.getElementById('qtd-inferior').textContent);
    if (quantidade > qtdInferior || quantidade < 0) {
        alert ('Quantidade Indisponível');
    } else {
        qtdInferior = qtdInferior - quantidade;
        document.getElementById('qtd-inferior').textContent = qtdInferior;
        alert ('Compra realizada com sucesso!');
    }
    document.getElementById('qtd-inferior').textContent = qtdInferior;
}