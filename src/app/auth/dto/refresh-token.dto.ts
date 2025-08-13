import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class RefreshTokenDTO {
    @ApiProperty({ description: 'refresh_token field' })
    @IsString()
    refresh_token?: string;

    @IsOptional()
    user_id: number;
}