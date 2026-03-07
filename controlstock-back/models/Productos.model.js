import { DataTypes } from "sequelize";
import { sequelize } from "../db.js";

export const Productos = sequelize.define('Productos', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true
    },
    name: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    cantidad_stock: {
        type: DataTypes.NUMBER,
        allowNull: true
    },
    sku: {
        type: DataTypes.STRING,
        allowNull: false
    },
    precio: {
        type: DataTypes.DECIMAL,
        allowNull: false
    }
})