'use strict';
const { criarSeeder } = require('../seed-data/helpers');

// "categoria" é interpretada como a condição/estado de conservação do exemplar
// (situacao + descricao + avaliacao de 1 a 5, conforme a migration).
module.exports = criarSeeder({
  tabela: 'categoria',
  linhas: () => [
    { situacao: 'Novo', descricao: 'Exemplar novo, sem uso, em perfeito estado de conservação.', avaliacao: 5 },
    { situacao: 'Seminovo', descricao: 'Exemplar com pouquíssimo uso e sem marcas aparentes.', avaliacao: 4 },
    { situacao: 'Usado - Bom estado', descricao: 'Exemplar usado, com pequenas marcas de manuseio e páginas íntegras.', avaliacao: 3 },
    { situacao: 'Usado - Estado regular', descricao: 'Exemplar usado, com desgaste visível na capa ou nas páginas, totalmente legível.', avaliacao: 2 },
  ],
});
