const { DataTypes } = require('sequelize')
const sequelize = require('../config/database');

const User = sequelize.define('User',
	{
		id: {
			type: DataTypes.INTEGER,
			primaryKey: true,
			autoIncrement: true,
		},
		email: {
			type: DataTypes.STRING,
			allowNull: false,
			unique: true,
			validate: {
				isEmail: true,
			},
		},
		password: {
			type: DataTypes.STRING,
			allowNull: false,
		},
		name: {
			type: DataTypes.STRING,
			allowNull: false,
		},
		lastLogin: {
			type: DataTypes.DATE,
			defaultValue: DataTypes.NOW,
		},
		isVerified: {
			type: DataTypes.BOOLEAN,
			defaultValue: false,
		},
		resetPasswordToken: {
			type: DataTypes.STRING,
			allowNull: true,
		},
		resetPasswordExpiresAt: {
			type: DataTypes.DATE,
			allowNull: true,
		},
		verificationToken: {
			type: DataTypes.STRING,
			allowNull: true,
		},
		verificationTokenExpiresAt: {
			type: DataTypes.DATE,
			allowNull: true,
		},
	}
, {
    tableName: "Users",
    timestamps: true,
    
})

module.exports = User
