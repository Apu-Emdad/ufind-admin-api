import { IsOptional, IsString, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { BaseDTO } from '../../../../shared/base/base.dto';

/**
 * DTO for Education data transfer
 */
export class EducationDTO extends BaseDTO {

    @ApiProperty({ description: 'uuid' })
    @IsString()
    uuid?: string;

    @ApiProperty({ description: 'beneficiary_uuid' })
    @IsString()
    beneficiary_uuid?: string;

    @ApiProperty({ description: 'beneficiary_uuid' })
    @IsString()
    general_info_uuid?: string;

    @ApiProperty({ description: 'beneficiary_uuid' })
    @IsString()
    updater_uuid?: string;

    @ApiProperty({ description: 'beneficiary_uuid' })
    @IsString()
    current_education?: string;

    @ApiProperty({ example: 1, description: 'hh_number' })
    @IsNumber()
    hh_number?: string;

    @ApiProperty({ example: 'higher_education', description: 'higher_education' })
    @IsString()
    higher_education?: string;

    @ApiProperty({ example: 'file_type', description: 'file_type' })
    @IsString()
    file_type?: string;

    @ApiProperty({ example: 'file_name', description: 'file_name' })
    @IsString()
    file_name?: string;

    @ApiProperty({ example: 'edu_img_url', description: 'edu_img_url' })
    @IsString()
    edu_img_url?: string;

    @ApiProperty({ example: 'file_date', description: 'file_date' })
    @IsString()
    file_date?: string;

    @IsNumber()
    @IsOptional()
    user_id?: number;

    @IsNumber()
    @IsOptional()
    merchant_user_id?: number;

    @ApiProperty({ description: 'comment' })
    @IsString()
    @IsOptional()
    comment?: string;
}
