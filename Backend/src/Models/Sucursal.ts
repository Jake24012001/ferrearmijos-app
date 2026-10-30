import { DataTypes, Model } from 'sequelize';
import sequelize from '../Config/database';

export class Sucursal extends Model {
  public id!: number;
  public nombre!: string;
  public direccion?: string;
  public ciudad?: string;
  public telefono?: string;
  public activa!: boolean;
  public created_at!: Date;
}

Sucursal.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    nombre: { type: DataTypes.STRING(100), allowNull: false, unique: true },
    direccion: { type: DataTypes.STRING(200) },
    ciudad: { type: DataTypes.STRING(100) },
    telefono: { type: DataTypes.STRING(20) },
    activa: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
  },
  {
    sequelize,
    modelName: 'Sucursal',
    tableName: 'sucursales',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: false, // La tabla original no define updated_at para sucursales
  }
);