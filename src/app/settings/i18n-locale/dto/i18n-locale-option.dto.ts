/* eslint-disable @typescript-eslint/no-unused-vars */
import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional } from 'class-validator';

import { BaseDTO } from '../../../../shared/base/base.dto';

/**
 * A I18nLocaleOptionDTO object.
 */
export class I18nLocaleOptionDTO extends BaseDTO {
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
    @ApiProperty({ description: 'i18n_locale_key field' })
    i18n_locale_key: string;

    @IsNotEmpty()
    @ApiProperty({ description: 'lang_key field', default: "en" })
    lang_key: string;

    @IsNotEmpty()
    @ApiProperty({ description: 'is_active field' })
    is_active?: boolean;

    @IsOptional()
    is_deleted?: boolean;
}
