const promessa = new Promise((resolve, reject) => {

    setTimeout(() => {             // seTimeout() é uma função que espera 5 segundos, e depois executa o resolve()
        resolve("Dados carregados")
        }, 5000)
    })


promessa.then((msg) => {        // a função then() recebe a mensagem com a promessa que deu cert
        console.log(msg)   
})
    