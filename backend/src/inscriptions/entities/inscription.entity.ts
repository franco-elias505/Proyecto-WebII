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

@Table({ tableName: 'inscripciones', timestamps: false, freezeTableName: true })
export class InscriptionEntity extends Model<
  InferAttributes<InscriptionEntity>,
  InferCreationAttributes<InscriptionEntity>
> {
  @PrimaryKey
  @AutoIncrement
  @Column({ type: DataType.INTEGER, allowNull: false })
  declare id: CreationOptional<number>;
  @Column({ type: DataType.INTEGER, allowNull: false })
  declare estudiante_id: number;
  @Column({ type: DataType.INTEGER, allowNull: false })
  declare curso_id: number;
  @Default(DataType.NOW)
  @Column({ type: DataType.DATE, allowNull: false })
  declare fecha_inscripcion: CreationOptional<Date>;
  @Default(false)
  @Column({ type: DataType.BOOLEAN, allowNull: false })
  declare completado: CreationOptional<boolean>;
}
