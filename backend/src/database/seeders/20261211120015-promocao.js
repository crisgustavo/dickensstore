'use strict';
const { criarSeeder, carregarEscopo } = require('../seed-data/helpers');

const dia = (iso) => new Date(`${iso}T00:00:00-03:00`);

// Cada promoção tem UM escopo: produto, autor, editora, gênero, categoria, coletânea ou tipo de produto.
// [descricao, % desc, R$ desc, início, fim, ativo, escopo]
const PROMOCOES = [
  ['Clássicos em Oferta', 20, null, '2026-06-01', '2026-12-31', true, { genero: 'Clássicos Universais' }],
  ['Primavera Poética', 10, null, '2026-09-22', '2026-12-21', true, { genero: 'Poesia' }],
  ['Leve E-books', null, 5, '2026-07-01', '2027-06-30', true, { tipoProduto: 'E-book' }],
  ['Promoção Monteiro Lobato', 12, null, '2026-07-18', '2026-12-31', true, { autor: 'Monteiro Lobato' }],
  ['Oferta Duna', null, 10, '2026-10-01', '2027-01-31', true, { produto: 'Duna' }],
  ['Liquidação de Seminovos', 15, null, '2026-08-01', '2027-02-28', true, { categoria: 'Seminovo' }],
  ['Festival Intrínseca', 12, null, '2026-11-01', '2026-12-31', true, { editora: 'Editora Intrínseca' }],
  ['Semana Harry Potter', 10, null, '2026-07-31', '2026-12-31', true, { coletanea: 'Coleção Harry Potter' }],
  ['Semana da Ficção Científica', 15, null, '2026-05-25', '2026-05-31', false, { genero: 'Ficção Científica' }],
  ['Noite do Terror', 25, null, '2026-10-25', '2026-10-31', false, { genero: 'Terror' }],
];

module.exports = criarSeeder({
  tabela: 'promocao',
  async linhas(ctx) {
    const resolver = await carregarEscopo(ctx, ['produto', 'autor', 'editora', 'genero', 'categoria', 'coletanea', 'tipoProduto']);
    return PROMOCOES.map(([descricao, pct, fixo, ini, fim, ativo, escopo]) => ({
      descricao,
      descontoPercentual: pct,
      descontoFixo: fixo,
      dataInicio: dia(ini),
      dataFinal: dia(fim),
      ativo,
      ...resolver(escopo),
    }));
  },
});
