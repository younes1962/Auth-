'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
	async up(queryInterface, Sequelize) {
		await queryInterface.createTable("Users", {
			id: {
				type: Sequelize.INTEGER,
				primaryKey: true,
				autoIncrement: true,
				allowNull: false,
			},
			email: {
				type: Sequelize.STRING,
				allowNull: false,
				unique: true,
			},
			password: {
				type: Sequelize.STRING,
				allowNull: false,
			},
			name: {
				type: Sequelize.STRING,
				allowNull: false,
			},
			lastLogin: {
				type: Sequelize.DATE,
				defaultValue: Sequelize.NOW,
			},
			isVerified: {
				type: Sequelize.BOOLEAN,
				defaultValue: false,
			},
			resetPasswordToken: {
				type: Sequelize.STRING,
				allowNull: true,
			},
			resetPasswordExpiresAt: {
				type: Sequelize.DATE,
				allowNull: true,
			},
			verificationToken: {
				type: Sequelize.STRING,
				allowNull: true,
			},
			verificationTokenExpiresAt: {
				type: Sequelize.DATE,
				allowNull: true,
			},
			createdAt: {
				type: Sequelize.DATE,
				allowNull: false,
			},
			updatedAt: {
				type: Sequelize.DATE,
				allowNull: false,
			},
		});
	},

	async down(queryInterface) {
		await queryInterface.dropTable("Users");
	},
};