-- script p/ inserir dado na tabela Plano

INSERT INTO Plano (codigo, nome, custoMensal, data, descricao) VALUES ( 1001, 'Plano Fibra 500', 99.90, CURRENT_DATE, 'Plano de internet banda larga com 500Mbps de fibra, sem TV e sem telefone fixo. Ideal para streaming.' ); 

INSERT INTO Plano (codigo, nome, custoMensal, data, descricao) VALUES ( 1002, 'Plano Combo Familia', 199.90, CURRENT_DATE, 'Pacote completo: 300Mbps de internet movel e fibra, plano de TV com canais premium e telefone fixo ilimitado.' );
 
INSERT INTO Plano (codigo, nome, custoMensal, data, descricao) VALUES ( 1003, 'Plano Movel Essencial', 49.90, CURRENT_DATE, 'Plano de internet movel 4G com franquia de 10GB. Sem inclusao de fibra ou TV.' ); 

INSERT INTO Plano (codigo, nome, custoMensal, data, descricao) VALUES ( 1004, 'Plano Corporativo Gigabit', 499.00, CURRENT_DATE, 'Plano de internet fibra de 1 Gigabit (1000 Mbps) dedicado para empresas.' ); 

INSERT INTO Plano (codigo, nome, custoMensal, data, descricao) VALUES ( 1005, 'Plano TV Total', 129.50, CURRENT_DATE, 'Plano exclusivo de TV por assinatura com todos os pacotes de filmes e esportes inclusos. Sem internet.' );


-- script p/ inserir dado na tabela Cliente
INSERT INTO Cliente (codigo, nome, email) VALUES ( 2001, 'Ana Souza', 'ana.souza@email.com' );

INSERT INTO Cliente (codigo, nome, email) VALUES ( 2002, 'Bruno Lima', 'bruno.lima@email.com' );

 INSERT INTO Cliente (codigo, nome, email) VALUES ( 2003, 'Carla Mendes', 'carla.mendes@email.com' );

 INSERT INTO Cliente (codigo, nome, email) VALUES ( 2004, 'Daniel Rocha', 'daniel.rocha@email.com' );

 INSERT INTO Cliente (codigo, nome, email) VALUES ( 2005, 'Elisa Freitas', 'elisa.freitas@email.com' );

 INSERT INTO Cliente (codigo, nome, email) VALUES ( 2006, 'Fabio Gomes', 'fabio.gomes@email.com' );

INSERT INTO Cliente (codigo, nome, email) VALUES ( 2007, 'Giovanna Nunes', 'giovanna.nunes@email.com' ); 

INSERT INTO Cliente (codigo, nome, email) VALUES ( 2008, 'Hugo Almeida', 'hugo.almeida@email.com' );
INSERT INTO Cliente (codigo, nome, email) VALUES ( 2009, 'Isabela Costa', 'isabela.costa@email.com' ); 

INSERT INTO Cliente (codigo, nome, email) VALUES ( 2010, 'Joao Pereira', 'joao.pereira@email.com' );


--  script p/ inserir dado na tabela Pagamento
INSERT INTO Pagamento (codigo, valorPago, dataPagamento, codAss) VALUES
(
    4001,
    99.90,
    CURRENT_DATE(),
    3001
);

INSERT INTO Pagamento (codigo, valorPago, dataPagamento, codAss) VALUES
(
    4002,
    199.90,
    DATE_SUB(CURRENT_DATE(), INTERVAL 5 DAY),    3002
);

INSERT INTO Pagamento (codigo, valorPago, dataPagamento, codAss) VALUES
(
    4003,
    49.90,
    DATE_SUB(CURRENT_DATE(), INTERVAL 10 DAY),
    3003
);

INSERT INTO Pagamento (codigo, valorPago, dataPagamento, codAss) VALUES
(
    4004,
    129.50,
    CURRENT_DATE(),
    3004
);

INSERT INTO Pagamento (codigo, valorPago, dataPagamento, codAss) VALUES
(
    4005,
    99.90,
    DATE_SUB(CURRENT_DATE(), INTERVAL 2 DAY),   3005
);


--  script p/ inserir dado na tabela Assinatura

-- Variavel para a data inicio 
SET @DATA_INICIO_HOJE = CURRENT_DATE();

INSERT INTO Assinatura (codigo, inicioFidelidade, fimFidelidade, dataUltimoPagamento, custoFinal, descricao, codPlano, codCli) VALUES
(
    3001,
    @DATA_INICIO_HOJE,
    DATE_ADD(@DATA_INICIO_HOJE, INTERVAL 365 DAY),
    @DATA_INICIO_HOJE,
    99.90,
    'Contrato inicial com fidelidade de 12 meses. Desconto de 10% aplicado.',
    1001,
    2001
);

INSERT INTO Assinatura (codigo, inicioFidelidade, fimFidelidade, dataUltimoPagamento, custoFinal, descricao, codPlano, codCli) VALUES
(
    3002,
    DATE_SUB(@DATA_INICIO_HOJE, INTERVAL 60 DAY),
    DATE_ADD(DATE_SUB(@DATA_INICIO_HOJE, INTERVAL 60 DAY), INTERVAL 365 DAY),
    DATE_SUB(@DATA_INICIO_HOJE, INTERVAL 5 DAY),
    199.90,
    'Plano Combo Familia com fidelidade original. Valor promocional.',
    1002,
    2002
);

INSERT INTO Assinatura (codigo, inicioFidelidade, fimFidelidade, dataUltimoPagamento, custoFinal, descricao, codPlano, codCli) VALUES
(
    3003,
    DATE_SUB(@DATA_INICIO_HOJE, INTERVAL 300 DAY),
    DATE_ADD(DATE_SUB(@DATA_INICIO_HOJE, INTERVAL 300 DAY), INTERVAL 365 DAY),
    DATE_SUB(@DATA_INICIO_HOJE, INTERVAL 10 DAY),
    49.90,
    'Plano Movel Essencial em periodo promocional.',
    1003,
    2003
);

INSERT INTO Assinatura (codigo, inicioFidelidade, fimFidelidade, dataUltimoPagamento, custoFinal, descricao, codPlano, codCli) VALUES
(
    3004,
    @DATA_INICIO_HOJE,
    DATE_ADD(@DATA_INICIO_HOJE, INTERVAL 365 DAY),
    @DATA_INICIO_HOJE,
    129.50,
    'Plano TV Total, recem contratado.',
    1005,
    2004
);

INSERT INTO Assinatura (codigo, inicioFidelidade, fimFidelidade, dataUltimoPagamento, custoFinal, descricao, codPlano, codCli) VALUES
(
    3005,
    DATE_SUB(@DATA_INICIO_HOJE, INTERVAL 150 DAY),
    DATE_ADD(DATE_SUB(@DATA_INICIO_HOJE, INTERVAL 150 DAY), INTERVAL 365 DAY),
    DATE_SUB(@DATA_INICIO_HOJE, INTERVAL 2 DAY),
    99.90,
    'Plano Fibra 500, fidelidade em andamento.',
    1001,
    2005
);

