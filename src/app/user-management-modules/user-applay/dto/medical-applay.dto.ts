import { IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

import { MedicalDTO } from '../../user/dto/medical.dto';

export class MedicalApplayDTO extends MedicalDTO {
  @ApiProperty({ description: 'live_data_id' })
  @IsString()
  live_data_id?: string;
}
