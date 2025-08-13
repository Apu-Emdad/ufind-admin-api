import { IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

import { IncomeDTO } from '../../user/dto/income.dto';

export class IncomeApplayDTO extends IncomeDTO {
  @ApiProperty({ description: 'live_data_id' })
  @IsString()
  live_data_id?: string;
}
