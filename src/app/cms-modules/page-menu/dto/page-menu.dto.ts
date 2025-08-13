import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, MaxLength, IsOptional } from 'class-validator';

import { BaseDTO } from '../../../../shared/base/base.dto';

/**
 * A PageMenuDTO object.
 */
export class PageMenuDTO extends BaseDTO {
    @IsNotEmpty()
    @MaxLength(50)
    @ApiProperty({ description: 'name field' })
    name: string;

    @IsNotEmpty()
    @MaxLength(50)
    @ApiProperty({ description: 'type field' })
    type: string;

    @MaxLength(50)
    @IsOptional()
    @ApiProperty({ description: 'icon field', required: false })
    icon: string;

    @IsOptional()
    @MaxLength(50)
    @ApiProperty({ description: 'end_point field' })
    end_point: string;

    @IsOptional()
    @MaxLength(100)
    @ApiProperty({ description: 'page_route field' })
    page_route: string;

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
