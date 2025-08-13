import { IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

import { HouseholdInfoDTO } from '../../user/dto/household-info.dto';
import { MemberInfoApplyDTO } from './member-info-apply.dto';

export class HouseholdInfoApplyDTO extends HouseholdInfoDTO {
  @ApiProperty({ description: 'live_data_uuid' })
  @IsString()
  live_data_uuid?: string;

  @ApiProperty({
    required: false,
    type: MemberInfoApplyDTO,
    isArray: true
  })
  member_info_apply?: MemberInfoApplyDTO[];
}
