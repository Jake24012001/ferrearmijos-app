import { DataTypes, Model } from 'sequelize';
import sequelize from '../Config/database';

export class MovimientoInventario extends Model {
  public id!: number;
  public producto_id!: number;
  public sucursal_id!: number;
  public usuario_id?: number;
  public pedido_id?: number;
  public tipo!: 'entrada' | 'salida' | 'venta' | 'anulacion' | 'ajuste' | 'traslado';
  public cantidad!: number;
  public stock_anterior!: number;
  public stock_nuevo!: number;
  public motivo?: string;
  public created_at!: Date;
}

MovimientoInventario.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    producto_id: { type: DataTypes.INTEGER, allowNull: false },
    sucursal_id: { type: DataTypes.INTEGER, allowNull: false },
    usuario_id: { type: DataTypes.INTEGER },
    pedido_id: { type: DataTypes.INTEGER },
    tipo: { type: DataTypes.STRING(20), allowNull: false },
    cantidad: { type: DataTypes.INTEGER, allowNull: false },
    stock_anterior: { type: DataTypes.INTEGER, allowNull: false },
    stock_nuevo: { type: DataTypes.INTEGER, allowNull: false },
    motivo: { type: DataTypes.STRING(200) },
  },
  {
    sequelize,
    modelName: 'MovimientoInventario',
    tableName: 'movimientos_inventario',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: false,
  }
);

export default MovimientoInventario;
