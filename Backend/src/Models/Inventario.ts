import { DataTypes, Model } from 'sequelize';
import sequelize from '../Config/database';

export class Inventario extends Model {
  declare id: number;
  declare producto_id: number;
  declare sucursal_id: number;
  declare stock: number;
  declare stock_minimo: number;
  declare updated_at: Date;
}

Inventario.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    producto_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    sucursal_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    stock: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    stock_minimo: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 5,
    },
    updated_at: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    sequelize,
    tableName: 'inventario',
    timestamps: true,
    createdAt: false,
    updatedAt: 'updated_at',
  }
);

export default Inventario;
