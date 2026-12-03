import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../services/api";
import {
  obterJogosDoCofre,
  guardarJogoNoCofre,
  removerJogoDoCofre,
} from "../services/vaultStorage";
import styles from "./GameDetails.module.css";

function GameDetails() {
  const { id } = useParams();
  const [jogo, setJogo] = useState(null);
  const [screenshots, setScreenshots] = useState([]);
  const [imagemAtiva, setImagemAtiva] = useState("");
  const [carregando, setCarregando] = useState(true);
  const [statusNoCofre, setStatusNoCofre] = useState("");
  const [erro, setErro] = useState("");

  async function carregarDetalhes() {
    setCarregando(true);
    setErro("");

    try {
      const [respostaJogo, respostaScreens] = await Promise.all([
        api.get(`/games/${id}`),
        api.get(`/games/${id}/screenshots`),
      ]);

      const dadosJogo = respostaJogo.data;
      const listaScreens = respostaScreens.data?.results || [];

      setJogo(dadosJogo);
      setScreenshots(listaScreens);
      setImagemAtiva(dadosJogo.background_image || "");

      const listaCofre = obterJogosDoCofre();
      const itemGuardado = listaCofre.find(
        (item) => item.id === dadosJogo.id
      );
      setStatusNoCofre(itemGuardado ? itemGuardado.status : "");
    } catch (err) {
      console.error("Erro ao carregar detalhes do jogo:", err);
      setJogo(null);
      setScreenshots([]);

      if (err.response && err.response.status === 404) {
        setErro("");
      } else {
        setErro(
          "Não foi possível carregar os dados desta missão. Verifica a tua ligação e tenta novamente."
        );
      }
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarDetalhes();
  }, [id]);

  function handleGuardar(novoStatus) {
    guardarJogoNoCofre(jogo, novoStatus);
    setStatusNoCofre(novoStatus);
  }

  function handleRemover() {
    removerJogoDoCofre(jogo.id);
    setStatusNoCofre("");
  }

  if (carregando) {
    return (
      <main className={styles.main}>
        <section className={styles.feedbackSection} aria-live="polite">
          <div className={styles.loadingBox}>
            <div className={styles.spinner} aria-hidden="true" />
            <p>A carregar ficha técnica da missão...</p>
          </div>
        </section>
      </main>
    );
  }

  if (erro) {
    return (
      <main className={styles.main}>
        <section className={styles.feedbackSection} role="alert">
          <div className={styles.errorBox}>
            <p>{erro}</p>
            <div className={styles.errorActions}>
              <button
                type="button"
                className={styles.primaryButton}
                onClick={carregarDetalhes}
              >
                Tentar Novamente
              </button>
              <Link to="/" className={styles.secondaryLink}>
                Voltar à Descoberta
              </Link>
            </div>
          </div>
        </section>
      </main>
    );
  }

  if (!jogo) {
    return (
      <main className={styles.main}>
        <section className={styles.feedbackSection}>
          <div className={styles.errorBox}>
            <p>Missão não encontrada no radar.</p>
            <Link to="/" className={styles.primaryButton}>
              Voltar à Descoberta
            </Link>
          </div>
        </section>
      </main>
    );
  }

  const galeriaImagens = [
    ...(jogo.background_image
      ? [{ id: "cover", image: jogo.background_image }]
      : []),
    ...screenshots.filter((item) => item.image !== jogo.background_image),
  ];

  const produtoresTexto =
    jogo.developers && jogo.developers.length > 0
      ? jogo.developers.map((dev) => dev.name).join(", ")
      : "Estúdio não especificado";

  const plataformasTexto =
    jogo.platforms && jogo.platforms.length > 0
      ? jogo.platforms.map((item) => item.platform.name).join(", ")
      : "Não especificado";

  const estadosCofre = ["Por Jogar", "A Jogar", "Concluído"];

  const sinopseLimpa = jogo.description_raw
    ? jogo.description_raw.split(/\n\s*Español\b/i)[0].trim()
    : "Sem sinopse detalhada disponível para esta missão.";

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <div className={styles.topBar}>
          <Link to="/" className={styles.backLink}>
            ← Voltar à Descoberta
          </Link>
        </div>

        <header className={styles.heroHeader}>
          <div className={styles.heroInfo}>
            <div className={styles.genreRow}>
              {jogo.genres &&
                jogo.genres.map((genero) => (
                  <span key={genero.id} className={styles.genrePill}>
                    {genero.name}
                  </span>
                ))}
            </div>

            <h1 className={styles.title}>{jogo.name}</h1>

            <p className={styles.studioLine}>
              <span>{produtoresTexto}</span>
              {jogo.released && <span>• Lançamento: {jogo.released}</span>}
            </p>
          </div>

          <div className={styles.heroMetrics}>
            <div className={styles.metricCard}>
              <span className={styles.metricLabel}>Duração Média</span>
              <strong className={styles.metricValue}>
                {jogo.playtime > 0 ? `${jogo.playtime}h` : "Sessão livre"}
              </strong>
            </div>

            {jogo.metacritic ? (
              <div className={styles.metacriticCard}>
                <span className={styles.metacriticLabel}>METACRITIC</span>
                <strong className={styles.metacriticScore}>
                  {jogo.metacritic}
                </strong>
              </div>
            ) : (
              <div className={styles.metricCard}>
                <span className={styles.metricLabel}>Comunidade</span>
                <strong className={styles.metricValue}>
                  ★ {jogo.rating || "N/A"} / 5
                </strong>
              </div>
            )}
          </div>
        </header>

        <div className={styles.contentGrid}>
          <div className={styles.leftColumn}>
            {imagemAtiva && (
              <section
                className={styles.mediaCard}
                aria-label="Galeria da missão"
              >
                <div className={styles.mainStage}>
                  <img
                    src={imagemAtiva}
                    alt={`Imagem de ${jogo.name}`}
                    className={styles.stageImage}
                  />
                </div>

                {galeriaImagens.length > 1 && (
                  <div className={styles.thumbStrip}>
                    {galeriaImagens.map((foto, index) => (
                      <button
                        key={foto.id}
                        type="button"
                        onClick={() => setImagemAtiva(foto.image)}
                        aria-label={`Ver imagem ${index + 1}`}
                        className={`${styles.thumbButton} ${
                          imagemAtiva === foto.image
                            ? styles.thumbButtonActive
                            : ""
                        }`}
                      >
                        <img
                          src={foto.image}
                          alt=""
                          className={styles.thumbImage}
                        />
                      </button>
                    ))}
                  </div>
                )}
              </section>
            )}

            <section className={styles.panelCard}>
              <h2 className={styles.sectionTitle}>Sobre a Missão</h2>
              <p className={styles.synopsis}>{sinopseLimpa}</p>
            </section>
          </div>

          <aside className={styles.rightColumn}>
            <section className={styles.panelCard}>
              <div className={styles.vaultHeader}>
                <h2 className={styles.sectionTitle}>Meu Cofre</h2>
                <span
                  className={`${styles.statusBadge} ${
                    statusNoCofre ? styles.statusBadgeSaved : ""
                  }`}
                >
                  {statusNoCofre || "Fora do Cofre"}
                </span>
              </div>

              <p className={styles.vaultHint}>
                Define o estado desta missão para a organizares no teu backlog:
              </p>

              <div className={styles.statusActions}>
                {estadosCofre.map((opcao) => (
                  <button
                    key={opcao}
                    type="button"
                    onClick={() => handleGuardar(opcao)}
                    className={`${styles.statusButton} ${
                      statusNoCofre === opcao ? styles.statusButtonActive : ""
                    }`}
                  >
                    {opcao}
                  </button>
                ))}
              </div>

              {statusNoCofre && (
                <button
                  type="button"
                  onClick={handleRemover}
                  className={styles.removeButton}
                >
                  Remover do Cofre
                </button>
              )}
            </section>

            <section className={styles.panelCard}>
              <h2 className={styles.sectionTitle}>Dados Técnicos</h2>

              <dl className={styles.specsList}>
                <div className={styles.specItem}>
                  <dt className={styles.specLabel}>Avaliação Geral</dt>
                  <dd className={styles.specValue}>
                    ★ {jogo.rating || "0"} / 5
                  </dd>
                </div>

                <div className={styles.specItem}>
                  <dt className={styles.specLabel}>Classificação</dt>
                  <dd className={styles.specValue}>
                    {jogo.esrb_rating ? jogo.esrb_rating.name : "Não classificado"}
                  </dd>
                </div>

                <div className={styles.specItem}>
                  <dt className={styles.specLabel}>Plataformas</dt>
                  <dd className={styles.specValue}>{plataformasTexto}</dd>
                </div>

                {jogo.website && (
                  <div className={styles.specItem}>
                    <dt className={styles.specLabel}>Canal Oficial</dt>
                    <dd className={styles.specValue}>
                      <a
                        href={jogo.website}
                        target="_blank"
                        rel="noreferrer"
                        className={styles.externalLink}
                      >
                        Visitar Website ↗
                      </a>
                    </dd>
                  </div>
                )}
              </dl>
            </section>
          </aside>
        </div>
      </div>
    </main>
  );
}

export default GameDetails;