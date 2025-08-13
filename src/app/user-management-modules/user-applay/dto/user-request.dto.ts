/* eslint-disable @typescript-eslint/no-unused-vars */
import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNumber, IsOptional, IsString } from 'class-validator';

import { BaseDTO } from '../../../../shared/base/base.dto';
import { GeneralInfoApplyDTO } from './general-info-apply.dto';
import { AssetApplayDTO } from './asset-applay.dto';
import { MedicalApplayDTO } from './medical-applay.dto';
import { IncomeApplayDTO } from './income-applay.dto';
import { EducationApplayDTO } from './education-apply.dto';
import { HouseholdInfoApplyDTO } from './household-info-apply.dto';


/**
 * A UserDTO object.
 */
export class UserRequestDTO extends BaseDTO {
    @IsOptional()
    @IsString()
    username?: string;

    @IsOptional()
    @IsString()
    first_name?: string;

    @IsOptional()
    @IsString()
    last_name?: string;

    @IsOptional()
    @IsString()
    beneficiary_name?: string;

    @IsOptional()
    @IsNumber()
    nic_number?: string;

    @IsOptional()
    @IsEmail()
    email: string;

    @IsOptional()
    @IsString()
    password?: string;

    password_reset_at?: number;

    @IsOptional()
    @IsNumber()
    merchant_user_id?: number

    @IsOptional()
    @IsString()
    image_url?: string;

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

    @ApiProperty()
    household_info_apply?: HouseholdInfoApplyDTO;

    @IsOptional()
    is_active?: boolean;

    @IsOptional()
    verification_status?: number;

    @IsOptional()
    is_deleted?: boolean;

    @IsOptional()
    apply_status?: boolean;
}
