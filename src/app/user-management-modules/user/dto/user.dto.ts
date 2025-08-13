/* eslint-disable @typescript-eslint/no-unused-vars */
import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsEmail, IsNotEmpty, IsNumber, IsOptional, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

import { BaseDTO } from '../../../../shared/base/base.dto';
import { GeneralInfoDTO } from './general-info.dto';
import { MedicalDTO } from './medical.dto';
import { AssetDTO } from './asset.dto';
import { IncomeDTO } from './income.dto';

/**
 * A UserDTO object.
 */
export class UserDTO extends BaseDTO {
    // @ApiProperty({ uniqueItems: true, required: false })
    @IsOptional()
    @IsString()
    username?: string;

    @ApiProperty({ example: 'Md', description: 'Admin first name', required: false })
    @IsString()
    first_name?: string;

    @ApiProperty({ example: 'Mamun', description: 'Admin last name', required: false })
    @IsString()
    last_name?: string;

    // @ApiProperty({ example: 'Mamun', description: 'beneficiary_name', required: false })
    @IsString()
    beneficiary_name?: string;

    // @ApiProperty({ example: 1, description: 'nic_number' })
    @IsNumber()
    nic_number?: string;

    // @ApiProperty({ example: 'md.mamun@savethechildren.org', description: 'Admin email', required: false })
    @IsOptional()
    @IsEmail()
    email: string;

    // @ApiProperty({ example: 'myuser', description: 'Admin password', required: false })
    @IsOptional()
    @IsString()
    password?: string;

    password_reset_at?: number;

    @IsOptional()
    @IsNumber()
    merchant_user_id?: number

    // @ApiProperty({ example: 'http://my-image-url', description: 'Image url', required: false })
    @IsOptional()
    @IsString()
    image_url?: string;

    @ApiProperty({ required: false })
    general_info?: GeneralInfoDTO;

    @ApiProperty({ required: false })
    medical?: MedicalDTO;

    @ApiProperty({ required: false })
    asset?: AssetDTO;

    @ApiProperty()
    income?: IncomeDTO;

    @ApiProperty({ description: 'is_active field', required: true })
    @IsNotEmpty()
    is_active?: boolean;

    @ApiProperty({ description: 'verification_status field', required: true })
    @IsNotEmpty()
    verification_status?: number;

    @ApiProperty({ description: 'is_deleted field', required: false })
    is_deleted?: boolean;
}
