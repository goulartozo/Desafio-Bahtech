package br.com.bahtech.api.client;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record ClientRequest(
        @NotBlank @Size(max = 150) String name,
        @NotBlank @Pattern(regexp = "[0-9]{11}", message = "CPF deve ter 11 dígitos") String cpf,
        @NotBlank @Pattern(regexp = "[0-9]{10,11}", message = "Telefone deve ter 10 ou 11 dígitos") String phone,
        @NotBlank @Pattern(regexp = "[0-9]{8}", message = "CEP deve ter 8 dígitos") String postalCode,
        @NotBlank @Size(max = 100) String city,
        @NotBlank @Pattern(regexp = "[A-Za-z]{2}", message = "Estado deve ter a sigla de 2 letras") String state,
        @NotBlank @Size(max = 200) String address,
        @NotBlank @Size(max = 100) String neighborhood,
        @NotBlank @Size(max = 20) String number,
        @Size(max = 100) String complement
) {
}
