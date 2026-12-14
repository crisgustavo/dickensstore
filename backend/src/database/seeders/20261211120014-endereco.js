'use strict';
const { criarSeeder } = require('../seed-data/helpers');
const { CLIENTES } = require('../seed-data/clientes');

// Um endereço principal por cliente (mesma ordem do seeder de clientes).
module.exports = criarSeeder({
  tabela: 'endereco',
  async linhas({ consultar }) {
    const ids = (await consultar(`SELECT "idCliente" AS id FROM "cliente" ORDER BY "idCliente"`)).map((c) => c.id);
    return CLIENTES.map(({ end: [endereco, numero, complemento, bairro, cidade, uf, cep] }, i) => ({
      cliente: ids[i],
      endereco, numero, complemento, bairro, cidade, uf, cep,
      caixaPostal: null,
      principal: true,
    }));
  },
});
