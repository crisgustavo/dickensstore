'use strict';
const { criarSeeder, criarAleatorio, gerarIe, CNPJ_EMPRESA } = require('../seed-data/helpers');

// Empresa 100% fictícia (CNPJ gerado com dígitos válidos, mas sem vínculo com nenhuma empresa real).
module.exports = criarSeeder({
  tabela: 'empresa',
  linhas: () => [
    {
      razao: 'Folha Dourada Comércio de Livros Ltda',
      fantasia: 'Livraria Folha Dourada',
      cnpj: CNPJ_EMPRESA,
      ie: gerarIe(criarAleatorio(7002)),
      fone: '(31) 3000-0101',
      email: 'contato@folhadourada.example.com',
      endereco: 'Rua das Hortênsias',
      numero: '450',
      bairro: 'Savassi',
      cidade: 'Belo Horizonte',
      uf: 'MG',
      logotipo: '/uploads/empresa/logotipo.png',
      logomarca: '/uploads/empresa/logomarca.png',
    },
  ],
});
