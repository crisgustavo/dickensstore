'use strict';

/**
 * Utilitários compartilhados pelos seeders.
 *
 * Esta pasta (seed-data/) fica FORA de /seeders de propósito: o sequelize-cli
 * tenta executar como seeder qualquer .js que estiver dentro de /seeders.
 */

// ---------------------------------------------------------------------------
// Aleatoriedade determinística (mulberry32): toda execução gera os mesmos dados.
// ---------------------------------------------------------------------------
function criarAleatorio(semente) {
  let estado = semente >>> 0;
  const proximo = () => {
    estado = (estado + 0x6d2b79f5) >>> 0;
    let t = estado;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return {
    proximo,
    inteiro: (min, max) => Math.floor(proximo() * (max - min + 1)) + min,
    item: (lista) => lista[Math.floor(proximo() * lista.length)],
    chance: (p) => proximo() < p,
    /** ponderado([['a', 70], ['b', 30]]) -> 'a' em ~70% das vezes */
    ponderado(pares) {
      const total = pares.reduce((soma, [, peso]) => soma + peso, 0);
      let sorteio = proximo() * total;
      for (const [valor, peso] of pares) {
        sorteio -= peso;
        if (sorteio < 0) return valor;
      }
      return pares[pares.length - 1][0];
    },
  };
}

// ---------------------------------------------------------------------------
// Números e documentos fictícios
// ---------------------------------------------------------------------------
const arredondar = (n, casas = 2) => {
  const f = 10 ** casas;
  return Math.round((n + Number.EPSILON) * f) / f;
};

/** Preço "de varejo": termina em ,90 (ex.: 39,90). */
const precoVarejo = (n) => arredondar(Math.max(9.9, Math.round(n) - 0.1));

/** CNPJ com dígitos verificadores válidos, filial 0001, formato 00.000.000/0001-00. */
function gerarCnpj(aleatorio) {
  const base = Array.from({ length: 8 }, () => aleatorio.inteiro(0, 9));
  // Evita raízes iniciadas em 00 (muito associadas a grandes instituições reais).
  if (base[0] === 0) base[0] = aleatorio.inteiro(1, 9);
  const digitos = [...base, 0, 0, 0, 1];
  const dv = (lista, pesos) => {
    const soma = lista.reduce((acc, d, i) => acc + d * pesos[i], 0);
    const resto = soma % 11;
    return resto < 2 ? 0 : 11 - resto;
  };
  digitos.push(dv(digitos, [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]));
  digitos.push(dv(digitos, [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]));
  const s = digitos.join('');
  return `${s.slice(0, 2)}.${s.slice(2, 5)}.${s.slice(5, 8)}/${s.slice(8, 12)}-${s.slice(12)}`;
}

/** Inscrição estadual fictícia (só dígitos). */
const gerarIe = (aleatorio) =>
  Array.from({ length: 12 }, () => aleatorio.inteiro(0, 9)).join('');

// CNPJ da loja fictícia: reaproveitado em empresa, banco e clientes admin.
const CNPJ_EMPRESA = gerarCnpj(criarAleatorio(7001));

// Hash bcrypt (custo 10) da senha "Senha@123" — usada por todos os clientes fictícios.
const SENHA_PADRAO = 'Senha@123';
const SENHA_HASH =
  '$2b$10$t5SQAbutkdGLGNb8d/7/5OWK1Mn2zNMgKoKOmcTuXJtM8MHXs7Uj6';

// ---------------------------------------------------------------------------
// Acesso ao banco
// ---------------------------------------------------------------------------
const comTimestamps = (linhas, agora = new Date()) =>
  linhas.map((linha) => ({ createdAt: agora, updatedAt: agora, ...linha }));

async function possuiRegistros(queryInterface, tabela, transaction) {
  const [linha] = await queryInterface.sequelize.query(
    `SELECT COUNT(*) AS total FROM "${tabela}"`,
    { type: 'SELECT', transaction },
  );
  return Number(linha.total) > 0;
}

/** Esvazia a tabela (e as que dependem dela por FK) e reinicia o autoincremento (PostgreSQL). */
async function limparTabela(queryInterface, tabela) {
  await queryInterface.sequelize.query(
    `TRUNCATE TABLE "${tabela}" RESTART IDENTITY CASCADE`,
  );
}

function criarContexto(queryInterface, transaction) {
  const consultar = (sql) =>
    queryInterface.sequelize.query(sql, { type: 'SELECT', transaction });

  return {
    queryInterface,
    transaction,
    consultar,
    /** Map chave -> id, ex.: mapa('autor', 'idAutor', 'nome') */
    async mapa(tabela, colunaId, colunaChave) {
      const linhas = await consultar(
        `SELECT "${colunaId}" AS id, "${colunaChave}" AS chave FROM "${tabela}" ORDER BY "${colunaId}"`,
      );
      return new Map(linhas.map((l) => [l.chave, l.id]));
    },
    /** Retorna o id; falha cedo e com mensagem clara se a chave não existir. */
    obter(mapa, chave, descricao) {
      if (!mapa.has(chave)) {
        throw new Error(`Seeder: ${descricao} "${chave}" não encontrado(a).`);
      }
      return mapa.get(chave);
    },
  };
}

const FONTES_ESCOPO = {
  produto: ['produto', 'idProduto', 'descricao'],
  autor: ['autor', 'idAutor', 'nome'],
  editora: ['editora', 'idEditora', 'nome'],
  genero: ['genero', 'idGenero', 'nome'],
  categoria: ['categoria', 'idCategoria', 'situacao'],
  coletanea: ['coletanea', 'idColetanea', 'nome'],
  tipoProduto: ['tipo_produto', 'idTipoProduto', 'nome'],
};

/**
 * Promoções e cupons se aplicam a UM escopo (produto, autor, editora, gênero, categoria,
 * coletânea ou tipo de produto), descrito por nome. Devolve uma função que converte o
 * escopo em colunas de FK (as não usadas ficam null).
 * Ex.: const escopo = await carregarEscopo(ctx, ['autor', 'genero']); escopo({ autor: 'Machado de Assis' })
 */
async function carregarEscopo(contexto, chaves) {
  const mapas = {};
  for (const chave of chaves) mapas[chave] = await contexto.mapa(...FONTES_ESCOPO[chave]);
  return (escopo = {}) =>
    Object.fromEntries(
      chaves.map((chave) => [
        chave,
        escopo[chave] ? contexto.obter(mapas[chave], escopo[chave], chave) : null,
      ]),
    );
}

/**
 * Cria um seeder padrão (uma tabela):
 *  - ignora a execução se a tabela já tiver dados (evita duplicar ao rodar db:seed:all de novo);
 *  - insere tudo em uma transação;
 *  - down() esvazia a tabela e reinicia o autoincremento.
 */
function criarSeeder({ tabela, linhas }) {
  return {
    async up(queryInterface) {
      if (await possuiRegistros(queryInterface, tabela)) {
        console.log(`  -> "${tabela}" já possui registros; seeder ignorado.`);
        return;
      }
      await queryInterface.sequelize.transaction(async (transaction) => {
        const contexto = criarContexto(queryInterface, transaction);
        const dados = await linhas(contexto);
        await queryInterface.bulkInsert(tabela, comTimestamps(dados), {
          transaction,
        });
      });
    },
    async down(queryInterface) {
      await limparTabela(queryInterface, tabela);
    },
  };
}

module.exports = {
  criarAleatorio,
  arredondar,
  precoVarejo,
  gerarCnpj,
  gerarIe,
  CNPJ_EMPRESA,
  SENHA_PADRAO,
  SENHA_HASH,
  comTimestamps,
  possuiRegistros,
  limparTabela,
  criarContexto,
  carregarEscopo,
  criarSeeder,
};
