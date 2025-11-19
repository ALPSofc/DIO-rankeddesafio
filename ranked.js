function calcularSaldo(vitorias, derrotas) {
    return vitorias - derrotas;
}

function determinarNivel(vitorias) {
    if (vitorias < 10) {
        return "Ferro";
    } else if (vitorias >= 11 && vitorias <= 20) {
        return "Bronze";
    } else if (vitorias >= 21 && vitorias <= 50) {
        return "Prata";
    } else if (vitorias >= 51 && vitorias <= 80) {
        return "Ouro";
    } else if (vitorias >= 81 && vitorias <= 90) {
        return "Diamante";
    } else if (vitorias >= 91 && vitorias <= 100) {
        return "Lendário";
    } else if (vitorias >= 101) {
        return "Imortal";
    }
}

const jogadores = [
    { vitorias: 8, derrotas: 5 },
    { vitorias: 25, derrotas: 10 },
    { vitorias: 82, derrotas: 20 },
];

for (let i = 0; i < jogadores.length; i++) {
    let vitorias = jogadores[i].vitorias;
    let derrotas = jogadores[i].derrotas;

    let saldo = calcularSaldo(vitorias, derrotas);
    let nivel = determinarNivel(vitorias);

    console.log(`O Herói tem de saldo de ${saldo} está no nível de ${nivel}`);
}
