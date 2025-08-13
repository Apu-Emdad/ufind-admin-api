import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsEmail, IsNumber, IsNotEmpty, IsOptional } from 'class-validator';

import { BaseDTO } from '../../../../shared/base/base.dto';


/**
 * An Admin DTO object.
 */
export class AdminDTO extends BaseDTO {
    @ApiProperty({ uniqueItems: true, example: 'mamunmo21', description: 'Adminname' })
    @IsString()
    username: string;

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

    @IsOptional()
    password_reset_at?: number;

    @ApiProperty({ example: 'http://my-image-url', description: 'Image url', required: false })
    @IsString()
    image_url?: string;

    @ApiProperty({ example: 1, description: 'Role id', required: false })
    @IsNumber()
    role_id?: number;

    @IsNotEmpty()
    @ApiProperty({ description: 'is_active field' })
    is_active: boolean;

    @IsNotEmpty()
    @ApiProperty({ description: 'is_deleted field' })
    is_deleted: boolean;
}
