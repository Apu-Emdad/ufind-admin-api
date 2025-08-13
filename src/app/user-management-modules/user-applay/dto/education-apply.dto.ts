import { IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

import { EducationDTO } from '../../user/dto/education.dto';

export class EducationApplayDTO extends EducationDTO {
  @ApiProperty({ description: 'live_data_id' })
  @IsString()
  live_data_id?: string;
}