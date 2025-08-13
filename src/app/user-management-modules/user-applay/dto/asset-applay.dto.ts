import { IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

import { AssetDTO } from '../../user/dto/asset.dto';

export class AssetApplayDTO extends AssetDTO {
  @ApiProperty({ description: 'live_data_id' })
  @IsString()
  live_data_id?: string;
}
