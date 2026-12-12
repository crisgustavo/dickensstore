'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('endereco', {
      idEndereco: {
        primaryKey: true,
        allowNull: false,
        type: Sequelize.INTEGER,
        autoIncrement: true,
      },
      cliente: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'cliente', key: 'idCliente' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      endereco: Sequelize.STRING,
      numero: Sequelize.STRING,
      complemento: Sequelize.STRING,
      bairro: Sequelize.STRING,
      cidade: Sequelize.STRING,
      uf: Sequelize.STRING,
      cep: Sequelize.STRING,
      caixaPostal: Sequelize.STRING,
      principal: Sequelize.BOOLEAN,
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
    await queryInterface.dropTable('endereco');
  },
};
