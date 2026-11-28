import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';
import { Trim } from '../../common/request.dto';

export class UpdateProfileDto {
  @ApiProperty({ example: 'Lucía Mendoza', maxLength: 120 })
  @Trim()
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  nombre!: string;
}
