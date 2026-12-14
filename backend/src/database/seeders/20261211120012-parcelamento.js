'use strict';
const { criarSeeder } = require('../seed-data/helpers');

// [forma de pagamento, maxParcelas, valorMinParcela, tipoJuros, jurosPercentual (a.m.), isentoAteParcela]
const REGRAS = [
  ['Cartão de Crédito', 12, 25, 'composto', 1.99, 3],
  ['Cartão de Débito', 1, null, 'sem_juros', 0, 1],
  ['Pix', 1, null, 'sem_juros', 0, 1],
  ['PayPal', 10, 30, 'simples', 2.5, 2],
  ['PicPay', 6, 20, 'sem_juros', 0, 6],
  ['Google Pay', 12, 25, 'composto', 1.99, 3],
  ['Apple Pay', 12, 25, 'composto', 1.99, 3],
  ['Samsung Pay', 12, 25, 'composto', 1.99, 3],
  ['Boleto Bancário', 1, null, 'sem_juros', 0, 1],
];

module.exports = criarSeeder({
  tabela: 'parcelamento',
  async linhas({ mapa, obter }) {
    const formas = await mapa('forma_pagamento', 'idFormaPagamento', 'nome');
    return REGRAS.map(([forma, maxParcelas, valorMinParcela, tipoJuros, jurosPercentual, isentoAteParcela]) => ({
      maxParcelas, valorMinParcela, tipoJuros, jurosPercentual, isentoAteParcela,
      formaPagamento: obter(formas, forma, 'Forma de pagamento'),
    }));
  },
});
