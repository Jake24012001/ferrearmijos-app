import { DataTypes, Model } from 'sequelize';
import sequelize from '../Config/database';

export class DetalleVenta extends Model {
  public id!: number;
  public pedido_id!: number;
  public producto_id!: number;
  public cantidad!: number;
  public precio_unitario!: number;
  public descuento!: number;
  public subtotal!: number;
}

DetalleVenta.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    pedido_id: { type: DataTypes.INTEGER, allowNull: false },
    producto_id: { type: DataTypes.INTEGER, allowNull: false },
    cantidad: { type: DataTypes.INTEGER, allowNull: false },
    precio_unitario: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    descuento: { type: DataTypes.DECIMAL(10, 2), allowNull: false, defaultValue: 0 },
    subtotal: { type: DataTypes.DECIMAL(12, 2), allowNull: false },
  },
  {
    sequelize,
    modelName: 'DetalleVenta',
    tableName: 'pedido_detalle',
    timestamps: false,
  }
);

export default DetalleVenta;
