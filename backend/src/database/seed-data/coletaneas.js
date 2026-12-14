'use strict';

/**
 * Títulos (produto.descricao) de cada coletânea. Chaves = coletanea.nome.
 * produto.coletanea é uma FK simples: cada título só pode estar em UMA coletânea.
 */
const COLETANEA_TITULOS = {
  'Trilogia O Senhor dos Anéis': ['A Sociedade do Anel', 'As Duas Torres', 'O Retorno do Rei'],
  'Coleção Harry Potter': [
    'Harry Potter e a Pedra Filosofal', 'Harry Potter e a Câmara Secreta', 'Harry Potter e o Prisioneiro de Azkaban',
    'Harry Potter e o Cálice de Fogo', 'Harry Potter e a Ordem da Fênix', 'Harry Potter e o Enigma do Príncipe',
    'Harry Potter e as Relíquias da Morte',
  ],
  'As Crônicas de Nárnia': ['O Leão, a Feiticeira e o Guarda-Roupa', 'Príncipe Caspian', 'A Viagem do Peregrino da Alvorada'],
  'As Crônicas de Gelo e Fogo': ['A Guerra dos Tronos', 'A Fúria dos Reis', 'A Tormenta de Espadas', 'O Festim dos Corvos', 'A Dança dos Dragões'],
  'Trilogia Fundação': ['Fundação', 'Fundação e Império', 'Segunda Fundação'],
  'Coleção Duna': ['Duna', 'O Messias de Duna', 'Filhos de Duna'],
  'Trilogia Jogos Vorazes': ['Jogos Vorazes', 'Em Chamas', 'A Esperança'],
  'Trilogia Divergente': ['Divergente', 'Insurgente', 'Convergente'],
  'Trilogia Millennium': ['Os Homens que Não Amavam as Mulheres', 'A Menina que Brincava com Fogo', 'A Rainha do Castelo de Ar'],
  'Agatha Christie: Clássicos do Crime': [
    'Assassinato no Expresso do Oriente', 'Morte no Nilo', 'O Assassinato de Roger Ackroyd',
    'E Não Sobrou Nenhum', 'Convite para um Homicídio', 'A Casa Torta',
  ],
  'Sherlock Holmes: Coleção Essencial': ['Um Estudo em Vermelho', 'O Cão dos Baskervilles', 'O Signo dos Quatro'],
  'Mestres do Terror': [
    'It: A Coisa', 'O Iluminado', 'O Chamado de Cthulhu', 'Nas Montanhas da Loucura',
    'Histórias Extraordinárias', 'Contos de Terror, de Mistério e de Morte',
  ],
  'Terror Gótico Clássico': ['Drácula', 'Frankenstein', 'O Médico e o Monstro'],
  'Sítio do Picapau Amarelo': ['Reinações de Narizinho', 'Caçadas de Pedrinho', 'A Chave do Tamanho'],
  'Machado de Assis: Obras Essenciais': ['Dom Casmurro', 'Memórias Póstumas de Brás Cubas', 'Quincas Borba', 'O Alienista'],
  'Grandes Poetas Brasileiros': [
    'Alguma Poesia', 'Claro Enigma', 'Romanceiro da Inconfidência', 'Libertinagem', 'Antologia Poética', 'Morte e Vida Severina',
  ],
  'Roald Dahl: Coleção Encantada': [
    'Matilda', 'A Fantástica Fábrica de Chocolate', 'O BGA – O Bom Gigante Amigo', 'As Bruxas',
    'O Fantástico Sr. Raposo', 'James e o Pêssego Gigante',
  ],
  'Clássicos da Literatura Russa': ['Crime e Castigo', 'Os Irmãos Karamázov', 'Guerra e Paz', 'Anna Kariênina'],
  'Percy Jackson e os Olimpianos': ['Percy Jackson e o Ladrão de Raios', 'Percy Jackson e o Mar de Monstros'],
  // Sem Duna: ela já pertence à Coleção Duna.
  'Mestres da Ficção Científica': ['Eu, Robô', 'O Fim da Infância', 'Tropas Estelares', 'Androides Sonham com Ovelhas Elétricas?', 'Neuromancer'],
};

module.exports = { COLETANEA_TITULOS };
