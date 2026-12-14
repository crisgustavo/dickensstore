'use strict';
const { criarSeeder } = require('../seed-data/helpers');

// Coletâneas, boxes e séries reais. A migration não tem vínculo entre coletanea e produto,
// por isso a composição fica descrita no texto.
const COLETANEAS = [
  ['Trilogia O Senhor dos Anéis', 'A Sociedade do Anel, As Duas Torres e O Retorno do Rei, de J. R. R. Tolkien.'],
  ['Coleção Harry Potter', 'Série completa com os sete livros da saga do bruxo Harry Potter, de J. K. Rowling.'],
  ['As Crônicas de Nárnia', 'Os sete volumes da série de fantasia de C. S. Lewis, de O Sobrinho do Mago a A Última Batalha.'],
  ['As Crônicas de Gelo e Fogo', 'Os cinco primeiros volumes da saga de George R. R. Martin, de A Guerra dos Tronos a A Dança dos Dragões.'],
  ['Trilogia Fundação', 'Fundação, Fundação e Império e Segunda Fundação, de Isaac Asimov.'],
  ['Coleção Duna', 'Os três primeiros livros da saga de Frank Herbert: Duna, O Messias de Duna e Filhos de Duna.'],
  ['Trilogia Jogos Vorazes', 'Jogos Vorazes, Em Chamas e A Esperança, de Suzanne Collins.'],
  ['Trilogia Divergente', 'Divergente, Insurgente e Convergente, de Veronica Roth.'],
  ['Trilogia Millennium', 'Os três primeiros livros da série de Stieg Larsson, a partir de Os Homens que Não Amavam as Mulheres.'],
  ['Agatha Christie: Clássicos do Crime', 'Seleção de romances policiais da Rainha do Crime, com Assassinato no Expresso do Oriente e Morte no Nilo.'],
  ['Sherlock Holmes: Coleção Essencial', 'Romances de Arthur Conan Doyle com o detetive de Baker Street, como Um Estudo em Vermelho e O Cão dos Baskervilles.'],
  ['Mestres do Terror', 'Seleção de Stephen King, H. P. Lovecraft e Edgar Allan Poe para quem gosta de arrepios.'],
  ['Terror Gótico Clássico', 'Drácula, Frankenstein e O Médico e o Monstro reunidos em uma coleção gótica.'],
  ['Sítio do Picapau Amarelo', 'Aventuras de Monteiro Lobato com Narizinho, Pedrinho, Emília e o Visconde de Sabugosa.'],
  ['Machado de Assis: Obras Essenciais', 'Dom Casmurro, Memórias Póstumas de Brás Cubas, Quincas Borba e O Alienista.'],
  ['Grandes Poetas Brasileiros', 'Seleção com Carlos Drummond de Andrade, Cecília Meireles, Manuel Bandeira, Vinicius de Moraes e João Cabral.'],
  ['Roald Dahl: Coleção Encantada', 'Matilda, A Fantástica Fábrica de Chocolate, As Bruxas e outros clássicos de Roald Dahl.'],
  ['Clássicos da Literatura Russa', 'Seleção com Dostoiévski e Tolstói: Crime e Castigo, Os Irmãos Karamázov, Guerra e Paz e Anna Kariênina.'],
  ['Percy Jackson e os Olimpianos', 'A série de cinco livros de Rick Riordan, a partir de Percy Jackson e o Ladrão de Raios.'],
  ['Mestres da Ficção Científica', 'Seleção com Isaac Asimov, Arthur C. Clarke, Robert A. Heinlein, Philip K. Dick e William Gibson.'],
];

module.exports = criarSeeder({
  tabela: 'coletanea',
  linhas: () => COLETANEAS.map(([nome, descricao]) => ({ nome, descricao })),
});
