import { ApiProperty } from "@nestjs/swagger";
import { IsString } from "class-validator";


export class WbbItemDTO {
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
}
