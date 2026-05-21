// Criando um Promise simples

/*
   const é um comando javascript que é uma variavel com valor fixo, ou seja, nao pode ser alterado durante a execução do script.
   Promise é um objeto que dispara uma função que verifique se a promessa deu certo ou errado.
   A seta ( => ) é denominada arrow function, ou seja, é uma função que não possui nome e contém a sintaxe bem simples, ou seja, usa-se pouco caracteres para ser criado.  
*/

/*
    Se a função é disparada na Promisse que deu certo, executa a função resolve, caso contrário, executa a função reject.
*/
const promessa = new Promise((resolve, reject) => {

    let deuCerto = true;   // let é um comando para criar variável que pode alterar valor durante a execução do script.

    if (deuCerto) {
        resolve("Operação realizada com sucesso!");
    } else {
        reject("Ocorreu um erro!");
    }

});

// Consumindo a Promise
promessa
    .then((resultado) => {
        console.log(resultado);    // Escreve no terminal quando a promessa deu certo
    })
    .catch((erro) => {
        console.log(erro);         // Escreve no terminal quando a promessa deu errado 
    })