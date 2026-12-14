'use strict';
const { criarSeeder, criarAleatorio } = require('../seed-data/helpers');

// Uma linha de estoque por produto (estoque.produto -> produto.idProduto).
module.exports = criarSeeder({
  tabela: 'estoque',
  async linhas({ consultar }) {
    const produtos = await consultar(`
      SELECT p."idProduto" AS id, p."peso" AS peso, c."situacao" AS condicao
      FROM "produto" p JOIN "categoria" c ON c."idCategoria" = p."categoria"
      ORDER BY p."idProduto"`);

    const rnd = criarAleatorio(808);
    return produtos.map((p) => {
      let qtdAntiga;
      let qtdAtual;
      if (p.peso === null) {
        qtdAntiga = 9999; qtdAtual = 9999; // digital: sem limite prático
      } else if (p.condicao.startsWith('Usado') || p.condicao === 'Seminovo') {
        qtdAtual = rnd.inteiro(1, 3); // exemplar único ou quase
        qtdAntiga = qtdAtual + rnd.inteiro(0, 2);
      } else {
        qtdAntiga = rnd.inteiro(10, 80);
        qtdAtual = rnd.inteiro(0, 60);
      }
      return { produto: p.id, qtdAntiga, qtdAtual };
    });
  },
});
