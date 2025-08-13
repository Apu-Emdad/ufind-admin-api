/* eslint-disable @typescript-eslint/no-unused-vars */

import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional } from 'class-validator';

import { BaseDTO } from '../../../../shared/base/base.dto';

/**
 * A RoleDTO object.
 */
export class RoleDTO extends BaseDTO {
    @ApiProperty({ example: 'SUPER_ADMIN', description: 'name field' })
    @IsNotEmpty({ message: 'Name is required' })
    name: string;

    @ApiProperty({ example: '', description: 'menus field' })
    @IsOptional()
    menus: string;

    @ApiProperty({ description: 'is_active field', required: false })
    @IsNotEmpty({ message: 'Is Active is required' })
    is_active: boolean;

    @ApiProperty({ description: 'is_deleted field', required: false })
    @IsNotEmpty({ message: 'Is deleted is required' })
    is_deleted: boolean;
}
