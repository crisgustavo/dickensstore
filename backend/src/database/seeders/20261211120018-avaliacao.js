'use strict';
const { criarSeeder, criarAleatorio } = require('../seed-data/helpers');

const QTD = 90;

// Comentários genéricos (sem citar fatos sobre os livros), por alvo e tom da nota.
const COMENTARIOS = {
  titulo: {
    positivo: [
      'Leitura envolvente do começo ao fim, difícil largar.',
      'Edição bem cuidada e entrega dentro do prazo. Recomendo!',
      'Personagens marcantes e uma história muito bem conduzida.',
      'Um daqueles livros que dá vontade de reler. Valeu cada página.',
    ],
    neutro: [
      'Bom livro, mas o ritmo ficou irregular em alguns trechos.',
      'Cumpre o que promete, sem grandes surpresas.',
    ],
    negativo: [
      'Esperava mais; a história não me conquistou.',
      'Não foi uma leitura para mim, abandonei no meio.',
    ],
  },
  autor: {
    positivo: [
      'Estilo único, já estou em busca das outras obras.',
      'Um autor que sempre entrega boas histórias.',
      'Escrita primorosa, leitura que enriquece.',
    ],
    neutro: ['Gosto de algumas obras, de outras nem tanto.'],
    negativo: ['O estilo do autor não combina comigo.'],
  },
  genero: {
    positivo: [
      'Meu gênero favorito, ótima variedade de títulos no catálogo.',
      'Sempre acho algo novo para ler nessa seção.',
      'Seção bem organizada e com ótimas opções.',
    ],
    neutro: ['Boa seleção, mas sinto falta de mais lançamentos.'],
    negativo: ['Poucas opções que me interessaram nesta seção.'],
  },
  plataforma: {
    positivo: [
      'Site fácil de navegar e compra sem complicação.',
      'Atendimento rápido e livros bem embalados.',
      'Ótimas opções de pagamento e promoções frequentes.',
    ],
    neutro: ['Boa loja, mas o frete poderia ser mais barato.'],
    negativo: ['A entrega demorou mais do que o previsto.'],
  },
};

module.exports = criarSeeder({
  tabela: 'avaliacao',
  async linhas({ consultar }) {
    const clientes = (await consultar(`SELECT "idCliente" AS id FROM "cliente" WHERE "admin" = false ORDER BY 1`)).map((r) => r.id);
    const produtos = (await consultar(`SELECT "idProduto" AS id FROM "produto" ORDER BY 1`)).map((r) => r.id);
    const autores = (await consultar(`SELECT "idAutor" AS id FROM "autor" ORDER BY 1`)).map((r) => r.id);
    const generos = (await consultar(`SELECT "idGenero" AS id FROM "genero" ORDER BY 1`)).map((r) => r.id);

    const rnd = criarAleatorio(4242);
    return Array.from({ length: QTD }, () => {
      const alvo = rnd.ponderado([['titulo', 45], ['autor', 20], ['genero', 15], ['plataforma', 20]]);
      const nota = rnd.ponderado([[10, 22], [9, 24], [8, 20], [7, 14], [6, 8], [5, 5], [4, 3], [3, 2], [2, 1], [1, 1]]);
      const tom = nota >= 8 ? 'positivo' : nota >= 5 ? 'neutro' : 'negativo';
      return {
        alvo,
        comentario: rnd.chance(0.9) ? rnd.item(COMENTARIOS[alvo][tom]) : null,
        avaliacao: nota,
        produto: alvo === 'titulo' ? rnd.item(produtos) : null,
        autor: alvo === 'autor' ? rnd.item(autores) : null,
        genero: alvo === 'genero' ? rnd.item(generos) : null,
        cliente: rnd.item(clientes),
      };
    });
  },
});
