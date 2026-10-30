import { DataTypes, Model } from 'sequelize';
import sequelize from '../Config/database';

export class Pedido extends Model {
  public id!: number;
  public cliente_id!: number;
  public usuario_id!: number;
  public sucursal_id!: number;
  public estado!: 'pendiente' | 'pagado' | 'anulado';
  public metodo_pago!: 'efectivo' | 'tarjeta' | 'transferencia' | 'credito';
  public subtotal!: number;
  public iva!: number;
  public total!: number;
  public observaciones?: string;
  public created_at!: Date;
}

Pedido.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    cliente_id: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 1 },
    usuario_id: { type: DataTypes.INTEGER, allowNull: false },
    sucursal_id: { type: DataTypes.INTEGER, allowNull: false },
    estado: { 
      type: DataTypes.STRING(20), 
      allowNull: false, 
      defaultValue: 'pagado',
      validate: { isIn: [['pendiente', 'pagado', 'anulado']] }
    },
    metodo_pago: { 
      type: DataTypes.STRING(20), 
      allowNull: false, 
      defaultValue: 'efectivo',
      validate: { isIn: [['efectivo', 'tarjeta', 'transferencia', 'credito']] }
    },
    subtotal: { type: DataTypes.DECIMAL(12, 2), allowNull: false, defaultValue: 0 },
    iva: { type: DataTypes.DECIMAL(12, 2), allowNull: false, defaultValue: 0 },
    total: { type: DataTypes.DECIMAL(12, 2), allowNull: false, defaultValue: 0 },
    observaciones: { type: DataTypes.STRING(300) },
  },
  {
    sequelize,
    modelName: 'Pedido',
    tableName: 'pedidos',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: false,
  }
);

export default Pedido;
