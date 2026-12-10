-- Active: 1794486439517@@127.0.0.1@3306@smartcoffee_procedures_gabrielli
--Function: Armazena uma rotina criada dentro do MYSQL que recebe parâmetros , executa uma lógica e devolve um valor com RETURN.

--Exemplos de utilização:
--Calculo de frete(valor do frete)
--Escola (classificar médias com aprovado e reporvado)
--Financeiro (calcular juros - valor corrigido)
--Estoque (situação estoque - opções de checagem)

--EX 0: Estrutura básica

CREATE FUNCTION nome_funcao(parametro TIPO)
RETURNS TIPO_DE_RETORNO
DETERMINISTIC
BEGIN
    --PROCESSAMENTO
    RETURN VALOR;

END $$
DELIMITER;
--Obs: RETURNS: informa qual tipo será devolvido. RETURN informa o resultado devolvido.


--EX 1: Total de Item
DELIMITER $$
CREATE FUNCTION calcular_total_item(p_preco DECIMAL(10,2), p_quantidade INT)
RETURNS DECIMAL(10,2)
DETERMINISTIC
BEGIN
    RETURN p_preco * p_quantidade;
END $$
DELIMITER;
--OBS: Agora a função pode ser usada como se fosse uma função nativa
--Apresentar o resultado da FUNCTION
SELECT  nome, preco, calcular_total_item(preco, 3) AS Total_3_Unidades FROM produto;

--EX 2: COM DECISÃO - BASE EM FIDELIDADE
DELIMITER$$
CREATE FUNCTION classificar_fidelidade
(p_pontos INT)
RETURNS varchar(20)
DETERMINISTIC
BEGIN
    IF p_pontos >= 500 THEN
        RETURN 'OURO';
    ELSEIF p_pontos >= 200 THEN
        RETURN 'PRATA';
    ELSE
        RETURN 'BRONZE';
    END IF;
END$$

DELIMITER;

SELECT nome, pontos_fidelidade, classificar_fidelidade(pontos_fidelidade) AS Nível
FROM cliente;

--EX 3: EXEMPLO COM VARIÁVEL LOCAL
DELIMITER$$
CREATE FUNCTION calcular_desconto
(
    p_valor DECIMAL(10,2),
    p_pontos INT
)
RETURNS DECIMAL(10,2)
DETERMINISTIC
BEGIN
    DECLARE v_percentual DECIMAL (5,2);
    IF p_pontos >= 500 THEN
    SET v_percentual = 0.10;
    ELSEIF p_pontos >= 200 THEN
    SET v_percentual = 0.05;
    ELSE
    SET v_percentual = 0;
    END IF;
    RETURN p_valor * v_percentual;
END$$
DELIMITER;

DROP FUNCTION calcular_desconto;

--OBS : DETERMINISTIC?
--Uma função marcada como DETERMINISTIC delcara que, para os mesmos valores de entrada, o resultado será o mesmo

--Comparações entre FUNCTION x PROCEDURE x VIEW
--VIEW : SELECT ... FROM view - consulta reutilizável - vw_pedidos_abertos
--PROCEDURE: CALL ... - processo com várias etapas - registrar_pedido
--FUNCTION: dentro da expressão / SELECT - cálculo ou classificação - calcular_desconto

-----------------------ATIIDADE AMPLIADA - AULAS 14 E 15------------------------------------

--1. Function calcular_total_item
DELIMITER$$
CREATE FUNCTION calcular_total_item1 (p_preco DECIMAL(10,2), p_quantidade INT)
RETURNS DECIMAL(10,2)
DETERMINISTIC
BEGIN
    RETURN p_preco * p_quantidade;
END $$
DELIMITER;
SELECT  nome, preco, calcular_total_item(preco,3) AS Total_3_Unidades FROM produto;

--2. Function classificar_fidelidade
DELIMITER$$
CREATE FUNCTION classificar_fidelidade1(p_pontos INT)
RETURNS varchar(20)
DETERMINISTIC
BEGIN
    IF p_pontos >= 500 THEN
        RETURN 'OURO';
    ELSEIF p_pontos >= 300 THEN
        RETURN 'PRATA';
    ELSE
        RETURN 'BRONZE';
    END IF;
