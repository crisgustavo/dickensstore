'use strict';
const { criarSeeder } = require('../seed-data/helpers');
const { CATALOGO } = require('../seed-data/catalogo');

module.exports = criarSeeder({
  tabela: 'genero',
  linhas: () => CATALOGO.map(({ nome, descricao }) => ({ nome, descricao })),
});
