import {
  Table,
  Column,
  Model,
  DataType,
  PrimaryKey,
  Default,
} from 'sequelize-typescript';
import type {
  CreationOptional,
  InferAttributes,
  InferCreationAttributes,
} from 'sequelize';

@Table({
  tableName: 'archivos_lecciones',
  timestamps: false,
  freezeTableName: true,
})
export class AttachmentEntity extends Model<
  InferAttributes<AttachmentEntity>,
  InferCreationAttributes<AttachmentEntity>
> {
  @PrimaryKey
  @Column({ type: DataType.UUID, allowNull: false })
  declare id: string;
  @Column({ type: DataType.INTEGER, allowNull: false })
  declare leccion_id: number;
  @Column({ type: DataType.TEXT, allowNull: false })
  declare nombre_original: string;
  @Column({ type: DataType.TEXT, allowNull: false })
  declare nombre_guardado: string;
  @Column({ type: DataType.TEXT, allowNull: false })
  declare tipo_mime: string;
  @Column({ type: DataType.BIGINT, allowNull: false })
  declare tamano: number;
  @Default(DataType.NOW)
  @Column({ type: DataType.DATE, allowNull: false })
  declare creado_en: CreationOptional<Date>;
}
