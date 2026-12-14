'use strict';

/**
 * Editora por autor — preenchida APENAS onde há confiança de que é a editora atual da obra
 * no Brasil. Edições variam (reedições, mudança de selo), então o restante fica NULL em
 * produto.editora e pode ser completado depois.
 * Os nomes devem existir em seeders/...-editora.js.
 */
const EDITORA_POR_AUTOR = {
  'J. K. Rowling': 'Editora Rocco',
  'Suzanne Collins': 'Editora Rocco',
  'Veronica Roth': 'Editora Rocco',
  'Clarice Lispector': 'Editora Rocco',
  'Margaret Atwood': 'Editora Rocco',
  'J. R. R. Tolkien': 'HarperCollins Brasil',
  'Agatha Christie': 'HarperCollins Brasil',
  'Frank Herbert': 'Editora Aleph',
  'Isaac Asimov': 'Editora Aleph',
  'Arthur C. Clarke': 'Editora Aleph',
  'Philip K. Dick': 'Editora Aleph',
  'William Gibson': 'Editora Aleph',
  'Ursula K. Le Guin': 'Editora Aleph',
  'Michael Crichton': 'Editora Aleph',
  'Robert A. Heinlein': 'Editora Aleph',
  'Cixin Liu': 'Editora Suma',
  'Stephen King': 'Editora Suma',
  'George R. R. Martin': 'Editora Suma',
  'John Green': 'Editora Intrínseca',
  'Jojo Moyes': 'Editora Intrínseca',
  'Rick Riordan': 'Editora Intrínseca',
  'Andy Weir': 'Editora Intrínseca',
  'Gillian Flynn': 'Editora Intrínseca',
  'Jenny Han': 'Editora Intrínseca',
  'Stephenie Meyer': 'Editora Intrínseca',
  'George Orwell': 'Companhia das Letras',
  'Stieg Larsson': 'Companhia das Letras',
  'Jorge Amado': 'Companhia das Letras',
  'Ziraldo': 'Editora Melhoramentos',
  'Colleen Hoover': 'Galera Record',
  'Sarah J. Maas': 'Galera Record',
  'Paula Hawkins': 'Editora Record',
  'Graciliano Ramos': 'Editora Record',
  'Monteiro Lobato': 'Globo Livros',
  'Ray Bradbury': 'Globo Livros',
  'Aldous Huxley': 'Globo Livros',
  'João Guimarães Rosa': 'Editora Nova Fronteira',
  'Rainbow Rowell': 'Editora Novo Conceito',
  'Jamie McGuire': 'Editora Verus',
};

module.exports = { EDITORA_POR_AUTOR };
