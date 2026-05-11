const { DataTypes } = require('sequelize')

const db = require('../db/conn')

const Entrega = db.define('entrega', {
    codEntrega: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    carga: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    descricao: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    peso: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
    distancia: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
    prioridade: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    custo: {
        type: DataTypes.FLOAT,
        allowNull: false
    }
}, {
    timestamps: false
})

module.exports = Entrega