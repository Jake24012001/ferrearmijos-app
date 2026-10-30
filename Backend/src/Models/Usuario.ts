import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../Config/database';

interface UsuarioAttributes {
  id: number;
  nombre: string;
  email: string;
  password_hash: string;
  rol_id: number;
  sucursal_id?: number;
  activo: boolean;
  created_at?: Date;
  updated_at?: Date;
}

// Campos que son opcionales al momento de crear un usuario en la BD
interface UsuarioCreationAttributes extends Optional<UsuarioAttributes, 'id' | 'activo' | 'sucursal_id' | 'created_at' | 'updated_at'> {}

export class Usuario extends Model<UsuarioAttributes, UsuarioCreationAttributes> implements UsuarioAttributes {
  declare id: number;
  declare nombre: string;
  declare email: string;
  declare password_hash: string;
  declare rol_id: number;
  declare sucursal_id?: number;
  declare activo: boolean;
  declare created_at: Date;
  declare updated_at: Date;
}

Usuario.init(
  {
    id: { 
      type: DataTypes.INTEGER, 
      autoIncrement: true, 
      primaryKey: true 
    },
    nombre: { 
      type: DataTypes.STRING, 
      allowNull: false 
    },
    email: { 
      type: DataTypes.STRING, 
      allowNull: false, 
      unique: true 
    },
    password_hash: { 
      type: DataTypes.STRING, 
      allowNull: false 
    },
    rol_id: { 
      type: DataTypes.INTEGER, 
      allowNull: false,
      defaultValue: 2 // Por ejemplo, id 2 para vendedor o el que corresponda
    },
    sucursal_id: { 
      type: DataTypes.INTEGER, 
      allowNull: true 
    },
    activo: { 
      type: DataTypes.BOOLEAN, 
      allowNull: false, 
      defaultValue: true 
    },
  },
  { 
    sequelize, 
    tableName: 'usuarios',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
  }
);