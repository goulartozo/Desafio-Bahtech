package br.com.bahtech.api.client;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;
import java.time.OffsetDateTime;
import java.time.ZoneOffset;

@Entity
@Table(name = "clientes")
public class Client {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "nome", nullable = false, length = 150)
    private String name;

    @Column(name = "cpf", nullable = false, unique = true, length = 11)
    @JdbcTypeCode(SqlTypes.CHAR)
    private String cpf;

    @Column(name = "telefone", nullable = false, length = 11)
    private String phone;

    @Column(name = "cep", nullable = false, length = 8)
    @JdbcTypeCode(SqlTypes.CHAR)
    private String postalCode;

    @Column(name = "cidade", nullable = false, length = 100)
    private String city;

    @Column(name = "estado", nullable = false, length = 2)
    @JdbcTypeCode(SqlTypes.CHAR)
    private String state;

    @Column(name = "endereco", nullable = false, length = 200)
    private String address;

    @Column(name = "bairro", nullable = false, length = 100)
    private String neighborhood;

    @Column(name = "numero", nullable = false, length = 20)
    private String number;

    @Column(name = "complemento", length = 100)
    private String complement;

    @Column(name = "ativo", nullable = false)
    private boolean active = true;

    @Column(name = "atualizado_em", nullable = false)
    private OffsetDateTime updatedAt;

    protected Client() {
    }

    public Client(ClientRequest request) {
        updateFrom(request);
        this.active = true;
    }

    public void updateFrom(ClientRequest request) {
        this.name = request.name().trim();
        this.cpf = request.cpf();
        this.phone = request.phone();
        this.postalCode = request.postalCode();
        this.city = request.city().trim();
        this.state = request.state().trim().toUpperCase();
        this.address = request.address().trim();
        this.neighborhood = request.neighborhood().trim();
        this.number = request.number().trim();
        this.complement = request.complement() == null || request.complement().isBlank()
                ? null
                : request.complement().trim();
    }

    @PrePersist
    void setCreatedTimestamps() {
        this.updatedAt = OffsetDateTime.now(ZoneOffset.UTC);
    }

    @PreUpdate
    void touchUpdatedAt() {
        this.updatedAt = OffsetDateTime.now(ZoneOffset.UTC);
    }

    public void deactivate() {
        this.active = false;
    }

    public Long getId() { return id; }
    public String getName() { return name; }
    public String getCpf() { return cpf; }
    public String getPhone() { return phone; }
    public String getPostalCode() { return postalCode; }
    public String getCity() { return city; }
    public String getState() { return state; }
    public String getAddress() { return address; }
    public String getNeighborhood() { return neighborhood; }
    public String getNumber() { return number; }
    public String getComplement() { return complement; }
    public boolean isActive() { return active; }
}
