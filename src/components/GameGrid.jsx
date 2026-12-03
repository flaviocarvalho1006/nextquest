import GameCard from "./GameCard";
import styles from "./GameGrid.module.css";

function GameGrid({
  jogos = [],
  mensagemVazia = "Nenhuma missão encontrada com estes critérios.",
  onToggleCofre = null,
}) {
  if (!Array.isArray(jogos) || jogos.length === 0) {
    return (
      <section className={styles.gridSection}>
        <div className={styles.emptyState}>
          <p>{mensagemVazia}</p>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.gridSection} aria-label="Catálogo de missões">
      <div className={styles.grid}>
        {jogos.map((jogo) => (
          <GameCard
            key={jogo.id}
            jogo={jogo}
            onToggleCofre={onToggleCofre}
          />
        ))}
      </div>
    </section>
  );
}

export default GameGrid;