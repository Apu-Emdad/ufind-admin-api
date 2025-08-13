import { IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

import { MemberInfoDTO } from '../../user/dto/member-info.dto';

export class MemberInfoApplyDTO extends MemberInfoDTO {
  @ApiProperty({ description: 'live_data_uuid' })
  @IsString()
  live_data_uuid?: string;

  @ApiProperty({ description: 'household_info_apply_uuid' })
  @IsString()
  household_info_apply_uuid?: string;
}
