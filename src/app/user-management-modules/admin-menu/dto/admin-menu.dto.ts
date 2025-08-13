import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, MaxLength, IsOptional } from 'class-validator';

import { BaseDTO } from '../../../../shared/base/base.dto';

/**
 * A AdminMenuDTO object.
 */
export class AdminMenuDTO extends BaseDTO {
    @IsNotEmpty()
    @MaxLength(50)
    @ApiProperty({ description: 'name field' })
    name: string;

    @IsOptional()
    @MaxLength(50)
    @ApiProperty({ description: 'nav_type field' })
    nav_type: string;

    @MaxLength(50)
    @IsOptional()
    @ApiProperty({ description: 'icon field', required: false })
    icon: string;

    @IsOptional()
    @MaxLength(50)
    @ApiProperty({ description: 'end_point field' })
    end_point: string;

    @IsOptional()
    @MaxLength(50)
    @ApiProperty({ description: 'router_link field' })
    router_link: string;

    @IsOptional()
    @ApiProperty({ description: 'permissions field', required: false })
    permissions: string;

    @IsOptional()
    @ApiProperty({ description: 'parent_id field', required: false })
    parent_id: number;

    @IsOptional()
    @ApiProperty({ description: 'position field' })
    position: number;

    @IsNotEmpty()
    @ApiProperty({ description: 'is_menu field' })
    is_menu: boolean;

    @IsNotEmpty()
    @ApiProperty({ description: 'is_active field' })
    is_active: boolean;

    @IsNotEmpty()
    @ApiProperty({ description: 'is_deleted field' })
    is_deleted: boolean;
}
