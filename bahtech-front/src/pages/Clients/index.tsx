import { useCallback, useEffect, useMemo, useState } from "react";
import { Container } from "../../components/Container";
import { Header } from "../../components/Header";
import { ModalNewClient } from "../../components/ModalNewClient";
import { clientsApi, type Client, type ClientPayload } from "../../services/clients";
import styles from "./styles.module.css";

export function Clients() {
     const [isNewClientModalOpen, setIsNewClientModalOpen] = useState(false);
     const [editingClient, setEditingClient] = useState<Client | undefined>();
     const [clients, setClients] = useState<Client[]>([]);
     const [nameFilter, setNameFilter] = useState("");
     const [cpfFilter, setCpfFilter] = useState("");
     const [isLoading, setIsLoading] = useState(true);
     const [pageError, setPageError] = useState("");

     const loadClients = useCallback(async () => {
          setIsLoading(true);
          setPageError("");
          try {
               setClients(await clientsApi.list());
          } catch {
               setPageError("Não foi possível carregar os clientes. Verifique se o servidor está ativo.");
          } finally {
               setIsLoading(false);
          }
     }, []);

     useEffect(() => {
          void loadClients();
     }, [loadClients]);

     const filteredClients = useMemo(() => {
          const normalizedName = nameFilter.trim().toLocaleLowerCase("pt-BR");
          const normalizedCpf = cpfFilter.replace(/\D/g, "");
          return clients.filter((client) => (
               client.name.toLocaleLowerCase("pt-BR").includes(normalizedName)
               && client.cpf.replace(/\D/g, "").includes(normalizedCpf)
          ));
     }, [clients, nameFilter, cpfFilter]);

     async function saveClient(payload: ClientPayload) {
          const normalizedPayload = {
               ...payload,
               cpf: payload.cpf.replace(/\D/g, ""),
               phone: payload.phone.replace(/\D/g, ""),
               postalCode: payload.postalCode.replace(/\D/g, ""),
               state: payload.state.trim().toUpperCase(),
          };

          if (editingClient) {
               await clientsApi.update(editingClient.id, normalizedPayload);
          } else {
               await clientsApi.create(normalizedPayload);
          }
          setEditingClient(undefined);
          await loadClients();
     }

     async function deactivateClient(client: Client) {
          if (!window.confirm(`Deseja inativar o cliente ${client.name}?`)) return;
          try {
               await clientsApi.deactivate(client.id);
               await loadClients();
          } catch {
               setPageError("Não foi possível inativar o cliente. Tente novamente.");
          }
     }

     function closeModal() {
          setIsNewClientModalOpen(false);
          setEditingClient(undefined);
     }

     return (
          <Container>
               <Header onNewClient={() => setIsNewClientModalOpen(true)} />
               <main className={styles.main}>
                    <section aria-label="Filtros de clientes" className={styles.filters}>
                         <label>
                              Nome Cliente
                              <input onChange={(event) => setNameFilter(event.target.value)} placeholder="Filtrar por nome" value={nameFilter} />
                         </label>
                         <label>
                              CPF
                              <input inputMode="numeric" onChange={(event) => setCpfFilter(event.target.value)} placeholder="Filtrar por CPF" value={cpfFilter} />
                         </label>
                    </section>

                    {pageError && <p className={styles.error} role="alert">{pageError}</p>}
                    {isLoading ? (
                         <p className={styles.message}>Carregando clientes...</p>
                    ) : (
                         <div className={styles.tableWrapper}>
                              <table className={styles.table}>
                                   <thead>
                                        <tr>
                                             <th>Nome Cliente</th>
                                             <th>CPF</th>
                                             <th>Telefone</th>
                                             <th>Endereço Completo</th>
                                             <th>Status</th>
                                             <th>Ações</th>
                                        </tr>
                                   </thead>
                                   <tbody>
                                        {filteredClients.map((client) => (
                                             <tr key={client.id}>
                                                  <td>{client.name}</td>
                                                  <td>{client.cpf}</td>
                                                  <td>{client.phone}</td>
                                                  <td>{[client.address, client.number, client.complement, client.neighborhood, client.city, client.state, client.postalCode].filter(Boolean).join(", ")}</td>
                                                  <td><span className={client.active ? styles.active : styles.inactive}>{client.active ? "Ativo" : "Inativo"}</span></td>
                                                  <td>
                                                       <div className={styles.rowActions}>
                                                            <button onClick={() => { setEditingClient(client); setIsNewClientModalOpen(true); }} type="button">Editar</button>
                                                            {client.active && <button className={styles.deactivate} onClick={() => void deactivateClient(client)} type="button">Inativar</button>}
                                                       </div>
                                                  </td>
                                             </tr>
                                        ))}
                                        {filteredClients.length === 0 && (
                                             <tr><td className={styles.empty} colSpan={6}>Nenhum cliente encontrado.</td></tr>
                                        )}
                                   </tbody>
                              </table>
                         </div>
                    )}
               </main>
               {isNewClientModalOpen && (
                    <ModalNewClient client={editingClient} onClose={closeModal} onSave={saveClient} />
               )}
          </Container>
     );
}
