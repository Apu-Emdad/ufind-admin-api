/* eslint-disable @typescript-eslint/no-unused-vars */
import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, MaxLength } from 'class-validator';

import { BaseDTO } from '../../../../shared/base/base.dto';

/**
 * A I18nLocaleDTO object.
 */
export class I18nLocaleDTO extends BaseDTO {
    @IsNotEmpty()
    @ApiProperty({ description: 'title field' })
    title: string;

    @IsNotEmpty()
    @ApiProperty({ description: 'key field' })
    key: string;

    @IsNotEmpty()
    @ApiProperty({ description: 'value field' })
    value: string;

    @IsNotEmpty()
    @ApiProperty({ description: 'lang_key field', default: "en" })
    lang_key: string;

    @IsNotEmpty()
    @ApiProperty({ description: 'is_active field' })
    is_active?: boolean;

    @IsOptional()
    is_deleted?: boolean;
}
