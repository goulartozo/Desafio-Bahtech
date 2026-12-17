import styles from "../Header/styles.module.css";

type HeaderProps = {
     onNewClient: () => void;
};

export function Header({ onNewClient }: HeaderProps) {
     return (
          <section className={styles.section}>
               <span>Clientes</span>
               <button type="button" onClick={onNewClient}>Novo Cliente</button>
          </section>
     );
}
