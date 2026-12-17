import styles from "./styles.module.css";

type ModalNewClientProps = {
     onClose: () => void;
};

export function ModalNewClient({ onClose }: ModalNewClientProps) {
     function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
          event.preventDefault();
          onClose();
     }

     return (
          <div className={styles.backdrop} onMouseDown={onClose}>
               <section
                    aria-labelledby="new-client-title"
                    aria-modal="true"
                    className={styles.modal}
                    onMouseDown={(event) => event.stopPropagation()}
                    role="dialog"
               >
                    <h1 id="new-client-title">Novo Cliente</h1>
                    <form className={styles.form} onSubmit={handleSubmit}>
                         <label className={styles.field}>
                              Nome Cliente <span>*</span>
                              <input autoFocus name="name" required type="text" />
                         </label>
                         <label className={styles.field}>
                              CPF <span>*</span>
                              <input autoComplete="off" inputMode="numeric" name="cpf" required type="text" />
                         </label>
                         <label className={styles.field}>
                              Telefone <span>*</span>
                              <input autoComplete="tel" inputMode="tel" name="phone" required type="tel" />
                         </label>
                         <label className={styles.field}>
                              CEP <span>*</span>
                              <input autoComplete="postal-code" inputMode="numeric" name="postalCode" required type="text" />
                         </label>
                         <label className={styles.field}>
                              Cidade <span>*</span>
                              <input autoComplete="address-level2" name="city" required type="text" />
                         </label>
                         <label className={styles.field}>
                              Estado <span>*</span>
                              <input autoComplete="address-level1" name="state" required type="text" />
                         </label>
                         <label className={`${styles.field} ${styles.wide}`}>
                              Endereço <span>*</span>
                              <input autoComplete="street-address" name="address" required type="text" />
                         </label>
                         <label className={styles.field}>
                              Bairro <span>*</span>
                              <input name="neighborhood" required type="text" />
                         </label>
                         <label className={styles.field}>
                              Número <span>*</span>
                              <input name="number" required type="text" />
                         </label>
                         <label className={`${styles.field} ${styles.wide}`}>
                              Complemento
                              <input autoComplete="address-line2" name="complement" type="text" />
                         </label>
                         <div className={styles.actions}>
                              <button className={styles.cancel} onClick={onClose} type="button">
                                   Cancelar
                              </button>
                              <button className={styles.save} type="submit">
                                   Salvar
                              </button>
                         </div>
                    </form>
               </section>
          </div>
     );
}