END$$
DELIMITER;

SELECT nome, pontos_fidelidade, classificar_fidelidade1(pontos_fidelidade) AS Nível_pontuação FROM cliente;

--3.Function calcular_desconto
DELIMITER$$
CREATE FUNCTION calcular_desconto1
(
    p_valor DECIMAL(10,2),
    p_pontos INT
)
RETURNS DECIMAL(10,2)
DETERMINISTIC
BEGIN
    DECLARE v_percentual DECIMAL (5,2);
    IF p_pontos >= 500 THEN
    SET v_percentual = 0.15;
    ELSEIF p_pontos >= 150 THEN
    SET v_percentual = 0.14;
    ELSE
    SET v_percentual = 0;
    END IF;
    RETURN p_valor * v_percentual;
END$$
DELIMITER;

SELECT calcular_desconto1(200.00, 1200) AS valor_desconto;

--4. Function situacao_estoque
DELIMITER$$
CREATE FUNCTION situacao_estoque
(
    p_quantidade INT
)
RETURNS VALOR (20)
DETERMINISTIC
BEGIN
    IF p_quantidade = 0 THEN
    RETURN 'SEM ESTOQUE';
        ELSEIF V_QUANTIDADE <=10 THEN
        SELECT 'ESTOQUE BAIXO';
    ELSE
        SELECT 'ESTOQUE NORMAL';
    END IF;
END$$

SELECT id_produto, situacao_estoque (quantidade) AS situacao_estoque FROM estoque;

--5.Testar todas em SELECT
--1
SELECT  nome, preco, calcular_total_item(preco,3) AS Total_3_Unidades FROM produto;
--2
SELECT nome, pontos_fidelidade, classificar_fidelidade1(pontos_fidelidade) AS Nível_pontuação FROM cliente;
--3
SELECT calcular_desconto1(200.00, 1200) AS valor_desconto;
--4
SELECT id_produto, situacao_estoque (quantidade) AS situacao_estoque FROM estoque;
--------------------------------------------------------------------------------------
--6. Criar auditoria_preco
CREATE TABLE auditoria_preco_produto (
    ID_AUDITORIA INT AUTO_INCREMENT,
    ID_PRODUTO INT NOT NULL,
    PRECO_ANTERIOR DECIMAL(10,2),
    PRECO_NOVO DECIMAL(10,2),
    ALTERDO_EM DATETIME DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT PK_ID_AUDITORIA_PRECO PRIMARY KEY (ID_AUDITORIA),
    CONSTRAINT FK_PRODUTO_PRECO FOREIGN KEY (ID_PRODUTO) REFERENCES PRODUTO (ID_PRODUTO)
);

-- 7. Trigger AFTER UPDATE de preço
DELIMITER $$
CREATE TRIGGER TRG_PRODUTO_PRECO_UPDATE
AFTER UPDATE ON PRODUTO
FOR EACH ROW
BEGIN
    IF OLD.PRECO <> NEW.PRECO THEN
        INSERT INTO AUDITORIA_PRECO
        (ID_PRODUTO, PRECO_ANTERIOR, PRECO_NOVO)
        VALUES (NEW.ID_PRODUTO, OLD.PRECO, NEW.PRECO);
    END IF;
END $$
DELIMITER ;


-- 8. Trigger BEFORE UPDATE impedindo estoque negativo
DELIMITER $$
CREATE TRIGGER TRG_ESTOQUE_BEFORE_UPDATE
BEFORE UPDATE ON ESTOQUE
FOR EACH ROW
BEGIN
    IF NEW.QUANTIDADE < 0 THEN
    SIGNAL SQLSTATE '45000'
    SET MESSAGE_TEXT = 'ESTOQUE NÃO PODE FICAR NEGATIVO';
    END IF;
END $$

DELIMITER;

-- 9. Criar log_exclusao_produto

