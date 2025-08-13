/* eslint-disable @typescript-eslint/no-unused-vars */
import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

import { BaseDTO } from '../../../../shared/base/base.dto';

/**
 * A MerchantUserDTO object.
 */
export class MerchantUserDTO extends BaseDTO {
    @ApiProperty({ uniqueItems: true, example: 'mamunmo21', description: 'Adminname' })
    @IsString()
    username?: string;

    @ApiProperty({ example: 'Md', description: 'Admin first name', required: false })
    @IsString()
    first_name?: string;

    @ApiProperty({ example: 'Mamun', description: 'Admin last name', required: false })
    @IsString()
    last_name?: string;

    @ApiProperty({ example: 'md.mamun@savethechildren.org', description: 'Admin email' })
    @IsEmail()
    email: string;

    // @Exclude()
    @ApiProperty({ example: 'myuser', description: 'Admin password', required: false })
    @IsString()
    password?: string;

    password_reset_at?: number;

    @ApiProperty({ example: 'en', description: 'Admin language', required: false })
    @IsString()
    lang_Key?: string;

    @ApiProperty({ example: 'http://my-image-url', description: 'Image url', required: false })
    @IsString()
    image_url?: string;

    @IsNotEmpty()
    @ApiProperty({ description: 'is_active field' })
    is_active?: boolean;

    @IsNotEmpty()
    @ApiProperty({ description: 'is_deleted field' })
    is_deleted?: boolean;
}
