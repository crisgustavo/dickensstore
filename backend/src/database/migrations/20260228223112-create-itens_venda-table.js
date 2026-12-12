'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('itens_venda', {
      id: {
        primaryKey: true,
        allowNull: false,
        type: Sequelize.INTEGER,
        autoIncrement: true,
      },
      quantidade: {
        allowNull: false,
        type: Sequelize.FLOAT,
      },
      valorUnitario: {
        allowNull: false,
        type: Sequelize.DECIMAL,
      },
      valorDesconto: {
        allowNull: false,
        type: Sequelize.DECIMAL,
      },
      valorAcrescimo: {
        allowNull: false,
        type: Sequelize.DECIMAL,
      },
      valorTotal: {
        allowNull: false,
        type: Sequelize.DECIMAL,
      },
      venda: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'venda', key: 'idVenda' },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
      produto: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'produto', key: 'idProduto' },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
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
      promocao: Sequelize.INTEGER,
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
    await queryInterface.dropTable('itens_venda');
  },
};
