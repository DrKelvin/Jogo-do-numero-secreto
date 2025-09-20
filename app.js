// Criando a variável da lista de números sorteados, para evitar a repetição do mesmo número no jogo.
let numerosJaSorteados = [];
// Criando a variável do número limite do jogo.
let numeroMain = 10;
// Criando a variável do numero secreto e atribuindo ao valor da função que criará o número secreto.
let numeroSecreto = gerarNumeroAleatorio();
// Criando a váriavel do número de tentativas.
let tentativas = 1;

// Usando uma função com parâmetros para simplificar a criação de textos no HTML.
function exibirTextoNaTela(tag, texto){
    let campo = document.querySelector(tag);
    campo.innerHTML = texto; 
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate: 1.2});
}

// Chamando a função da mensagem inicial para exibir os textos na tela.
mensagemInicial();

// Usando uma função sem parâmetros e sem Retorno para imprimir no console qual é o número secreto.
function verificarChute(){
    let chute = document.querySelector('input').value;
    if(numeroSecreto == chute){
        exibirTextoNaTela('h1', 'Acertou em cheio!');
        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagemDasTentativas = `Você descobriu o número secreto com ${tentativas} ${palavraTentativa}!`;
        exibirTextoNaTela('p',mensagemDasTentativas);
        document.getElementById('reiniciar').removeAttribute('disabled');
    }else{
        if(chute > numeroSecreto){
            exibirTextoNaTela('p','O número secreto é menor');
        }else{
            exibirTextoNaTela('p','O número secreto é maior');
        }
        tentativas ++;
        limparCampo();
    }
}

function gerarNumeroAleatorio(){
    // Criando a variável do número sorteado escolhido.
    let numeroEscolhido = parseInt(Math.random() * numeroMain + 1);
    // Criando a variável da quantidade de numéros aleatórios já sorteados.
    let quantidadeDeNumerosSorteados = numerosJaSorteados.length;
    if(quantidadeDeNumerosSorteados == numeroMain){
        numerosJaSorteados = [];
    }
    if(numerosJaSorteados.includes(numeroEscolhido)){
        return gerarNumeroAleatorio();
    }else{
        numerosJaSorteados.push(numeroEscolhido);
        return numeroEscolhido;
    }
}

function limparCampo(){
    chute = document.querySelector('input');
    chute.value = '';
}

function mensagemInicial(){
    // Usando a função, passando os parâmetros necessários.
    exibirTextoNaTela('h1', 'Jogo do Número Secreto');
    exibirTextoNaTela('p', 'Escolha um número entre 1 e 10');
}

function reiniciarJogo(){
    numeroSecreto = gerarNumeroAleatorio();
    tentativas = 1;
    mensagemInicial();
    limparCampo();
    document.getElementById('reiniciar').setAttribute('disabled', true);
}