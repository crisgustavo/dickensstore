'use strict';

/**
 * Clientes e endereços FICTÍCIOS (a ordem é a mesma nos dois seeders:
 * o endereço N pertence ao cliente N, já que as migrations não têm FK entre eles).
 * Nomes, CNPJs, e-mails e endereços são inventados; e-mails usam example.com (domínio reservado).
 */
const CLIENTES = [
  { nome: 'Administrador Geral', slug: 'admin', admin: true,
    end: ['Rua das Hortênsias', '450', 'Sala 12', 'Savassi', 'Belo Horizonte', 'MG', '30140-120'] },
  { nome: 'Suporte Folha Dourada', slug: 'suporte', admin: true,
    end: ['Rua das Hortênsias', '450', 'Sala 12', 'Savassi', 'Belo Horizonte', 'MG', '30140-120'] },
  { nome: 'Livraria Horizonte Ltda', slug: 'horizonte',
    end: ['Rua das Acácias', '120', null, 'Vila Mariana', 'São Paulo', 'SP', '04120-210'] },
  { nome: 'Biblioteca Comunitária Ventos do Sul', slug: 'ventosdosul',
    end: ['Rua dos Ipês', '87', null, 'Cidade Baixa', 'Porto Alegre', 'RS', '90050-300'] },
  { nome: 'Colégio Aurora Boreal', slug: 'auroraboreal',
    end: ['Avenida das Araucárias', '1500', 'Bloco B', 'Água Verde', 'Curitiba', 'PR', '80240-110'] },
  { nome: 'Papelaria Chão de Letras ME', slug: 'chaodeletras',
    end: ['Rua 9', '322', null, 'Setor Bueno', 'Goiânia', 'GO', '74230-100'] },
  { nome: 'Instituto Cultural Rio Claro', slug: 'rioclaro',
    end: ['Rua Professora Helena Duarte', '76', 'Casa 2', 'Tijuca', 'Rio de Janeiro', 'RJ', '20520-050'] },
  { nome: 'Escola de Idiomas Babel Express', slug: 'babelexpress',
    end: ['Avenida das Gaivotas', '2300', 'Sala 3', 'Boa Viagem', 'Recife', 'PE', '51020-000'] },
  { nome: 'Sebo Papel Antigo ME', slug: 'papelantigo',
    end: ['Rua do Farol Velho', '15', null, 'Barra', 'Salvador', 'BA', '40140-110'] },
  { nome: 'Clube do Livro Vento Norte', slug: 'ventonorte',
    end: ['Rua dos Coqueiros', '640', 'Apto 402', 'Meireles', 'Fortaleza', 'CE', '60160-230'] },
  { nome: 'Cafeteria Literária Entrelinhas Ltda', slug: 'entrelinhas',
    end: ['Rua dos Navegantes', '210', null, 'Centro', 'Florianópolis', 'SC', '88010-400'] },
  { nome: 'Universidade Livre Saber Vivo', slug: 'sabervivo',
    end: ['SQN 305 Bloco C', 'S/N', null, 'Asa Norte', 'Brasília', 'DF', '70737-030'] },
  { nome: 'Editora e Distribuidora Letra Viva Ltda', slug: 'letraviva',
    end: ['Rua das Paineiras', '98', 'Galpão 1', 'Cambuí', 'Campinas', 'SP', '13024-050'] },
  { nome: 'Escola Estadual Prof. Marta Siqueira', slug: 'martasiqueira',
    end: ['Travessa das Mangueiras', '55', null, 'Nazaré', 'Belém', 'PA', '66035-170'] },
  { nome: 'Livraria Caminho das Letras Ltda', slug: 'caminhodasletras',
    end: ['Rua dos Buritis', '310', null, 'Adrianópolis', 'Manaus', 'AM', '69057-040'] },
  { nome: 'Centro de Estudos Ipê Amarelo', slug: 'ipeamarelo',
    end: ['Rua das Sibipirunas', '44', null, 'Jardim da Penha', 'Vitória', 'ES', '29060-100'] },
  { nome: 'Biblioteca Municipal Cecília Duarte', slug: 'ceciliaduarte',
    end: ['Rua das Jangadas', '180', null, 'Tirol', 'Natal', 'RN', '59020-100'] },
  { nome: 'Grupo Leitores da Madrugada', slug: 'leitoresmadrugada',
    end: ['Rua dos Ervais', '700', 'Fundos', 'Centro', 'Campo Grande', 'MS', '79002-050'] },
  { nome: 'Instituto Futuro Leitor', slug: 'futuroleitor',
    end: ['Avenida dos Jacarandás', '1250', null, 'Zona 7', 'Maringá', 'PR', '87020-040'] },
  { nome: 'Distribuidora Páginas do Cerrado Ltda', slug: 'paginascerrado',
    end: ['Rua das Seriemas', '63', 'Loja 4', 'Jardim Aclimação', 'Cuiabá', 'MT', '78050-000'] },
];

module.exports = { CLIENTES };
