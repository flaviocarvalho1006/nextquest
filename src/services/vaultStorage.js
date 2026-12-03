import { SEED_GAMES } from "../data/seedGames";

const STORAGE_KEY = "nextquest_vault_v1";
const INITIALIZED_KEY = "nextquest_vault_initialized_v1";

function obterJogosDoCofre() {
  const jaInicializado = localStorage.getItem(INITIALIZED_KEY);

  if (!jaInicializado) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_GAMES));
    localStorage.setItem(INITIALIZED_KEY, "true");
    return SEED_GAMES;
  }

  const dadosGuardados = localStorage.getItem(STORAGE_KEY);
  return dadosGuardados ? JSON.parse(dadosGuardados) : [];
}

function estaNoCofre(id) {
  const listaAtual = obterJogosDoCofre();
  return listaAtual.some((item) => item.id === id);
}

function guardarJogoNoCofre(jogo, status = "Por Jogar") {
  const listaAtual = obterJogosDoCofre();
  const jaExiste = listaAtual.some((item) => item.id === jogo.id);

  let novaLista;

  if (jaExiste) {
    novaLista = listaAtual.map((item) =>
      item.id === jogo.id ? { ...item, status } : item
    );
  } else {
    const novoItem = {
      id: jogo.id,
      name: jogo.name,
      background_image: jogo.background_image,
      rating: jogo.rating,
      metacritic: jogo.metacritic ?? null,
      playtime: jogo.playtime,
      genres: jogo.genres ?? [],
      status,
    };
    novaLista = [novoItem, ...listaAtual];
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(novaLista));
  return novaLista;
}

function removerJogoDoCofre(id) {
  const listaAtual = obterJogosDoCofre();
  const novaLista = listaAtual.filter((item) => item.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(novaLista));
  return novaLista;
}

function reporCofreDemonstracao() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_GAMES));
  localStorage.setItem(INITIALIZED_KEY, "true");
  return SEED_GAMES;
}

export {
  obterJogosDoCofre,
  estaNoCofre,
  guardarJogoNoCofre,
  removerJogoDoCofre,
  reporCofreDemonstracao,
};