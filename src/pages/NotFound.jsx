import { Link } from "react-router-dom";
import styles from "./NotFound.module.css";

function NotFound() {
  return (
    <main className={styles.main}>
      <section className={styles.wrapper} aria-labelledby="not-found-title">
        <div className={styles.card}>
          <span className={styles.errorCode}>404</span>

          <h1 id="not-found-title" className={styles.title}>
            Missão Não Encontrada
          </h1>

          <p className={styles.description}>
            O endereço que procuraste não existe ou esta rota saiu do radar.
          </p>

          <div className={styles.actions}>
            <Link to="/" className={styles.primaryLink}>
              Voltar à Descoberta
            </Link>
            <Link to="/cofre" className={styles.secondaryLink}>
              Ir para o Meu Cofre
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default NotFound;