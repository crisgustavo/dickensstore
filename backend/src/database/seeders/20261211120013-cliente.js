'use strict';
const {
  criarSeeder, criarAleatorio, gerarCnpj, gerarIe, CNPJ_EMPRESA, SENHA_HASH,
} = require('../seed-data/helpers');
const { CLIENTES } = require('../seed-data/clientes');

// Clientes 100% fictícios. Todos usam a senha "Senha@123" (hash bcrypt, custo 10).
// Os dois primeiros são administradores (admin = true) e usam o CNPJ da empresa fictícia.
module.exports = criarSeeder({
  tabela: 'cliente',
  linhas: () => {
    const rnd = criarAleatorio(1313);
    return CLIENTES.map((c, i) => ({
      nome: c.nome,
      cnpj: c.admin ? CNPJ_EMPRESA : gerarCnpj(rnd),
      ie: c.admin || i % 4 === 0 ? null : (i % 3 === 0 ? 'ISENTO' : gerarIe(rnd)),
      email: c.admin ? `${c.slug}@folhadourada.example.com` : `contato@${c.slug}.example.com`,
      senha_hash: SENHA_HASH,
      admin: Boolean(c.admin),
    }));
  },
});
