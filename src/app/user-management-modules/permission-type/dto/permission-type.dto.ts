/* eslint-disable @typescript-eslint/no-unused-vars */
import { ApiProperty } from '@nestjs/swagger';

import { IsNotEmpty, MaxLength, IsOptional } from 'class-validator';

import { BaseDTO } from '../../../../shared/base/base.dto';

/**
 * A PermissionTypeDTO object.
 */
export class PermissionTypeDTO extends BaseDTO {
    @IsNotEmpty()
    @MaxLength(50)
    @ApiProperty({ description: 'name field' })
    name: string;

    @MaxLength(50)
    @IsOptional()
    @ApiProperty({ description: 'key field', required: false })
    key: string;
}
