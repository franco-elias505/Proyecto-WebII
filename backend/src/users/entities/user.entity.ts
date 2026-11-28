import {
  Table,
  Column,
  Model,
  DataType,
  PrimaryKey,
  AutoIncrement,
  Default,
  DefaultScope,
} from 'sequelize-typescript';
import type {
  CreationOptional,
  InferAttributes,
  InferCreationAttributes,
} from 'sequelize';

@DefaultScope(() => ({ attributes: { exclude: ['password_hash'] } }))
@Table({ tableName: 'usuarios', timestamps: false, freezeTableName: true })
export class UserEntity extends Model<
  InferAttributes<UserEntity>,
  InferCreationAttributes<UserEntity>
> {
  @PrimaryKey
  @AutoIncrement
  @Column({ type: DataType.INTEGER, allowNull: false })
  declare id: CreationOptional<number>;
  @Column({ type: DataType.TEXT, allowNull: false })
  declare nombre: string;
  @Column({ type: DataType.TEXT, allowNull: false })
  declare email: string;
  @Column({ type: DataType.TEXT, allowNull: false })
  declare password_hash: string;
  @Column({ type: DataType.TEXT, allowNull: false })
  declare rol: 'estudiante' | 'instructor';
  @Default(DataType.NOW)
  @Column({ type: DataType.DATE, allowNull: false })
  declare creado_en: CreationOptional<Date>;
}
