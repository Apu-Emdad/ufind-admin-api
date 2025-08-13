import { IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { GeneralInfoDTO } from '../../user/dto/general-info.dto';

export class GeneralInfoApplyDTO extends GeneralInfoDTO {
  @ApiProperty({ description: 'live_data_id' })
  @IsString()
  live_data_id?: string;
}
