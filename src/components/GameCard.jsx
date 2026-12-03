import { useState } from "react";
import { Link } from "react-router-dom";
import {
  estaNoCofre,
  guardarJogoNoCofre,
  removerJogoDoCofre,
} from "../services/vaultStorage";
import styles from "./GameCard.module.css";

function GameCard({ jogo, onToggleCofre }) {
  const imagemCapa =
    jogo.background_image || "https://via.placeholder.com/600x400?text=Sem+Capa";

  const tempoEstimado =
    jogo.playtime > 0 ? `${jogo.playtime}h` : "Sessão livre";

  const generos = Array.isArray(jogo.genres) ? jogo.genres.slice(0, 2) : [];

  const [guardado, setGuardado] = useState(() => estaNoCofre(jogo.id));

  function alternarCofre(e) {
    e.preventDefault();
    e.stopPropagation();

    if (guardado) {
      removerJogoDoCofre(jogo.id);
      setGuardado(false);
    } else {
      guardarJogoNoCofre(jogo);
      setGuardado(true);
    }

    if (onToggleCofre) {
      onToggleCofre(jogo.id);
    }
  }

  return (
    <article className={styles.card}>
      <Link to={`/jogo/${jogo.id}`} className={styles.cardLink}>
        <div className={styles.coverWrapper}>
          <img
            src={imagemCapa}
            alt={jogo.name}
            className={styles.coverImage}
            loading="lazy"
          />
          <div className={styles.coverGradient} aria-hidden="true" />

          <button
            type="button"
            onClick={alternarCofre}
            className={`${styles.vaultButton} ${
              guardado ? styles.vaultButtonSaved : ""
            }`}
            aria-label={
              guardado ? "Remover do Meu Cofre" : "Guardar no Meu Cofre"
            }
            title={guardado ? "Remover do Meu Cofre" : "Guardar no Meu Cofre"}
          >
            <svg
              className={styles.bookmarkIcon}
              viewBox="0 0 24 24"
              fill={guardado ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
            </svg>
            <span>{guardado ? "No Cofre" : "Cofre"}</span>
          </button>

          <div className={styles.coverFooter}>
            <span className={styles.timeBadge}>
              <svg
                className={styles.clockIcon}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" />
                <polyline points="12 7 12 12 15 14" />
              </svg>
              <span>{tempoEstimado}</span>
            </span>

            <span className={styles.hoverAction}>Ver Missão</span>

            {jogo.metacritic ? (
              <span
                className={styles.metacriticBadge}
                title={`Nota Metacritic: ${jogo.metacritic}`}
              >
                <span className={styles.metacriticLabel}>MC</span>
                <span className={styles.metacriticScore}>{jogo.metacritic}</span>
              </span>
            ) : (
              <span
                className={styles.ratingFallback}
                title={`Avaliação da comunidade: ${jogo.rating || 0}`}
              >
                ★ {jogo.rating ? jogo.rating.toFixed(1) : "N/D"}
              </span>
            )}
          </div>
        </div>

        <div className={styles.cardBody}>
          <h3 className={styles.title} title={jogo.name}>
            {jogo.name}
          </h3>

          <div className={styles.genreList}>
            {generos.length > 0 ? (
              generos.map((genero) => (
                <span key={genero.id || genero.name} className={styles.genrePill}>
                  {genero.name}
                </span>
              ))
            ) : (
              <span className={styles.genrePill}>Aventura</span>
            )}
          </div>
        </div>
      </Link>
    </article>
  );
}

export default GameCard;