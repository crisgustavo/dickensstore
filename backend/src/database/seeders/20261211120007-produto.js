'use strict';
const {
  criarSeeder, criarAleatorio, arredondar, precoVarejo,
} = require('../seed-data/helpers');
const { CATALOGO } = require('../seed-data/catalogo');
const { EDITORA_POR_AUTOR } = require('../seed-data/editoras');
const { COLETANEA_TITULOS } = require('../seed-data/coletaneas');

// título -> nome da coletânea (um título pertence a no máximo uma)
const COLETANEA_DO_TITULO = new Map(
  Object.entries(COLETANEA_TITULOS).flatMap(([nome, titulos]) => titulos.map((t) => [t, nome])),
);

// Faixas de preço-base (R$) e de medidas (peso em kg; dimensões em cm) por tipo de produto.
const FORMATOS = {
  'Livro Brochura': { preco: [29.9, 79.9], peso: [0.18, 0.7], comp: [20, 24], larg: [13, 16], alt: [1.5, 4.5] },
  'Livro Capa Dura': { preco: [59.9, 139.9], peso: [0.5, 1.4], comp: [21, 25], larg: [14, 18], alt: [2.5, 6] },
  'E-book': { preco: [14.9, 39.9] },
  'Audiolivro': { preco: [24.9, 64.9] },
};
// Fator de preço por condição do exemplar.
const FATOR_CONDICAO = { 'Novo': 1, 'Seminovo': 0.75, 'Usado - Bom estado': 0.6, 'Usado - Estado regular': 0.45 };

module.exports = criarSeeder({
  tabela: 'produto',
  async linhas({ mapa, obter }) {
    const generos = await mapa('genero', 'idGenero', 'nome');
    const autores = await mapa('autor', 'idAutor', 'nome');
    const tipos = await mapa('tipo_produto', 'idTipoProduto', 'nome');
    const condicoes = await mapa('categoria', 'idCategoria', 'situacao');
    const editoras = await mapa('editora', 'idEditora', 'nome');
    const coletaneas = await mapa('coletanea', 'idColetanea', 'nome');

    const rnd = criarAleatorio(2026);
    const entre = (faixa) => faixa[0] + rnd.proximo() * (faixa[1] - faixa[0]);
    const linhas = [];

    for (const genero of CATALOGO) {
      for (const [autor, titulos] of Object.entries(genero.obras)) {
        for (const titulo of titulos) {
          const formato = rnd.ponderado([
            ['Livro Brochura', 55], ['Livro Capa Dura', 15], ['E-book', 20], ['Audiolivro', 10],
          ]);
          const f = FORMATOS[formato];
          const digital = !f.peso;
          const condicao = digital
            ? 'Novo'
            : rnd.ponderado([['Novo', 70], ['Seminovo', 15], ['Usado - Bom estado', 10], ['Usado - Estado regular', 5]]);

          const venda = precoVarejo(entre(f.preco) * FATOR_CONDICAO[condicao]);
          const custo = arredondar(venda * (0.42 + rnd.proximo() * 0.18));

          const nomeEditora = EDITORA_POR_AUTOR[autor];
          const nomeColetanea = COLETANEA_DO_TITULO.get(titulo);
          linhas.push({
            editora: nomeEditora ? obter(editoras, nomeEditora, 'Editora') : null, // null = editora não informada
            coletanea: nomeColetanea ? obter(coletaneas, nomeColetanea, 'Coletânea') : null, // null = fora de coletânea
            descricao: titulo,
            peso: digital ? null : arredondar(entre(f.peso), 3),
            comprimento: digital ? null : Math.round(entre(f.comp)),
            largura: digital ? null : Math.round(entre(f.larg)),
            altura: digital ? null : arredondar(entre(f.alt), 1),
            custo,
            venda,
            // Placeholder de capa (não há imagens reais no seed).
            foto: `https://placehold.co/300x450/png?text=${encodeURIComponent(titulo)}`,
            tipoProduto: obter(tipos, formato, 'Tipo de produto'),
            autor: obter(autores, autor, 'Autor'),
            categoria: obter(condicoes, condicao, 'Categoria'),
            genero: obter(generos, genero.nome, 'Gênero'),
          });
        }
      }
    }
    return linhas;
  },
});
