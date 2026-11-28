import {
  Table,
  Column,
  Model,
  DataType,
  PrimaryKey,
  AutoIncrement,
} from 'sequelize-typescript';
import type {
  CreationOptional,
  InferAttributes,
  InferCreationAttributes,
} from 'sequelize';

@Table({ tableName: 'lecciones', timestamps: false, freezeTableName: true })
export class LessonEntity extends Model<
  InferAttributes<LessonEntity>,
  InferCreationAttributes<LessonEntity>
> {
  @PrimaryKey
  @AutoIncrement
  @Column({ type: DataType.INTEGER, allowNull: false })
  declare id: CreationOptional<number>;
  @Column({ type: DataType.INTEGER, allowNull: false })
  declare curso_id: number;
  @Column({ type: DataType.TEXT, allowNull: false })
  declare titulo: string;
  @Column({ type: DataType.TEXT, allowNull: false })
  declare tipo: 'contenido' | 'cuestionario';
  @Column({ type: DataType.TEXT, allowNull: true })
  declare contenido: string | null;
  @Column({ type: DataType.TEXT, allowNull: true })
  declare video_url: string | null;
  @Column({ type: DataType.INTEGER, allowNull: false })
  declare orden: number;
  @Column({ type: DataType.DECIMAL(5, 2), allowNull: true })
  declare nota_minima: string | null;
}
