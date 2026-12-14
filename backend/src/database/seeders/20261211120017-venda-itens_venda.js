'use strict';
const {
  criarAleatorio, arredondar, comTimestamps, possuiRegistros, limparTabela, criarContexto,
} = require('../seed-data/helpers');

const QTD_VENDAS = 45;
// Período fixo e determinístico das vendas (jun/2026 a início de dez/2026).
const INICIO = new Date('2026-06-01T09:00:00-03:00').getTime();
const FIM = new Date('2026-12-08T21:00:00-03:00').getTime();
const DIA = 86_400_000;

const ESCOPOS = ['autor', 'editora', 'coletanea', 'genero', 'categoria', 'tipoProduto'];

/** true se a regra (promoção/cupom) tem escopo e todos os campos preenchidos casam com o produto. */
function casa(regra, p) {
  const temEscopo = regra.produto != null || ESCOPOS.some((k) => regra[k] != null);
  if (!temEscopo) return false;
  if (regra.produto != null && regra.produto !== p.id) return false;
  return ESCOPOS.every((k) => regra[k] == null || regra[k] === p[k]);
}

function gerarVendas(rnd, { produtos, clientes, enderecoDoCliente, promocoes, cupons }) {
  const bemVindo = cupons.find((c) => c.descricao.startsWith('BEMVINDO10'));
  const freteGratis = cupons.find((c) => c.descricao.startsWith('FRETEGRATIS'));

  const vendas = [];
  for (let n = 0; n < QTD_VENDAS; n++) {
    const data = INICIO + Math.floor(rnd.proximo() * (FIM - INICIO));
    const cliente = rnd.item(clientes);

    // --- itens (produtos distintos) ---
    const qtdItens = rnd.ponderado([[1, 40], [2, 30], [3, 20], [4, 10]]);
    const escolhidos = new Set();
    while (escolhidos.size < qtdItens) escolhidos.add(rnd.item(produtos));

    const itens = [...escolhidos].map((p) => {
      const digital = p.peso === null;
      const quantidade = digital ? 1 : rnd.ponderado([[1, 70], [2, 22], [3, 8]]);
      const bruto = arredondar(p.venda * quantidade);
      const promo = promocoes.find(
        (pr) => pr.ativo && pr.dataInicio.getTime() <= data && data <= pr.dataFinal.getTime() && casa(pr, p),
      );
      let descPromo = 0;
      if (promo) {
        descPromo = promo.descontoPercentual
          ? arredondar((bruto * promo.descontoPercentual) / 100)
          : Math.min(arredondar(promo.descontoFixo * quantidade), bruto);
      }
      return { produto: p, quantidade, valorUnitario: p.venda, bruto, descPromo, descCupom: 0, promo, cupom: null };
    });

    // --- cupom (no máximo um por venda) ---
    let cupomVenda = null;
    const subtotal = itens.reduce((s, i) => s + i.bruto - i.descPromo, 0);
    if (bemVindo && rnd.chance(0.18)) {
      cupomVenda = bemVindo;
      for (const i of itens) i.descCupom = arredondar(((i.bruto - i.descPromo) * bemVindo.descontoPercentual) / 100);
      const totalCupom = itens.reduce((s, i) => s + i.descCupom, 0);
      if (bemVindo.descontoMaximo && totalCupom > bemVindo.descontoMaximo) {
        const fator = bemVindo.descontoMaximo / totalCupom; // limita ao desconto máximo do cupom
        for (const i of itens) i.descCupom = arredondar(i.descCupom * fator);
      }
      for (const i of itens) i.cupom = bemVindo;
    } else if (freteGratis && subtotal >= 150 && rnd.chance(0.35)) {
      cupomVenda = freteGratis;
    }

    const itensFinais = itens.map((i) => {
      const valorDesconto = arredondar(i.descPromo + i.descCupom);
      return {
        produto: i.produto.id,
        quantidade: i.quantidade,
        valorUnitario: i.valorUnitario,
        valorDesconto,
        valorAcrescimo: 0,
        valorTotal: arredondar(i.bruto - valorDesconto),
        cupomId: i.cupom ? i.cupom.id : null,
        promocaoId: i.promo ? i.promo.id : null,
      };
    });

    const valorProdutos = arredondar(itensFinais.reduce((s, i) => s + i.valorTotal, 0));
    const somenteDigital = itens.every((i) => i.produto.peso === null);

    // --- frete e prazos ---
    let tipoEnvio = 'Digital';
    let valorFrete = 0;
    let prazoDias = 0;
    if (!somenteDigital) {
      tipoEnvio = rnd.ponderado([['PAC', 50], ['SEDEX', 30], ['Transportadora', 20]]);
      const pesoTotal = itens.reduce((s, i) => s + (i.produto.peso || 0) * i.quantidade, 0);
      const base = { PAC: [16, 14], SEDEX: [28, 22], Transportadora: [24, 18] }[tipoEnvio];
      valorFrete = arredondar(base[0] + base[1] * Math.min(pesoTotal, 3) / 3 + rnd.proximo() * 4);
      prazoDias = { PAC: rnd.inteiro(7, 12), SEDEX: rnd.inteiro(2, 5), Transportadora: rnd.inteiro(5, 9) }[tipoEnvio];
      if (cupomVenda === freteGratis) valorFrete = 0;
    }

    // --- status ---
    const status = somenteDigital
      ? rnd.ponderado([['entregue', 75], ['pago', 15], ['cancelado', 10]])
      : rnd.ponderado([['entregue', 52], ['enviado', 12], ['producao', 8], ['pago', 10], ['cancelado', 11], ['devolvido', 7]]);

    const enviou = ['enviado', 'entregue', 'devolvido'].includes(status) && !somenteDigital;
    const entregue = status === 'entregue' || status === 'devolvido';
    const prazoFinal = data + prazoDias * DIA;
    const dataEntrega = entregue ? data + Math.max(1, prazoDias - rnd.inteiro(0, 2)) * DIA : null;

    vendas.push({
      data, cliente, cupomVenda, itens: itensFinais,
      promocaoVenda: itens.find((i) => i.promo)?.promo || null,
      venda: {
        status,
        valorProdutos,
        valorFrete,
        valorAcrescimo: 0,
        valorTotal: arredondar(valorProdutos + valorFrete),
        tipoEnvio,
        rastreio: enviou ? `ZZ${String(rnd.inteiro(0, 999999999)).padStart(9, '0')}BR` : null,
        dataPrazoInicial: new Date(data + (somenteDigital ? 0 : DIA)),
        dataPrazoFinal: new Date(prazoFinal),
        dataEntregue: dataEntrega ? new Date(dataEntrega).toISOString().slice(0, 10) : null, // coluna STRING
        createdAt: new Date(data),
        updatedAt: new Date(dataEntrega ?? data + DIA),
      },
    });
  }
  return vendas.sort((a, b) => a.data - b.data); // ids crescentes = ordem cronológica
}

