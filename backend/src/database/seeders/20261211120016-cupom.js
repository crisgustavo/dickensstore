'use strict';
const { criarSeeder, carregarEscopo } = require('../seed-data/helpers');

const dia = (iso) => new Date(`${iso}T00:00:00-03:00`);

// A tabela não tem coluna "codigo": o código do cupom vai no início da descrição.
// [descricao, regra, % desc, R$ desc, desc. máximo (R$), início, fim, quantidade, usados, ativo, escopo]
const CUPONS = [
  ['BEMVINDO10 - 10% de desconto na primeira compra', 'valor_total', 10, null, 30, '2026-01-01', '2027-12-31', 5000, 1342, true, {}],
  ['FRETEGRATIS - Frete grátis em compras acima de R$ 150', 'frete', 100, null, 35, '2026-01-01', '2027-06-30', 2000, 611, true, {}],
  ['FICCAO15 - 15% de desconto em Ficção Científica', 'item_venda', 15, null, 40, '2026-03-01', '2027-03-01', 500, 87, true, { genero: 'Ficção Científica' }],
  ['FANTASIA20 - 20% de desconto em Fantasia', 'item_venda', 20, null, 50, '2026-06-01', '2027-05-31', 300, 120, true, { genero: 'Fantasia' }],
  ['MACHADO10 - 10% de desconto em livros de Machado de Assis', 'item_venda', 10, null, 20, '2026-01-01', '2027-12-31', 400, 35, true, { autor: 'Machado de Assis' }],
  ['EBOOK25 - 25% de desconto em e-books', 'item_venda', 25, null, 25, '2026-01-01', '2027-12-31', 1000, 410, true, { tipoProduto: 'E-book' }],
  ['SEBO10 - R$ 10 de desconto em livros seminovos', 'item_venda', null, 10, 10, '2026-01-01', '2027-12-31', 300, 58, true, { categoria: 'Seminovo' }],
  ['CLASSICOS12 - 12% de desconto em Clássicos Universais', 'item_venda', 12, null, 30, '2026-05-01', '2027-04-30', 400, 66, true, { genero: 'Clássicos Universais' }],
  ['POESIA10 - 10% de desconto em Poesia', 'item_venda', 10, null, 20, '2026-05-01', '2027-04-30', 300, 41, true, { genero: 'Poesia' }],
  ['NATAL20 - R$ 20 de desconto em compras acima de R$ 120', 'valor_total', null, 20, 20, '2026-12-01', '2026-12-31', 800, 96, true, {}],
  ['BLACKFRIDAY30 - 30% de desconto na compra', 'valor_total', 30, null, 80, '2026-11-23', '2026-11-30', 1500, 1500, false, {}],
  ['ALEPH10 - 10% de desconto em livros da Editora Aleph', 'item_venda', 10, null, 25, '2026-08-01', '2027-07-31', 400, 52, true, { editora: 'Editora Aleph' }],
  ['POTTER15 - 15% de desconto na Coleção Harry Potter', 'item_venda', 15, null, 40, '2026-07-31', '2027-07-31', 300, 77, true, { coletanea: 'Coleção Harry Potter' }],
  ['TERROR13 - 13% de desconto em Terror', 'item_venda', 13, null, 30, '2026-10-01', '2026-10-31', 500, 74, false, { genero: 'Terror' }],
];

module.exports = criarSeeder({
  tabela: 'cupom',
  async linhas(ctx) {
    const resolver = await carregarEscopo(ctx, ['autor', 'editora', 'genero', 'categoria', 'coletanea', 'tipoProduto']);
    return CUPONS.map(([descricao, regra, pct, fixo, maximo, ini, fim, quantidade, usados, ativo, escopo]) => ({
      descricao, regra,
      descontoPercentual: pct,
      descontoFixo: fixo,
      descontoMaximo: maximo,
      dataInicio: dia(ini),
      dataFinal: dia(fim),
      quantidade, usados, ativo,
      ...resolver(escopo),
    }));
  },
});
