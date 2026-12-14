'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('produto', {
      idProduto: {
        primaryKey: true,
        allowNull: false,
        type: Sequelize.INTEGER,
        autoIncrement: true,
      },
      descricao: {
        allowNull: false,
        type: Sequelize.STRING,
      },
      peso: Sequelize.FLOAT,
      comprimento: Sequelize.FLOAT,
      largura: Sequelize.FLOAT,
      altura: Sequelize.FLOAT,
      custo: Sequelize.FLOAT,
      venda: Sequelize.FLOAT,
      foto: Sequelize.STRING,
      tipoProduto: {
        type: Sequelize.INTEGER,
        references: { model: 'tipo_produto', key: 'idTipoProduto' },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
      editora: {
        type: Sequelize.INTEGER,
        references: { model: 'editora', key: 'idEditora' },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
      coletanea: {
        type: Sequelize.INTEGER,
        references: { model: 'coletanea', key: 'idColetanea' },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
      autor: {
        type: Sequelize.INTEGER,
        references: { model: 'autor', key: 'idAutor' },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
      categoria: {
        type: Sequelize.INTEGER,
        references: { model: 'categoria', key: 'idCategoria' },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
      genero: {
        type: Sequelize.INTEGER,
        references: { model: 'genero', key: 'idGenero' },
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
    await queryInterface.dropTable('produto');
  },
};
