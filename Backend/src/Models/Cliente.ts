import { DataTypes, Model } from 'sequelize';
import sequelize from '../Config/database';

export class Cliente extends Model {
  public id!: number;
  public nombre!: string;
  public cedula_ruc?: string;
  public telefono?: string;
  public email?: string;
  public direccion?: string;
  public activo!: boolean;
  public created_at!: Date;
}

Cliente.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    nombre: { type: DataTypes.STRING(150), allowNull: false },
    cedula_ruc: { type: DataTypes.STRING(13), unique: true },
    telefono: { type: DataTypes.STRING(20) },
    email: { type: DataTypes.STRING(150) },
    direccion: { type: DataTypes.STRING(200) },
    activo: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
  },
  {
    sequelize,
    modelName: 'Cliente',
    tableName: 'clientes',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: false,
  }
);