import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../Config/database';

interface ProductoAttrs {
  id: number;
  codigo: string;
  nombre: string;
  descripcion: string | null;
  categoria_id: number;
  proveedor_id: number | null;
  unidad_medida: string;
  precio_compra: number;
  precio_venta: number;
  activo: boolean;
  created_at?: Date;
  updated_at?: Date;
}

type ProductoCreacion = Optional<
  ProductoAttrs,
  | 'id'
  | 'descripcion'
  | 'proveedor_id'
  | 'unidad_medida'
  | 'activo'
  | 'created_at'
  | 'updated_at'
>;

export class Producto extends Model<
  ProductoAttrs,
  ProductoCreacion
> {
  declare id: number;
  declare codigo: string;
  declare nombre: string;
  declare descripcion: string | null;
  declare categoria_id: number;
  declare proveedor_id: number | null;
  declare unidad_medida: string;
  declare precio_compra: number;
  declare precio_venta: number;
  declare activo: boolean;

  declare readonly created_at: Date;
  declare readonly updated_at: Date;
}

Producto.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    codigo: {
      type: DataTypes.STRING(30),
      allowNull: false,
      unique: true,
    },

    nombre: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },

    descripcion: {
      type: DataTypes.STRING(300),
      allowNull: true,
    },

    categoria_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    proveedor_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },

    unidad_medida: {
      type: DataTypes.STRING(20),
      allowNull: false,
      defaultValue: 'unidad',
    },

    precio_compra: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0,
    },

    precio_venta: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },

    activo: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
  },
  {
    sequelize,
    tableName: 'productos',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
  }
);

export default Producto;