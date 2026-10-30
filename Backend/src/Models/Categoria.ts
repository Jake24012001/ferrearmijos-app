import { DataTypes, Model } from 'sequelize';
import sequelize from '../Config/database';

export class Categoria extends Model {
  public id!: number;
  public nombre!: string;
  public descripcion?: string;
  public activa!: boolean;
}

Categoria.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    nombre: { type: DataTypes.STRING(100), allowNull: false, unique: true },
    descripcion: { type: DataTypes.STRING(200) },
    activa: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
  },
  {
    sequelize,
    modelName: 'Categoria',
    tableName: 'categorias',
    timestamps: false, // La tabla no maneja timestamps en el esquema SQL original
  }
);