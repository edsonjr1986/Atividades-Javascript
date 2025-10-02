let nomeJogador = "Edson";
let idade = 38;                        
let estaOnline = true;
let jogoFavorito = {
  nome: "Resident Evil",
  anoLancamento: 1998
};
let ultimasPontuacoes = [1200, 980, 1500];

console.log("Nome do Jogador:", nomeJogador, "| Tipo:", typeof nomeJogador);
console.log("Idade:", idade, "| Tipo:", typeof idade);
console.log("Está Online:", estaOnline, "| Tipo:", typeof estaOnline);
console.log("Jogo Favorito:", jogoFavorito, "| Tipo:", typeof jogoFavorito);
console.log("Últimas Pontuações:", ultimasPontuacoes, "| Tipo:", typeof ultimasPontuacoes);

idade = 18;
estaOnline = false;

console.log("Nova idade: ", idade);
console.log("Novo status: ", estaOnline)

let soma = ultimasPontuacoes[0] + ultimasPontuacoes[1] + ultimasPontuacoes[2];
let media = soma / ultimasPontuacoes.length;

console.log(`A média de pontos do jogador ${nomeJogador} foi: ${media.toFixed(2)}`);