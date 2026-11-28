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

@Table({ tableName: 'cursos', timestamps: false, freezeTableName: true })
export class CourseEntity extends Model<
  InferAttributes<CourseEntity>,
  InferCreationAttributes<CourseEntity>
> {
  @PrimaryKey
  @AutoIncrement
  @Column({ type: DataType.INTEGER, allowNull: false })
  declare id: CreationOptional<number>;
  @Column({ type: DataType.TEXT, allowNull: false })
  declare titulo: string;
  @Column({ type: DataType.TEXT, allowNull: false })
  declare descripcion: string;
  @Column({ type: DataType.TEXT, allowNull: false })
  declare categoria: string;
  @Column({ type: DataType.TEXT, allowNull: false })
  declare nivel: string;
  @Default('borrador')
  @Column({ type: DataType.TEXT, allowNull: false })
  declare estado: CreationOptional<'borrador' | 'publicado' | 'archivado'>;
  @Column({ type: DataType.INTEGER, allowNull: false })
  declare instructor_id: number;
  @Default(DataType.NOW)
  @Column({ type: DataType.DATE, allowNull: false })
  declare creado_en: CreationOptional<Date>;
}
