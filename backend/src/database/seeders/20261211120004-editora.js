'use strict';
const { criarSeeder } = require('../seed-data/helpers');

// Editoras reais que atuam no mercado brasileiro.
const EDITORAS = [
  'Companhia das Letras', 'Editora Rocco', 'Editora Record', 'Editora Intrínseca', 'Editora Aleph',
  'Editora Arqueiro', 'Globo Livros', 'Editora Nova Fronteira', 'Editora Objetiva', 'Editora Sextante',
  'Editora Planeta', 'DarkSide Books', 'Editora Martin Claret', 'Editora Zahar', 'Editora 34',
  'Editora Moderna', 'Editora Ática', 'Editora Scipione', 'Editora Principis', 'Editora Todavia',
  'Editora Autêntica', 'L&PM Editores', 'Galera Record', 'HarperCollins Brasil', 'Editora Suma',
  'Editora Melhoramentos', 'Editora Saraiva', 'Editora FTD', 'WMF Martins Fontes', 'Editora Seguinte',
  'Editora Alfaguara', 'Editora Pensamento', 'Editora Wish', 'Editora Verus', 'Editora Novo Conceito',
];

module.exports = criarSeeder({
  tabela: 'editora',
  linhas: () => EDITORAS.map((nome) => ({ nome })),
});
