/* eslint-disable @typescript-eslint/no-unused-vars */
import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsEmail, IsNotEmpty, IsNumber, IsOptional, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

import { BaseDTO } from '../../../shared/base/base.dto';
import { GeneralInfoDTO } from '../../user-management-modules/user/dto/general-info.dto';
import { MedicalDTO } from '../../user-management-modules/user/dto/medical.dto';
import { AssetDTO } from '../../user-management-modules/user/dto/asset.dto';
import { IncomeDTO } from '../../user-management-modules/user/dto/income.dto';
import { GeneralInfoApplyDTO } from '../../user-management-modules/user-applay/dto/general-info-apply.dto';
import { MedicalApplayDTO } from '../../user-management-modules/user-applay/dto/medical-applay.dto';
import { AssetApplayDTO } from '../../user-management-modules/user-applay/dto/asset-applay.dto';
import { IncomeApplayDTO } from '../../user-management-modules/user-applay/dto/income-applay.dto';
import { EducationApplayDTO } from '../../user-management-modules/user-applay/dto/education-apply.dto';
import { EducationDTO } from '../../user-management-modules/user/dto/education.dto';


/**
 * A UserDTO object.
 */
export class ReportUserApplayDTO extends BaseDTO {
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

    @ApiProperty({
        required: false,
        type: EducationDTO,
        isArray: true
    })
    education?: EducationDTO[];

    @ApiProperty({ required: false })
    general_info_applay?: GeneralInfoApplyDTO;

    @ApiProperty({ required: false })
    medical_applay?: MedicalApplayDTO;

    @ApiProperty({ required: false })
    asset_applay?: AssetApplayDTO;

    @ApiProperty()
    income_applay?: IncomeApplayDTO;

    @ApiProperty({
        required: false,
        type: EducationApplayDTO,
        isArray: true
    })
    education_applay?: EducationApplayDTO[];

    @ApiProperty({ description: 'is_active field', required: true })
    @IsNotEmpty()
    is_active?: boolean;

    @ApiProperty({ description: 'verification_status field', required: true })
    @IsNotEmpty()
    verification_status?: number;

    @ApiProperty({ description: 'is_deleted field', required: false })
    is_deleted?: boolean;
}
