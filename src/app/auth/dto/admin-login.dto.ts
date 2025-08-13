import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

/**
 * A DTO representing a login admin.
 */
export class AdminLoginDTO {
    @ApiProperty({ example: 'admin', description: 'Adminname/Email' })
    @IsString()
    readonly username: string;

    @ApiProperty({ example: 'admin', description: 'Admin password' })
    @IsString()
    readonly password: string;

    @ApiProperty({ description: 'Admin remember', required: false })
    readonly rememberMe?: boolean;
}
