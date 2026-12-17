import { useState } from "react";
import { Container } from "../../components/Container";
import { Header } from "../../components/Header";
import { ModalNewClient } from "../../components/ModalNewClient";

export function Clients() {
     const [isNewClientModalOpen, setIsNewClientModalOpen] = useState(false);

     return (
          <Container>
               <Header onNewClient={() => setIsNewClientModalOpen(true)} />
               {isNewClientModalOpen && (
                    <ModalNewClient onClose={() => setIsNewClientModalOpen(false)} />
               )}
          </Container>
     );
}
