import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ENERGY_OPTIONS, TIME_OPTIONS } from "../constants/filters";
import {
  obterJogosDoCofre,
  reporCofreDemonstracao,
} from "../services/vaultStorage";
import FilterPanel from "../components/FilterPanel";
import GameGrid from "../components/GameGrid";
import styles from "./Vault.module.css";

const JOGOS_POR_PAGINA = 12;

function Vault() {
  const [jogosGuardados, setJogosGuardados] = useState([]);
  const [filtrosAtivos, setFiltrosAtivos] = useState({});
  const [paginaAtual, setPaginaAtual] = useState(1);

  function atualizarListaCofre() {
    const lista = obterJogosDoCofre();
    setJogosGuardados(lista);
  }

  useEffect(() => {
    atualizarListaCofre();
  }, []);

  function handleFiltrar(novosFiltros) {
    setFiltrosAtivos(novosFiltros);
    setPaginaAtual(1);
  }

  function handleReporExemplos() {
    const listaReposta = reporCofreDemonstracao();
    setJogosGuardados(listaReposta);
    setFiltrosAtivos({});
    setPaginaAtual(1);
  }

  const jogosFiltrados = jogosGuardados.filter((jogo) => {
    if (filtrosAtivos.busca) {
      const termo = filtrosAtivos.busca.toLowerCase();
      if (!jogo.name.toLowerCase().includes(termo)) {
        return false;
      }
    }

    if (filtrosAtivos.energia) {
      const opcaoEnergia = ENERGY_OPTIONS.find(
        (item) => item.id === filtrosAtivos.energia
      );
      if (opcaoEnergia) {
        const generosPermitidos = opcaoEnergia.genres.split(",");
        const temGeneroCompativel =
          Array.isArray(jogo.genres) &&
          jogo.genres.some((g) => generosPermitidos.includes(g.slug));

        if (!temGeneroCompativel) {
          return false;
        }
      }
    }

    if (filtrosAtivos.tempo) {
      const opcaoTempo = TIME_OPTIONS.find(
        (item) => item.id === filtrosAtivos.tempo
      );
      if (opcaoTempo && jogo.playtime > opcaoTempo.maxPlaytime) {
        return false;
      }
    }

    return true;
  });

  const totalPaginas = Math.max(
    1,
    Math.ceil(jogosFiltrados.length / JOGOS_POR_PAGINA)
  );
  const paginaSegura = Math.min(paginaAtual, totalPaginas);
  const indiceInicial = (paginaSegura - 1) * JOGOS_POR_PAGINA;
  const jogosPaginados = jogosFiltrados.slice(
    indiceInicial,
    indiceInicial + JOGOS_POR_PAGINA
  );

  function irParaPagina(novaPagina) {
    if (novaPagina < 1 || novaPagina > totalPaginas) return;
    setPaginaAtual(novaPagina);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <div className={styles.headerText}>
          <h1 className={styles.title}>O Meu Cofre</h1>
          <p className={styles.subtitle}>
            {jogosGuardados.length}{" "}
            {jogosGuardados.length === 1
              ? "missão guardada no teu backlog"
              : "missões guardadas no teu backlog"}
          </p>
        </div>

        <button
          type="button"
          onClick={handleReporExemplos}
          className={styles.resetButton}
          title="Restaurar os 10 jogos iniciais de demonstração"
        >
          Repor Exemplos
        </button>
      </header>

      {jogosGuardados.length === 0 ? (
        <section className={styles.emptySection}>
          <div className={styles.emptyCard}>
            <p className={styles.emptyText}>
              Ainda não tens missões guardadas no teu Cofre.
            </p>
            <div className={styles.emptyActions}>
              <Link to="/" className={styles.primaryLink}>
                Explorar Missões
              </Link>
              <button
                type="button"
                onClick={handleReporExemplos}
                className={styles.resetButton}
              >
                Carregar 10 Exemplos
              </button>
            </div>
          </div>
        </section>
      ) : (
        <>
          <FilterPanel onFiltrar={handleFiltrar} />

          <GameGrid
            jogos={jogosPaginados}
            onToggleCofre={atualizarListaCofre}
            mensagemVazia="Nenhuma missão do teu Cofre corresponde a estes filtros."
          />

          {totalPaginas > 1 && (
            <nav
              className={styles.pagination}
              aria-label="Paginação do Meu Cofre"
            >
              <button
                type="button"
                className={styles.pageNavButton}
                onClick={() => irParaPagina(paginaSegura - 1)}
                disabled={paginaSegura === 1}
              >
                Anterior
              </button>

              <div className={styles.pageNumbers}>
                {Array.from({ length: totalPaginas }, (_, i) => i + 1).map(
                  (numero) => (
                    <button
                      key={numero}
                      type="button"
                      onClick={() => irParaPagina(numero)}
                      aria-current={
                        paginaSegura === numero ? "page" : undefined
                      }
                      className={`${styles.pageNumberButton} ${
                        paginaSegura === numero ? styles.pageNumberActive : ""
                      }`}
                    >
                      {numero}
                    </button>
                  )
                )}
              </div>

              <button
                type="button"
                className={styles.pageNavButton}
                onClick={() => irParaPagina(paginaSegura + 1)}
                disabled={paginaSegura === totalPaginas}
              >
                Seguinte
              </button>
            </nav>
          )}
        </>
      )}
    </main>
  );
}

export default Vault;