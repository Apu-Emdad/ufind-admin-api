import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { ConfigModule, ConfigService } from '@nestjs/config';

import { JWTService } from './jwt.service';

@Module({
    imports: [
        PassportModule,
        JwtModule.registerAsync({
            imports: [ConfigModule],
            inject: [ConfigService],
            useFactory: () => ({
                secret: process.env.JWT_SECRET,
                signOptions: { expiresIn: '24h' },
            })
        }),
    ],
    providers: [JWTService],
    exports: [JWTService],
})
export class JWTModule { }
