import styles from "../Header/styles.module.css";

export function Header() {
     return (
          <section className={styles.section}>
               <span>Clientes</span>
               <button>Novo Cliente</button>
          </section>
     );
}
