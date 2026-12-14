'use strict';
const { criarSeeder } = require('../seed-data/helpers');

module.exports = criarSeeder({
  tabela: 'tipo_produto',
  linhas: () => [
    { nome: 'Livro Brochura', descricao: 'Livro impresso com capa flexível (brochura).' },
    { nome: 'Livro Capa Dura', descricao: 'Livro impresso com capa dura, em edição de luxo ou de colecionador.' },
    { nome: 'E-book', descricao: 'Livro digital em formato EPUB/PDF, com entrega imediata por download.' },
    { nome: 'Audiolivro', descricao: 'Livro narrado em formato de áudio digital.' },
  ],
});
