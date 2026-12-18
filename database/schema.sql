-- Desafio Bahtech - criação da tabela de clientes (PostgreSQL)

CREATE TABLE IF NOT EXISTS clientes (
    id            BIGINT       GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nome          VARCHAR(150) NOT NULL CHECK (btrim(nome) <> ''),
    cpf           CHAR(11)     NOT NULL UNIQUE CHECK (cpf ~ '^[0-9]{11}$'),
    telefone      VARCHAR(11)  NOT NULL CHECK (telefone ~ '^[0-9]{10,11}$'),
    cep           CHAR(8)      NOT NULL CHECK (cep ~ '^[0-9]{8}$'),
    cidade        VARCHAR(100) NOT NULL CHECK (btrim(cidade) <> ''),
    estado        CHAR(2)      NOT NULL CHECK (estado ~ '^[A-Z]{2}$'),
    endereco      VARCHAR(200) NOT NULL CHECK (btrim(endereco) <> ''),
    bairro        VARCHAR(100) NOT NULL CHECK (btrim(bairro) <> ''),
    numero        VARCHAR(20)  NOT NULL CHECK (btrim(numero) <> ''),
    complemento   VARCHAR(100),
    ativo         BOOLEAN      NOT NULL DEFAULT TRUE,
    criado_em     TIMESTAMPTZ  NOT NULL DEFAULT now(),
    atualizado_em TIMESTAMPTZ  NOT NULL DEFAULT now()
);