CREATE TABLE LOG_EXCLUSAO_PRODUTO2
(
    ID_LOG INT AUTO_INCREMENT,
    ID_PRODUTO INT,
    NOME_PRODUTO VARCHAR(120),
    EXCLUIDO_EM DATETIME DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT PK_ID_LOG2 PRIMARY KEY (ID_LOG),
    CONSTRAINT FK_PRODUTO_ID2 FOREIGN KEY (ID_PRODUTO) REFERENCES PRODUTO (ID_PRODUTO)
);

-- 10. Trigger AFTER DELETE
DELIMITER $$
CREATE TRIGGER TRG_PRODUTO_AFTER_DELETE
AFTER DELETE ON PRODUTO
FOR EACH ROW
BEGIN
    INSERT INTO LOG_EXCLUSAO_PRODUTO(ID_PRODUTO, NOME_PRODUTO)
    VALUES (OLD.ID_PRODUTO, OLD.NOME);
END $$

DELIMITER;

-- 11. Demonstrar operação bloqueada

INSERT INTO LOG_EXCLUSAO_PRODUTO(ID_PRODUTO, NOME_PRODUTO) VALUES (1, 'TESTE');

-- 12. Demonstrar histórico gerado automaticamente

SELECT * FROM LOG_EXCLUSAO_PRODUTO;

-- 13. SHOW TRIGGERS
SHOW TRIGGERS;

-- 14. SHOW CREATE TRIGGER
SHOW CREATE TRIGGER TRG_PRODUTO_AFTER_DELETE;

-- 15. Explique: Function x Procedure x View x Trigger

--TRIGGER É UMA ROTINA ASSOCIADA A UMA TABELA QUE É EXECUTADA AUTOMATICAMENTE QUANDO OCORRE UM INSERT, UPDATE, DELETE
--APLICAÇÕES NO DIA-A-DIA
--AUDITORIA: REGISTRAR PRECO ANTIGO E NOVO SEMPRE QUE UM PRODUTO MUDA
--SEGURANÇA: REGISTAR EXCLUSÕES IMPORTANTES

-- 16. Cite 3 regras em que CHECK/UNIQUE/FK seriam melhores que Trigger

-- Check - Maneira mais rápida de sinalizar que o parametro tem que ser maior que 0.
-- Unique - Maneira de sinalizar que o parametro é unico, ou seja nenhum outro podera ter o mesmo.
-- FK - Maneira de sinalizar relação entre as tabelas, a fim de melhorar as informações de uma tabelas

-- DESAFIO: crie uma automação própria e justifique a escolha do recurso.
delimiter $$
create trigger trg_estoque_inicial
after insert on produto
for each row
begin
    insert into estoque (id_produto, quantidade)
    values (new.id_produto, 0);
end $$
delimiter;

-- O trigger executa a ação no momento do cadastro, evitando que um produto fique sem seu registro inicial de estoque.




--TRIGGERS
--TRIGGER É UMA ROTINA ASSOCIADA A UMA TABELA QUE É EXECUTADA AUTOMATICAMENTE QUANDO OCORRE UM INSERT, UPDATE, DELETE
--APLICAÇÕES NO DIA-A-DIA
--AUDITORIA: REGISTRAR PRECO ANTIGO E NOVO SEMPRE QUE UM PRODUTO MUDA
--SEGURANÇA: REGISTAR EXCLUSÕES IMPORTANTES

--ESTOQUE: IMPEDIR QUANTIDADE NEGATIVA
--HOSPITAL: REGISTRAR ALTERAÇÕES EM DADOS CRITICOS
--FINANCEIRA: CRIAR HISTÓRICO DE MUDANÇA DE STTAUS DE PAGAMENTO

--EX 1: AUDITORIA DE PRECO

CREATE TABLE AUDITORIA_PRECO (
    ID_AUDITORIA INT AUTO_INCREMENT,
    ID_PRODUTO INT NOT NULL,
    PRECO_ANTERIOR DECIMAL(10,2),
    PRECO_NOVO DECIMAL(10,2),
    ALTERDO_EM DATETIME DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT PK_ID_AUDITORIA PRIMARY KEY (ID_AUDITORIA),
    CONSTRAINT FK_PRODUTO FOREIGN KEY (ID_PRODUTO) REFERENCES PRODUTO (ID_PRODUTO)
);

