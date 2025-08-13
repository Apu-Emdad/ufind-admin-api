import { ApiProperty } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { IsArray, IsString, ValidateNested } from "class-validator";

import { WbbItemDTO } from "./wbb-item.dto";


export class WbbDTO {
  @ApiProperty({ example: 'Mr. Mamun' })
  @IsString()
  title?: string;

  @ApiProperty({ example: 'one_payment,two_payments' })
  @IsString()
  dropdown_mkm0pedr?: string;

  @ApiProperty({ example: '1' })
  @IsString()
  gender?: string;

  @ApiProperty({ example: '1' })
  @IsString()
  status?: string;

  @ApiProperty({ example: [{ "1": "10" }, { "3": "50000" }, { "2": "10123123" }] })
  @IsArray()
  @ValidateNested({ each: true })
  monthly_fuel_amount?: Record<string, string>[];

  @ApiProperty({ description: 'items field', required: false, type: [WbbItemDTO] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => WbbItemDTO)
  items?: WbbItemDTO[];
}
