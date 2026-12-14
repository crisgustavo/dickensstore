'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('venda', {
      idVenda: {
        primaryKey: true,
        allowNull: false,
        type: Sequelize.INTEGER,
        autoIncrement: true,
      },
      status: {
        allowNull: false,
        type: Sequelize.ENUM,
        values: [
          'pago',
          'producao',
          'enviado',
          'entregue',
          'cancelado',
          'devolvido',
        ],
      },
      valorProdutos: {
        allowNull: false,
        type: Sequelize.DECIMAL,
      },
      valorFrete: Sequelize.DECIMAL,
      valorAcrescimo: Sequelize.DECIMAL,
      valorTotal: Sequelize.DECIMAL,
      tipoEnvio: Sequelize.STRING,
      rastreio: Sequelize.STRING,
      dataPrazoInicial: Sequelize.DATE,
      dataPrazoFinal: Sequelize.DATE,
      dataEntregue: Sequelize.STRING,
      cliente: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'cliente', key: 'idCliente' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      endereco: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'endereco', key: 'idEndereco' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      cupom: {
        type: Sequelize.INTEGER,
        references: { model: 'cupom', key: 'idCupom' },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
      promocao: {
        type: Sequelize.INTEGER,
        references: { model: 'promocao', key: 'idPromocao' },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('venda');
  },
};
