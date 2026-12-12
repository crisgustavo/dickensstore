'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('avaliacao', {
      idAvaliacao: {
        primaryKey: true,
        allowNull: false,
        type: Sequelize.INTEGER,
        autoIncrement: true,
      },
      alvo: {
        allowNull: false,
        type: Sequelize.ENUM,
        values: ['plataforma', 'titulo', 'autor', 'genero'],
      },
      comentario: {
        type: Sequelize.TEXT,
      },
      avaliacao: {
        type: Sequelize.INTEGER,
        validate: {
          min: 0,
          max: 10,
        },
      },
      produto: {
        type: Sequelize.INTEGER,
        references: { model: 'produto', key: 'idProduto' },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
      autor: {
        type: Sequelize.INTEGER,
        references: { model: 'autor', key: 'idAutor' },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
      genero: {
        type: Sequelize.INTEGER,
        references: { model: 'genero', key: 'idGenero' },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
      cliente: {
        type: Sequelize.INTEGER,
        references: { model: 'cliente', key: 'idCliente' },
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
    await queryInterface.dropTable('avaliacao');
  },
};
