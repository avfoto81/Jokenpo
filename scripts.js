/* Fazer o código do Jogo Jokenpô para funcionar com o HTML e CSS */

function play(escolha) {
    var opcoes = ['pedra', 'papel', 'tesoura'];
    var escolhaComputador = opcoes[Math.floor(Math.random() * 3)];
    var resultado = '';
    var resultadoElemento = document.getElementById('resultado');

    if (escolha === escolhaComputador) {
        resultado = "Empate!";
        // Mostrar apenas uma imagem em caso de empate e exibir alerta
        alert('Empate!');
        resultadoElemento.innerHTML = '<img src="' + getImagePath(escolha) + '" alt="' + escolha + '">';
    } else if (
        (escolha === 'pedra' && escolhaComputador === 'tesoura') ||
        (escolha === 'papel' && escolhaComputador === 'pedra') ||
        (escolha === 'tesoura' && escolhaComputador === 'papel')
    ) {
        resultado = "Você ganhou!";
        atualizarPlacar('jogador');
        // Mostrar a imagem escolhida pelo jogador
        resultadoElemento.innerHTML = '<img src="' + getImagePath(escolha) + '" alt="' + escolha + '">';
    } else {
        resultado = "Você perdeu!";
        atualizarPlacar('computador');
        // Mostrar a imagem escolhida pelo computador
        resultadoElemento.innerHTML = '<img src="' + getImagePath(escolhaComputador) + '" alt="' + escolhaComputador + '">';
    }

    resultadoElemento.setAttribute('title', resultado);
}

function atualizarPlacar(jogador) {
    var placarElemento = document.querySelector('.' + jogador + '_score span');
    var placarAtual = parseInt(placarElemento.innerText);
    placarElemento.innerText = placarAtual + 1;
}

function getImagePath(choice) {
    var map = {
        'pedra': './img/fist.png',
        'papel': './img/hello.png',
        'tesoura': './img/victory.png'
    };
    return map[choice] || '';
}