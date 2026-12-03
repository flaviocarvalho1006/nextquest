import { useEffect, useState } from "react";
import api from "../services/api";
import { ENERGY_OPTIONS, TIME_OPTIONS } from "../constants/filters";
import FilterPanel from "../components/FilterPanel";
import GameGrid from "../components/GameGrid";
import styles from "./Home.module.css";

const SORT_OPTIONS = [
  { id: "-added", label: "Mais Populares" },
  { id: "-metacritic", label: "Melhores no Metacritic" },
  { id: "-rating", label: "Mais Bem Avaliados" },
];

const BLOCKED_TAGS = ["nsfw", "nudity", "sexual-content", "hentai", "adult"];

function Home() {
  const [jogos, setJogos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [ultimosFiltros, setUltimosFiltros] = useState({});
  const [ordenacao, setOrdenacao] = useState("-added");
  const [paginaAtual, setPaginaAtual] = useState(1);
  const [temMaisPaginas, setTemMaisPaginas] = useState(false);
  const [carregandoMais, setCarregandoMais] = useState(false);

  const temFiltroAtivo = Boolean(
    ultimosFiltros.energia || ultimosFiltros.tempo || ultimosFiltros.busca
  );

  async function buscarJogos(
    filtros = {},
    novaOrdenacao = null,
    numeroPagina = 1
  ) {
    const filtrosVazios =
      !filtros.energia && !filtros.tempo && !filtros.busca;
    const ordenacaoFinal =
      novaOrdenacao || (filtrosVazios ? "-added" : ordenacao);

    if (filtrosVazios && !novaOrdenacao && numeroPagina === 1) {
      setOrdenacao("-added");
    }

    if (numeroPagina === 1) {
      setCarregando(true);
    } else {
      setCarregandoMais(true);
    }

    setErro("");
    setUltimosFiltros(filtros);

    try {
      const params = {
        page: numeroPagina,
        page_size: 24,
        ordering: ordenacaoFinal,
      };

      if (ordenacaoFinal === "-metacritic") {
        params.metacritic = "65,100";
      }

      if (filtros.busca) {
        params.search = filtros.busca;
      }

      if (filtros.energia) {
        const opcaoEnergia = ENERGY_OPTIONS.find(
          (item) => item.id === filtros.energia
        );
        if (opcaoEnergia) {
          params.genres = opcaoEnergia.genres;
        }
      }

      const resposta = await api.get("/games", { params });
      let resultados = resposta.data.results.filter((jogo) => {
        if (!Array.isArray(jogo.tags)) return true;
        return !jogo.tags.some((tag) => BLOCKED_TAGS.includes(tag.slug));
      });

      if (filtros.tempo) {
        const opcaoTempo = TIME_OPTIONS.find(
          (item) => item.id === filtros.tempo
        );
        if (opcaoTempo) {
          resultados = resultados.filter(
            (jogo) => jogo.playtime <= opcaoTempo.maxPlaytime
          );
        }
      }

      if (numeroPagina === 1) {
        setJogos(resultados);
      } else {
        setJogos((anteriores) => {
          const idsExistentes = new Set(anteriores.map((j) => j.id));
          const novosSemDuplicados = resultados.filter(
            (j) => !idsExistentes.has(j.id)
          );
          return [...anteriores, ...novosSemDuplicados];
        });
      }

      setPaginaAtual(numeroPagina);
      setTemMaisPaginas(Boolean(resposta.data.next));
    } catch (erro) {
      console.error("Erro ao procurar jogos:", erro);
      if (numeroPagina === 1) {
        setErro(
          "Não foi possível ligar ao radar de missões. Verifica a tua ligação e tenta novamente."
        );
        setJogos([]);
      }
    } finally {
      setCarregando(false);
      setCarregandoMais(false);
    }
  }

  function alterarOrdenacao(novaOrdenacao) {
    setOrdenacao(novaOrdenacao);
    buscarJogos(ultimosFiltros, novaOrdenacao, 1);
  }

  function carregarMaisJogos() {
    if (carregandoMais || !temMaisPaginas) return;
    buscarJogos(ultimosFiltros, ordenacao, paginaAtual + 1);
  }

  useEffect(() => {
    buscarJogos();
  }, []);

  return (
    <main className={styles.main}>
      <h1 className={styles.srOnly}>Descobrir Missões</h1>

      <FilterPanel onFiltrar={(filtros) => buscarJogos(filtros, null, 1)} />

      {temFiltroAtivo && (
        <section
          className={styles.sortSection}
          aria-label="Ordenar resultados filtrados"
        >
          <span className={styles.sortLabel}>Ordenar resultados:</span>
          <div className={styles.sortTabs} role="tablist">
            {SORT_OPTIONS.map((opcao) => (
              <button
                key={opcao.id}
                type="button"
                role="tab"
                aria-selected={ordenacao === opcao.id}
                className={`${styles.sortTab} ${
                  ordenacao === opcao.id ? styles.sortTabActive : ""
                }`}
                onClick={() => alterarOrdenacao(opcao.id)}
              >
                {opcao.label}
              </button>
            ))}
          </div>
        </section>
      )}

      <h2 className={styles.srOnly}>Missões Recomendadas</h2>

      {carregando ? (
        <section className={styles.feedbackSection} aria-live="polite">
          <div className={styles.loadingBox}>
            <div className={styles.spinner} aria-hidden="true" />
            <p>A procurar missões...</p>
          </div>
        </section>
      ) : erro ? (
        <section className={styles.feedbackSection} role="alert">
          <div className={styles.errorBox}>
            <p>{erro}</p>
            <button
              type="button"
              className={styles.retryButton}
              onClick={() => buscarJogos(ultimosFiltros, ordenacao, 1)}
            >
              Tentar Novamente
            </button>
          </div>
        </section>
      ) : (
        <>
          <GameGrid
            jogos={jogos}
            mensagemVazia="Nenhuma missão encontrada com esses filtros."
          />

          {temMaisPaginas && jogos.length > 0 && (
            <div className={styles.loadMoreWrapper}>
              <button
                type="button"
                className={styles.loadMoreButton}
                onClick={carregarMaisJogos}
                disabled={carregandoMais}
              >
                {carregandoMais
                  ? "A carregar mais missões..."
                  : "Carregar Mais Missões"}
              </button>
            </div>
          )}
        </>
      )}
    </main>
  );
}

export default Home;