module.exports = {
  async up(queryInterface) {
    if (await possuiRegistros(queryInterface, 'venda')) {
      console.log('  -> "venda" já possui registros; seeder ignorado.');
      return;
    }
    await queryInterface.sequelize.transaction(async (transaction) => {
      const { consultar } = criarContexto(queryInterface, transaction);

      const produtos = await consultar(
        `SELECT "idProduto" AS id, "venda", "peso", "autor", "editora", "coletanea", "genero", "categoria", "tipoProduto"
         FROM "produto" ORDER BY "idProduto"`,
      );
      const clientesDb = await consultar(
        `SELECT "idCliente" AS id, "admin" FROM "cliente" ORDER BY "idCliente"`,
      );
      const enderecosDb = await consultar(
        `SELECT "idEndereco" AS id, "cliente" FROM "endereco" WHERE "principal" = true ORDER BY "idEndereco"`,
      );
      const promocoes = (await consultar(`SELECT * FROM "promocao" ORDER BY "idPromocao"`))
        .map((p) => ({ ...p, id: p.idPromocao }));
      const cupons = (await consultar(`SELECT * FROM "cupom" ORDER BY "idCupom"`))
        .map((c) => ({ ...c, id: c.idCupom }));

      // endereço principal de cada cliente (endereco.cliente é NOT NULL)
      const enderecoDoCliente = new Map(enderecosDb.map((e) => [e.cliente, e.id]));
      const clientes = clientesDb.filter((c) => !c.admin).map((c) => c.id);

      const vendas = gerarVendas(criarAleatorio(20261211), {
        produtos, clientes, enderecoDoCliente, promocoes, cupons,
      });

      await queryInterface.bulkInsert(
        'venda',
        comTimestamps(
          vendas.map((v) => ({
            ...v.venda,
            cliente: v.cliente,
            endereco: enderecoDoCliente.get(v.cliente),
            cupom: v.cupomVenda ? v.cupomVenda.id : null,
            promocao: v.promocaoVenda ? v.promocaoVenda.id : null,
          })),
        ),
        { transaction },
      );

      const ids = (await consultar(`SELECT "idVenda" AS id FROM "venda" ORDER BY "idVenda"`)).map((r) => r.id);
      const itens = vendas.flatMap((v, idx) =>
        v.itens.map((i) => ({
          quantidade: i.quantidade,
          valorUnitario: i.valorUnitario,
          valorDesconto: i.valorDesconto,
          valorAcrescimo: i.valorAcrescimo,
          valorTotal: i.valorTotal,
          venda: ids[idx],
          produto: i.produto,
          cupom: i.cupomId,
          promocao: i.promocaoId,
          createdAt: v.venda.createdAt,
          updatedAt: v.venda.createdAt,
        })),
      );
      await queryInterface.bulkInsert('itens_venda', comTimestamps(itens), { transaction });
    });
  },

  async down(queryInterface) {
    await limparTabela(queryInterface, 'itens_venda');
    await limparTabela(queryInterface, 'venda');
  },
};
