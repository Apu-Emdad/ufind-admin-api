/* eslint-disable @typescript-eslint/no-unused-vars */
import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsNotEmpty, IsOptional, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

import { BaseDTO } from '../../../../shared/base/base.dto';
import { PageBuilderItemDto } from './page-builder-item.dto';


/**
 * A PageDTO object.
 */
export class PageDTO extends BaseDTO {
    @IsNotEmpty()
    @ApiProperty({ description: 'name field' })
    name: string;

    @IsOptional()
    @ApiProperty({ description: 'sub_title field' })
    sub_title: string;

    @IsOptional()
    slug: string;

    @ApiProperty({ example: 'en', description: 'lang_key field', required: true })
    @IsOptional()
    lang_key: string;

    @ApiProperty({ description: 'is_active field', required: false })
    @IsNotEmpty({ message: 'Is Active is required' })
    is_active: boolean;

    @IsOptional()
    is_deleted: boolean;

    @IsOptional()
    @ApiProperty({ description: 'page_category_id field', required: false })
    page_category_id: number;

    @ApiProperty({ description: 'page_builder field', required: false, type: [PageBuilderItemDto] })
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => PageBuilderItemDto)
    page_builder: PageBuilderItemDto[];

    @IsOptional()
    @ApiProperty({ type: 'object', description: 'attributes field', required: false })
    attributes: Record<string, any>;

    @IsNotEmpty()
    @ApiProperty({ description: 'description field' })
    description: string;
}

//  {
//     "ssss": {
//       "pluginOptions": {
//         "i18n": {
//           "localized": true
//         }
//       },
//       "type": "blocks"
//     },
//     "zzzzzzzz": {
//       "pluginOptions": {
//         "i18n": {
//           "localized": true
//         }
//       },
//       "type": "string"
//     },
//     "IsActive": {
//       "pluginOptions": {
//         "i18n": {
//           "localized": true
//         }
//       },
//       "type": "boolean",
//       "default": true,
//       " ": true
//     },
//     "Date": {
//       "pluginOptions": {
//         "i18n": {
//           "localized": true
//         }
//       },
//       "type": "datetime"
//     }
// }
