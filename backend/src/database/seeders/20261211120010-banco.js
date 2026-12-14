'use strict';
const { criarSeeder, CNPJ_EMPRESA } = require('../seed-data/helpers');

const BENEFICIARIO = 'Folha Dourada Comércio de Livros Ltda';

// Os bancos/instituições (código COMPE e nome) são reais; agência, conta, chaves Pix e tokens são FICTÍCIOS.
// O campo "token" (JSONB) guarda credenciais de sandbox inventadas — nunca coloque credenciais reais aqui.
const token = (provedor, extra = {}) =>
  JSON.stringify({ ambiente: 'sandbox', apiKey: `FICTICIO-${provedor}-0001`, webhookSecret: `FICTICIO-${provedor}-whsec`, ...extra });

module.exports = criarSeeder({
  tabela: 'banco',
  linhas: () => [
    {
      codigoBanco: '001', nomeBanco: 'Banco do Brasil S.A.', agencia: '1234', agenciaDiv: '5',
      conta: '987654', contaDv: '3', tipoConta: 'corrente',
      chavePix: CNPJ_EMPRESA, tipoChave: 'cnpj',
      beneficiarioNome: BENEFICIARIO, beneficiarioCNPJ: CNPJ_EMPRESA, provedor: 'manual', token: null, principal: true,
    },
    {
      codigoBanco: '341', nomeBanco: 'Itaú Unibanco S.A.', agencia: '4321', agenciaDiv: null,
      conta: '12345', contaDv: '6', tipoConta: 'corrente',
      chavePix: 'financeiro@folhadourada.example.com', tipoChave: 'email',
      beneficiarioNome: BENEFICIARIO, beneficiarioCNPJ: CNPJ_EMPRESA, provedor: 'gerencianet', token: token('gerencianet'), principal: false,
    },
    {
      codigoBanco: '237', nomeBanco: 'Banco Bradesco S.A.', agencia: '0987', agenciaDiv: '1',
      conta: '5566778', contaDv: '9', tipoConta: 'corrente',
      chavePix: '+5531900000001', tipoChave: 'telefone',
      beneficiarioNome: BENEFICIARIO, beneficiarioCNPJ: CNPJ_EMPRESA, provedor: 'pagarme', token: token('pagarme'), principal: false,
    },
    {
      codigoBanco: '323', nomeBanco: 'Mercado Pago', agencia: '0001', agenciaDiv: null,
      conta: '40404040', contaDv: '2', tipoConta: 'pagamento',
      chavePix: null, tipoChave: null,
      beneficiarioNome: BENEFICIARIO, beneficiarioCNPJ: CNPJ_EMPRESA, provedor: 'mercadopago', token: token('mercadopago', { publicKey: 'FICTICIO-mercadopago-pub' }), principal: false,
    },
    {
      codigoBanco: '461', nomeBanco: 'Asaas Gestão Financeira', agencia: '0001', agenciaDiv: null,
      conta: '70707070', contaDv: '1', tipoConta: 'pagamento',
      chavePix: '3f1c9a52-7e0b-4d0a-9b8e-0a1b2c3d4e5f', tipoChave: 'aleatoria',
      beneficiarioNome: BENEFICIARIO, beneficiarioCNPJ: CNPJ_EMPRESA, provedor: 'asaas', token: token('asaas'), principal: false,
    },
    {
      codigoBanco: '033', nomeBanco: 'Banco Santander (Brasil) S.A.', agencia: '2468', agenciaDiv: '0',
      conta: '1357913', contaDv: '5', tipoConta: 'corrente',
      chavePix: CNPJ_EMPRESA, tipoChave: 'cnpj',
      beneficiarioNome: BENEFICIARIO, beneficiarioCNPJ: CNPJ_EMPRESA, provedor: 'strip', token: token('stripe'), principal: false,
    },
    {
      codigoBanco: '104', nomeBanco: 'Caixa Econômica Federal', agencia: '3030', agenciaDiv: null,
      conta: '00112233', contaDv: '4', tipoConta: 'poupanca',
      chavePix: null, tipoChave: null,
      beneficiarioNome: BENEFICIARIO, beneficiarioCNPJ: CNPJ_EMPRESA, provedor: 'manual', token: null, principal: false,
    },
  ],
});
