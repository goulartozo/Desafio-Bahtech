import { useEffect, useState, type FormEvent } from "react";
import styles from "./styles.module.css";
import type { Client, ClientPayload } from "../../services/clients";

type ModalNewClientProps = {
     onClose: () => void;
     onSave: (client: ClientPayload) => Promise<void>;
     client?: Client;
};

const emptyClient: ClientPayload = {
     name: "",
     cpf: "",
     phone: "",
     postalCode: "",
     city: "",
     state: "",
     address: "",
     neighborhood: "",
     number: "",
     complement: "",
};

type ViaCepAddress = {
     localidade?: string;
     uf?: string;
     logradouro?: string;
     bairro?: string;
     erro?: boolean;
};

export function ModalNewClient({
     onClose,
     onSave,
     client,
}: ModalNewClientProps) {
     const [form, setForm] = useState<ClientPayload>(client ?? emptyClient);
     const [isSaving, setIsSaving] = useState(false);
     const [error, setError] = useState("");

     useEffect(() => {
          const postalCode = form.postalCode.replace(/\D/g, "");
          if (postalCode.length !== 8) return;

          const controller = new AbortController();
          fetch(`https://viacep.com.br/ws/${postalCode}/json/`, {
               signal: controller.signal,
          })
               .then((response) => response.json() as Promise<ViaCepAddress>)
               .then((address) => {
                    if (address.erro) return;
                    setForm((current) => ({
                         ...current,
                         city: address.localidade ?? current.city,
                         state: address.uf ?? current.state,
                         address: address.logradouro || current.address,
                         neighborhood: address.bairro || current.neighborhood,
                    }));
               })
               .catch(() => undefined);

          return () => controller.abort();
     }, [form.postalCode]);

     function updateField(field: keyof ClientPayload, value: string) {
          setForm((current) => ({ ...current, [field]: value }));
     }

     async function handleSubmit(event: FormEvent<HTMLFormElement>) {
          event.preventDefault();
          setIsSaving(true);
          setError("");
          try {
               await onSave(form);
               onClose();
          } catch {
               setError("Não foi possível salvar o cliente. Tente novamente.");
          } finally {
               setIsSaving(false);
          }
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
                    <h1 id="new-client-title">
                         {client ? "Editar Cliente" : "Novo Cliente"}
                    </h1>
                    <form className={styles.form} onSubmit={handleSubmit}>
                         <label className={styles.field}>
                              <span className={styles.label}>Nome Cliente</span>
                              <input
                                   autoFocus
                                   name="name"
                                   onChange={(event) =>
                                        updateField("name", event.target.value)
                                   }
                                   required
                                   type="text"
                                   value={form.name}
                              />
                         </label>
                         <label className={styles.field}>
                              <span className={styles.label}>CPF</span>
                              <input
                                   autoComplete="off"
                                   inputMode="numeric"
                                   name="cpf"
                                   onChange={(event) =>
                                        updateField("cpf", event.target.value)
                                   }
                                   required
                                   pattern="\d{3}\.?\d{3}\.?\d{3}-?\d{2}"
                                   maxLength={14}
                                   title="Digite um CPF válido, ex: 123.456.789-09"
                                   type="text"
                                   value={form.cpf}
                              />
                         </label>
                         <label className={styles.field}>
                              <span className={styles.label}>Telefone</span>
                              <input
                                   autoComplete="tel"
                                   inputMode="tel"
                                   name="phone"
                                   onChange={(event) =>
                                        updateField("phone", event.target.value)
                                   }
                                   required
                                   maxLength={11}
                                   pattern="\d{11}"
                                   title="Digite um telefone válido, ex: 5199999-9999"
                                   type="tel"
                                   value={form.phone}
                              />
                         </label>
                         <label className={styles.field}>
                              <span className={styles.label}>CEP</span>
                              <input
                                   autoComplete="postal-code"
                                   inputMode="numeric"
                                   name="postalCode"
                                   onChange={(event) =>
                                        updateField(
                                             "postalCode",
                                             event.target.value,
                                        )
                                   }
                                   required
                                   type="text"
                                   pattern="\d{8}"
                                   title="Digite um CEP válido, ex: 12345678"
                                   maxLength={8}
                                   value={form.postalCode}
                              />
                         </label>
                         <label className={styles.field}>
                              <span className={styles.label}>Cidade</span>
                              <input
                                   autoComplete="address-level2"
                                   name="city"
                                   onChange={(event) =>
                                        updateField("city", event.target.value)
                                   }
                                   required
                                   type="text"
                                   value={form.city}
                              />
                         </label>
                         <label className={styles.field}>
                              <span className={styles.label}>Estado</span>
                              <input
                                   autoComplete="address-level1"
                                   name="state"
                                   maxLength={2}
                                   onChange={(event) =>
                                        updateField("state", event.target.value)
                                   }
                                   required
                                   type="text"
                                   value={form.state}
                              />
                         </label>
                         <label className={`${styles.field} ${styles.wide}`}>
                              <span className={styles.label}>Endereço</span>
                              <input
                                   autoComplete="street-address"
                                   name="address"
                                   onChange={(event) =>
                                        updateField(
                                             "address",
                                             event.target.value,
                                        )
                                   }
                                   required
                                   type="text"
                                   value={form.address}
                              />
                         </label>
                         <label className={styles.field}>
                              <span className={styles.label}>Bairro</span>
                              <input
                                   name="neighborhood"
                                   onChange={(event) =>
                                        updateField(
                                             "neighborhood",
                                             event.target.value,
                                        )
                                   }
                                   required
                                   type="text"
                                   value={form.neighborhood}
                              />
                         </label>
                         <label className={styles.field}>
                              <span className={styles.label}>Número</span>
                              <input
                                   name="number"
                                   onChange={(event) =>
                                        updateField(
                                             "number",
                                             event.target.value,
                                        )
                                   }
                                   required
                                   type="text"
                                   value={form.number}
                              />
                         </label>
                         <label className={`${styles.field} ${styles.wide}`}>
                              <span className={styles.label}>Complemento</span>
                              <input
                                   autoComplete="address-line2"
                                   name="complement"
                                   onChange={(event) =>
                                        updateField(
                                             "complement",
                                             event.target.value,
                                        )
                                   }
                                   type="text"
                                   value={form.complement}
                              />
                         </label>
                         {error && (
                              <p className={styles.error} role="alert">
                                   {error}
                              </p>
                         )}
                         <div className={styles.actions}>
                              <button
                                   className={styles.cancel}
                                   onClick={onClose}
                                   type="button"
                              >
                                   Cancelar
                              </button>
                              <button
                                   className={styles.save}
                                   disabled={isSaving}
                                   type="submit"
                              >
                                   {isSaving ? "Salvando..." : "Salvar"}
                              </button>
                         </div>
                    </form>
               </section>
          </div>
     );
}
