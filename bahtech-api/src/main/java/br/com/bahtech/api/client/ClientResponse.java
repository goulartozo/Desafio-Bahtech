package br.com.bahtech.api.client;

public record ClientResponse(
        Long id,
        String name,
        String cpf,
        String phone,
        String postalCode,
        String city,
        String state,
        String address,
        String neighborhood,
        String number,
        String complement,
        boolean active
) {
    public static ClientResponse from(Client client) {
        return new ClientResponse(
                client.getId(), client.getName(), client.getCpf(), client.getPhone(),
                client.getPostalCode(), client.getCity(), client.getState(), client.getAddress(),
                client.getNeighborhood(), client.getNumber(), client.getComplement(), client.isActive()
        );
    }
}
