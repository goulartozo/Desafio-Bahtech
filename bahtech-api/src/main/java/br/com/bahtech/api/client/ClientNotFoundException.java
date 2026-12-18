package br.com.bahtech.api.client;

public class ClientNotFoundException extends RuntimeException {
    public ClientNotFoundException(Long id) {
        super("Cliente não encontrado: " + id);
    }
}
