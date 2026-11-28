import {
  Table,
  Column,
  Model,
  DataType,
  PrimaryKey,
  AutoIncrement,
  Default,
} from 'sequelize-typescript';
import type {
  CreationOptional,
  InferAttributes,
  InferCreationAttributes,
} from 'sequelize';

@Table({ tableName: 'progreso', timestamps: false, freezeTableName: true })
export class ProgressEntity extends Model<
  InferAttributes<ProgressEntity>,
  InferCreationAttributes<ProgressEntity>
> {
  @PrimaryKey
  @AutoIncrement
  @Column({ type: DataType.INTEGER, allowNull: false })
  declare id: CreationOptional<number>;
  @Column({ type: DataType.INTEGER, allowNull: false })
  declare curso_id: number;
  @Column({ type: DataType.INTEGER, allowNull: false })
  declare inscripcion_id: number;
  @Column({ type: DataType.INTEGER, allowNull: false })
  declare leccion_id: number;
  @Default(false)
  @Column({ type: DataType.BOOLEAN, allowNull: false })
  declare completada: CreationOptional<boolean>;
  @Default(0)
  @Column({ type: DataType.SMALLINT, allowNull: false })
  declare intentos: CreationOptional<number>;
  @Column({ type: DataType.DECIMAL(5, 2), allowNull: true })
  declare mejor_nota: string | null;
  @Default(DataType.NOW)
  @Column({ type: DataType.DATE, allowNull: false })
  declare actualizado_en: CreationOptional<Date>;
}
