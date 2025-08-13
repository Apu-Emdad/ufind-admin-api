
/* eslint-disable @typescript-eslint/no-unused-vars */
import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsOptional, IsString, } from 'class-validator';

import { BaseDTO } from '../../../../shared/base/base.dto';


export class PageBuilderItemDto extends BaseDTO {
  @ApiProperty({ description: 'name field', required: false })
  @IsString()
  name: string;

  @ApiProperty({ description: 'input_key field', required: false })
  @IsString()
  input_key: string;

  @ApiProperty({ description: 'is_multi_row field', required: false })
  @IsBoolean()
  is_multi_row: boolean;

  @ApiProperty({ description: 'page_id field. this field need when update', required: false })
  @IsOptional()
  page_id: number;

  @ApiProperty({ description: 'page_component_id field.', required: false })
  @IsOptional()
  page_component_id: number;
}