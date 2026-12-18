package br.com.bahtech.api.client;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ClientService {

    private final ClientRepository repository;

    public ClientService(ClientRepository repository) {
        this.repository = repository;
    }

    @Transactional(readOnly = true)
    public List<ClientResponse> list() {
        return repository.findAll().stream().map(ClientResponse::from).toList();
    }

    @Transactional
    public ClientResponse create(ClientRequest request) {
        return ClientResponse.from(repository.saveAndFlush(new Client(request)));
    }

    @Transactional
    public ClientResponse update(Long id, ClientRequest request) {
        Client client = getClient(id);
        client.updateFrom(request);
        return ClientResponse.from(repository.saveAndFlush(client));
    }

    @Transactional
    public void deactivate(Long id) {
        Client client = getClient(id);
        client.deactivate();
    }

    private Client getClient(Long id) {
        return repository.findById(id).orElseThrow(() -> new ClientNotFoundException(id));
    }
}
