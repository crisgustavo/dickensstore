'use strict';
const { criarSeeder } = require('../seed-data/helpers');

// [nome, tipo, descontoPercentual, descontoFixo, taxaPercentual, taxaFixa, ativo, código do banco (COMPE)]
const FORMAS = [
  ['Pix', 'pix', 5, null, 0.99, null, true, '461'],
  ['Cartão de Crédito', 'cartao_credito', null, null, 3.49, 0.39, true, '237'],
  ['Cartão de Débito', 'cartao_debito', null, null, 1.99, null, true, '237'],
  ['PayPal', 'paypal', null, null, 4.99, 0.6, true, '033'],
  ['PicPay', 'picpay', 3, null, 1.99, null, true, '341'],
  ['Google Pay', 'google_pay', null, null, 3.49, 0.39, true, '237'],
  ['Apple Pay', 'apple_pay', null, null, 3.49, 0.39, true, '237'],
  ['Samsung Pay', 'samsung_pay', null, null, 3.49, 0.39, false, '237'],
  ['Boleto Bancário', 'outros', null, null, null, 3.49, true, '001'],
];

module.exports = criarSeeder({
  tabela: 'forma_pagamento',
  async linhas({ mapa, obter }) {
    const bancos = await mapa('banco', 'idBanco', 'codigoBanco');
    return FORMAS.map(([nome, tipo, descontoPercentual, descontoFixo, taxaPercentual, taxaFixa, ativo, codigo]) => ({
      nome, tipo, descontoPercentual, descontoFixo, taxaPercentual, taxaFixa, ativo,
      banco: obter(bancos, codigo, 'Banco'),
    }));
  },
});
