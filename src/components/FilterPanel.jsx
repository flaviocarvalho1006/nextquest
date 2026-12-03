import { useState } from "react";
import { ENERGY_OPTIONS, TIME_OPTIONS } from "../constants/filters";
import styles from "./FilterPanel.module.css";

function FilterPanel({ onFiltrar }) {
  const [energia, setEnergia] = useState("");
  const [tempo, setTempo] = useState("");
  const [busca, setBusca] = useState("");

  function handleEnergiaChange(evento) {
    const novaEnergia = evento.target.value;
    setEnergia(novaEnergia);
    onFiltrar({ energia: novaEnergia, tempo, busca });
  }

  function handleTempoChange(evento) {
    const novoTempo = evento.target.value;
    setTempo(novoTempo);
    onFiltrar({ energia, tempo: novoTempo, busca });
  }

  function handleSubmit(evento) {
    evento.preventDefault();
    onFiltrar({ energia, tempo, busca });
  }

  function handleLimpar() {
    setEnergia("");
    setTempo("");
    setBusca("");
    onFiltrar({ energia: "", tempo: "", busca: "" });
  }

  return (
    <section
      className={styles.filterSection}
      aria-label="Equalizador de Missão"
    >
      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.selectGroup}>
          <div className={styles.selectWrapper}>
            <label htmlFor="filtro-energia" className={styles.srOnly}>
              Energia Mental
            </label>
            <select
              id="filtro-energia"
              className={styles.select}
              value={energia}
              onChange={handleEnergiaChange}
            >
              <option value="">Energia Mental</option>
              {ENERGY_OPTIONS.map((opcao) => (
                <option key={opcao.id} value={opcao.id}>
                  {opcao.label}
                </option>
              ))}
            </select>
            <svg
              className={styles.selectChevron}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </div>

          <div className={styles.selectWrapper}>
            <label htmlFor="filtro-tempo" className={styles.srOnly}>
              Tempo Disponível
            </label>
            <select
              id="filtro-tempo"
              className={styles.select}
              value={tempo}
              onChange={handleTempoChange}
            >
              <option value="">Tempo Disponível</option>
              {TIME_OPTIONS.map((opcao) => (
                <option key={opcao.id} value={opcao.id}>
                  {opcao.label}
                </option>
              ))}
            </select>
            <svg
              className={styles.selectChevron}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </div>

          {(energia || tempo || busca) && (
            <button
              type="button"
              className={styles.clearButton}
              onClick={handleLimpar}
            >
              Limpar filtros
            </button>
          )}
        </div>

        <div className={styles.searchAndActions}>
          <div className={styles.searchWrapper}>
            <label htmlFor="filtro-busca" className={styles.srOnly}>
              Procurar por nome
            </label>
            <svg
              className={styles.searchIcon}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              id="filtro-busca"
              className={styles.searchInput}
              type="text"
              placeholder="Procurar missão..."
              value={busca}
              onChange={(evento) => setBusca(evento.target.value)}
            />
          </div>

          <button type="submit" className={styles.submitButton}>
            Pesquisar
          </button>
        </div>
      </form>
    </section>
  );
}

export default FilterPanel;