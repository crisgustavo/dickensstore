'use strict';
const { criarSeeder } = require('../seed-data/helpers');
const { AUTORES } = require('../seed-data/catalogo');

module.exports = criarSeeder({
  tabela: 'autor',
  linhas: () => Object.entries(AUTORES).map(([nome, descricao]) => ({ nome, descricao })),
});
