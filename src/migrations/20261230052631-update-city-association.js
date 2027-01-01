"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addConstraint("Airports", {
      type: "foreign key",
      name: "fk_cities_stateId",
      fields: ["cityId"],
      references: { table: "cities", field: "id" },
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
    });
  },

  async down(queryInterface, Sequelize) {
   await queryInterface.removeConstraint("fk_cities_stateId",)
  },
};
