let vitorias = 90
let derrotas = 7

function saldoVitorias(vitorias, derrotas){
    return vitorias - derrotas
     
}

function nivelJogador(){
    let saldo = saldoVitorias(vitorias, derrotas)
    if(saldo <= 10){
        return "Ferro"
    }
    else if(saldo > 10 && saldo <= 20){
        return "Bronze"
    }
    else if(saldo > 20 && saldo <= 50){
        return "Prata"
    }
    else if(saldo > 50 && saldo <= 80){
        return "Ouro"
    }
    else if(saldo > 80 && saldo <= 90){
        return "Diamante"
    }
    else if(saldo > 90 && saldo <= 100){
        return "Lendário"
    }
    else{
        return "Imortal"
    }
}

console.log(`O Herói tem saldo de ${saldoVitorias(vitorias, derrotas)} está no nível de ${nivelJogador()}`)

