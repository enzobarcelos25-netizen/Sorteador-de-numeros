function sortear(){
    
    let quantidade = parseInt(document.getElementById("quantidade").value);
    let de = parseInt(document.getElementById("de").value);
    let ate = parseInt(document.getElementById("ate").value);

    if (de > ate) {
        alert("O valor inicial não pode ser maior que o valor final.");
        return;}
    
   
    let aleatorios = [];
    let numero;

    for(let i = 0; i < quantidade; i++){
        numero = gerarNumeroAleatorio(de, ate);
        
        while(aleatorios.includes(numero)){
            numero = gerarNumeroAleatorio(de, ate);
        }
         
        aleatorios.push(numero);
    }

    let resultado = document.getElementById("resultado");
    resultado.innerHTML = `<label class="texto__paragrafo">Números sorteados: ${aleatorios}</label>`
    alterarStatusBotao();
    
}
    
function gerarNumeroAleatorio(min, max) {
    return Math.floor(Math.random() * (max-min + 1)) + min;
}

function alterarStatusBotao(){
    let botao =  document.getElementById("btn-reiniciar");
    if(botao.classList.contains("container__botao-desabilitado")) {
    botao.classList.remove("container__botao-desabilitado");
    botao.classList.add("container__botao")
    }else {
        botao.classList.remove("container__botao");
        botao.classList.add("container__botao-desabilitado");
    }
}

function reiniciar() {
    document.getElementById("de").value = '';
    document.getElementById("ate").value = '';
    document.getElementById("quantidade").value = '';
    document.getElementById("resultado").innerHTML = '<label class="texto__paragrafo">Números sorteados:  nenhum até agora</label>';
    alterarStatusBotao
}



