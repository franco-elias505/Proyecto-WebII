import {
  Table,
  Column,
  Model,
  DataType,
  PrimaryKey,
  AutoIncrement,
  DefaultScope,
} from 'sequelize-typescript';
import type {
  CreationOptional,
  InferAttributes,
  InferCreationAttributes,
} from 'sequelize';

@DefaultScope(() => ({ attributes: { exclude: ['indice_correcto'] } }))
@Table({ tableName: 'preguntas', timestamps: false, freezeTableName: true })
export class QuestionEntity extends Model<
  InferAttributes<QuestionEntity>,
  InferCreationAttributes<QuestionEntity>
> {
  @PrimaryKey
  @AutoIncrement
  @Column({ type: DataType.INTEGER, allowNull: false })
  declare id: CreationOptional<number>;
  @Column({ type: DataType.INTEGER, allowNull: false })
  declare leccion_id: number;
  @Column({ type: DataType.TEXT, allowNull: false })
  declare enunciado: string;
  @Column({ type: DataType.ARRAY(DataType.TEXT), allowNull: false })
  declare opciones: string[];
  @Column({ type: DataType.INTEGER, allowNull: false })
  declare indice_correcto: number;
}
