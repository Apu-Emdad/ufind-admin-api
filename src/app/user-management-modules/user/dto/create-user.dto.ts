import { IsString, IsEmail, IsBoolean, IsOptional, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

import { BaseDTO } from '../../../../shared/base/base.dto';
import { GeneralInfoDTO } from './general-info.dto';
import { MedicalDTO } from './medical.dto';
import { AssetDTO } from './asset.dto';
import { IncomeDTO } from './income.dto';

export class CreateUserDTO extends BaseDTO {
  // @ApiProperty({ example: 'first_name', description: 'first_name' })
  @IsString()
  first_name?: string;

  // @ApiProperty({ example: 'last_name', description: 'last_name' })
  @IsString()
  last_name?: string;

  @IsEmail()
  email?: string;

  @IsString()
  password?: string;

  @IsOptional()
  @IsString()
  image_url?: string;

  @IsOptional()
  @IsString()
  refresh_token?: string;

  @IsOptional()
  @IsString()
  code?: string;

  @IsBoolean()
  is_active?: boolean;

  @IsBoolean()
  is_deleted?: boolean;

  @IsNumber()
  merchant_user_id?: number;

  @ApiProperty()
  general_info?: GeneralInfoDTO;

  @ApiProperty()
  medical?: MedicalDTO;

  @ApiProperty()
  asset?: AssetDTO;

  @ApiProperty()
  income?: IncomeDTO;
}
