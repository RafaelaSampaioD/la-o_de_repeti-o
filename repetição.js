/*console.log("1!")
console.log("2!")
console.log("3!")
console.log("4!")
console.log("5!")
*/
/*
lAÇÕS DE REPETIÇÃO 

SÃO comandos ultilizados para executar instruções mais de uma vez, ou seja, criar loops de repetição de uma ou mais instruções com um número limitado de vezes

CUIDADO PARA NÃO CRIAR UM LOOP INFINITO É TRAVAR O PC DA FIRMA


OPERADORES DE COMPARAÇÃO:

==
!=
<
>
<=
>=

    OPERADORES LOGICOS:
    &&= E
    ||= OU
    != NOT
    
    1º FOR= quando sabemos quantas vezes quero repetir algo;
    2º WHILE    = ultilizamos ele quando não sabemos a quantidade de repetição, mas sabemos a condição;
    */
/*
    for (let i= 1; i <=500; i++){
        console.log(`contando o número pedido é ${i}`);
    }

    console.clear()

    for (fatia= 1; fatia<=2; fatia++)
        console.log(` comendo ${fatia} de pizza`)
    /* for (inicio, condição, incremento){
    //código as ser repetido
    }

    /* definimos a variavel, com o minimo de tempo; pegamos essa variavel é logo comparamos ela, como o >=; logo fizemos o incremento ou decremento,precisamos dizer isso ao incremento u decremento, se não ocorre o loop
    
    console.clear()

    for(let tempo = 60; tempo >=0; tempo--){
        console.log(`TEMPO RESTANTE ${tempo}. aguarde`)
        if (tempo == 0){
        console.log("BUUUUMMMM!💥")}

    }

    /* trabalhando com while| while é usado quando não sabemos exatamente a quantidade de vezes, mas sabemos a condição
    
    while- significa enquanto(condição){
    //continua execultando "enquanto" for verdade
     
    */

    let contador = 1; 

    while(contador <=10){
        console.log(`contador: ${contador}`)
        contador++
    }

    console.clear()

    let numerosecreto = 65;
    let tentativas =0;
    let chute;

    while (chute !=numerosecreto && tentativas < 3){
        chute =Number(prompt("tente advinhar o número secreto (entre 1 é 100):"))
    }
    tentativas++

    if (chute === numerosecreto){
        alert("você conseguiu!!")
    }

    else if ( tentativas < 3 ){
        alert(`você errou, tente denovo`)
    }


    if (chute !=numerosecreto){
        alert(`Suas tentativas acabaram, o numero era ${numerosecreto}, você agora fará minha prova na terça`)
    }