DELIMITER$$
CREATE TRIGGER TRG_PRODUTO_PRECO_UPDATE
AFTER UPDATE ON PRODUTO
FOR EACH ROW
BEGIN
        IF OLD.PRECO <> NEW.PRECO THEN
        INSERT INTO auditoria_preco (ID_PRODUTO, PRECO_ANTERIOR, PRECO_NOVO)
        VALUES (NEW.ID_PRODUTO, OLD.PRECO, NEW.PRECO);
    END IF;
END$$
DELIMITER;

SELECT ID_PRODUTO, NOME, PRECO FROM produto
WHERE id_produto = 1;

UPDATE produto
SET PRECO = 10.50
WHERE ID_PRODUTO = 1;

SELECT * FROM auditoria_preco
ORDER BY ID_AUDITORIA DESC;

--OBS : BOA PRÁTICA - SEMPRE MOSTRE O ESTADO ANTES (BEFORE) , EXECUTE A MUDANÇA E DEPOIS CONSULTE O ESTADO DEPOIS (AFTER)
--BEORE antes de gravar validar estoque negativo
--AFTER depois de gravar registrar histórico/ auditoria
--INSERT (OLD não) (NEW sim)
--UPDATE (OLD sim) (NEW sim)

--EX 2 - VALIDAÇÃO AUTOMATICA COM SIGNAL
DELIMITER$$
CREATE TRIGGER TRG_ESTOQUE_BEFORE_UPDATE
BEFORE UPDATE ON ESTOQUE
FOR EACH ROW
BEGIN
        IF NEW.QUANTIDADE < 0 THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT - 'ESTOQUE NÃO PODE FICAR NEGATIVO';
    END IF;
END$$

DELIMITER;

--EX 3: BEFORE INSERT - ANTES DE INSERIR DADOS

DELIMITER$$
CREATE TRIGGER TRG_PRODUTO_BEFORE_INSERT
BEFORE INSERT ON PRODUTO
FOR EACH ROW
BEGIN
    IF NEW.PRECO <= 0 THEN
    SIGNAL SQLSTATE '45000'
    SET MESSAGE_TEXT -'PRECO DEVE SER MAIOR QUE ZERO';
    END IF;
    END$$

    DELIMITER;

    SELECT * FROM PRODUTO;
    
INSERT INTO PRODUTO (ID_CATEGORIA, NOME, PRECO, ATIVO) VALUES (1, 'CAFÉ AMERICANO', -2.00, TRUE);


--EX 4 : EXCLUSÃO DE REGISTRO - AFTER DELETE

CREATE TABLE LOG_EXCLUSAO_PRODUTO
(
    ID_LOG INT AUTO_INCREMENT,
    ID_PRODUTO INT,
    NOME_PRODUTO VARCHAR(120),
    EXCLUIDO_EM DATETIME DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT PK_ID_LOG PRIMARY KEY (ID_LOG),
    CONSTRAINT FK_PRODUTO_ID FOREIGN KEY (ID_PRODUTO) REFERENCES PRODUTO (ID_PRODUTO)
);

DELIMITER $$

CREATE TRIGGER TRG_PRODUTO_AFTER_DELETE
AFTER DELETE ON PRODUTO
FOR EACH ROW
BEGIN
    INSERT INTO LOG_EXCLUSAO_PRODUTO(ID_PRODUTO, NOME_PRODUTO)
    VALUES (OLD.ID_PRODUTO, OLD.NOME);

END$$
DELIMITER ;

--TESTANDO
INSERT INTO LOG_EXCLUSAO_PRODUTO(ID_PRODUTO, NOME_PRODUTO) VALUES (1, 'TESTE');

SELECT * FROM LOG_EXCLUSAO_PRODUTO;

DELETE FROM log_exclusao_produto
WHERE ID_LOG = 1;


--COMO GERENCIAR

SHOW TRIGGERS;

SHOW CREATE TRIGGER NOME_TRIGGER;

DROP TRIGGER IF EXISTS NOME_TRIGGER;