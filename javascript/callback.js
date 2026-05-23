/*  
    callback é uma função passada como parâmetro para outra função, para ser executada depois
*/

// Função Principal
function saudacaoTricolor(nome, callback) {      // callback SEGURA a função mensagemFinal
    console.log("Olá" + nome)

    // Executa a função callback
    callback(xyz)                                // callback LIBERA a função mensagemFinal
}

// Função que será passada como callback
function mensagemFinal(callback) {               // callback SEGURA a função xyz
    console.log("Seja bem vindo ao Javascript ES6")

    // Executa a função callback
    callback(quartoElemento)                                // callback LIBERA a função xyz
}

function xyz(callback){
    console.log("Os ultimos serão os primeiros")

    callback(quintoElemento)                                  // callback LIBERA a função mensagemFinal
}

function quartoElemento(callback){
    console.log("O quarto elemento é o callback")
    callback()                                                       // callback LIBERA a função mensagemFinal
}

function quintoElemento(){
    console.log("O quinto elemento é o callback")
                                                           // callback LIBERA a função xyz
}

// Chamado a função saudacaoTricolor e passando o callback
saudacaoTricolor(" Oseas " , mensagemFinal )     // Chamada da funcao saudacaoTricolor

