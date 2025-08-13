/* eslint-disable @typescript-eslint/no-unused-vars */
import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional } from 'class-validator';

import { BaseDTO } from '../../../../shared/base/base.dto';

/**
 * A GramaDTO object.
 */
export class GramaDTO extends BaseDTO {
    @IsNotEmpty()
    @ApiProperty({ description: 'name field' })
    name: string;

    @ApiProperty({ description: 'longitude field' })
    @IsNotEmpty()
    longitude: number;

    @ApiProperty({ description: 'latitude field' })
    @IsNotEmpty()
    latitude: number;

    @ApiProperty({ description: 'geo_province_id field', required: false })
    @IsOptional()
    geo_province_id: number;

    @ApiProperty({ description: 'geo_district_id  field', required: false })
    @IsOptional()
    geo_district_id: number;

    @ApiProperty({ description: 'geo_ds_division_id  field', required: false })
    @IsOptional()
    geo_ds_division_id: number;

    @ApiProperty({ description: 'translate_code field', required: false })
    @IsOptional()
    translate_code: string;

    @ApiProperty({ description: 'is_active field', required: false })
    @IsNotEmpty({ message: 'Is Active is required' })
    is_active: boolean;

    @IsOptional()
    is_deleted: boolean;
}
