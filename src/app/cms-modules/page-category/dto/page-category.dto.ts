/* eslint-disable @typescript-eslint/no-unused-vars */
import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional } from 'class-validator';

import { BaseDTO } from '../../../../shared/base/base.dto';

/**
 * A PageCategoryDTO object.
 */
export class PageCategoryDTO extends BaseDTO {
    @IsNotEmpty()
    @ApiProperty({ description: 'name field' })
    name: string;

    @IsOptional()
    slug: string;

    @ApiProperty({ example: 'en', description: 'lang_key field', required: true })
    @IsOptional()
    lang_key: string;

    @ApiProperty({ description: 'is_active field', required: false })
    @IsNotEmpty({ message: 'Is Active is required' })
    is_active: boolean;

    @ApiProperty({ description: 'is_deleted field', required: false })
    @IsNotEmpty({ message: 'Is deleted is required' })
    is_deleted: boolean;

    @IsNotEmpty()
    @ApiProperty({ description: 'description field' })
    description: string;
}
