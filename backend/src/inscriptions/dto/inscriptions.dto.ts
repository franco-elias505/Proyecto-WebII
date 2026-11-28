import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, Max, Min } from 'class-validator';

export class EnrollCourseDto {
  @ApiProperty({
    description:
      'ID del curso al que desea inscribirse (si no se envía en URL)',
    example: 1,
  })
  @Type(() => Number)
  @IsInt({ message: 'El ID del curso debe ser un número entero.' })
  @Min(1)
  @Max(2147483647)
  curso_id!: number;
}
