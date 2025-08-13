/* eslint-disable @typescript-eslint/no-unused-vars */
import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, MaxLength } from 'class-validator';

import { BaseDTO } from '../../../shared/base/base.dto';

/**
 * A LanguageDTO object.
 */
export class LanguageDTO extends BaseDTO {
    @IsNotEmpty()
    @MaxLength(2)
    @ApiProperty({ description: 'code field' })
    code: string;

    @IsNotEmpty()
    @MaxLength(15)
    @ApiProperty({ description: 'name field' })
    name: string;

    @IsNotEmpty()
    @ApiProperty({ description: 'is_active field' })
    is_active?: boolean;

    @IsNotEmpty()
    @ApiProperty({ description: 'is_deleted field' })
    is_deleted?: boolean;

    @IsNotEmpty()
    @ApiProperty({ description: 'is_default field' })
    is_default: boolean;
}
