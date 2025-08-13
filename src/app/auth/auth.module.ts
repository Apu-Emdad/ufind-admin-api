import { Global, Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';

import { AdminModule } from '../user-management-modules/admin/admin.module';
import { RoleModule } from '../user-management-modules/role/role.module';

import { AdminJWTController } from './admin.jwt.controller';

import { UtilService } from '../../shared/util.service';
import { AuthService } from './auth.service';
import { JWTService } from './jwt.service';

import { JwtStrategy } from '../../security/passport.jwt.strategy';

import { Admin } from '../../entity/admin.entity';


@Global()
@Module({
    imports: [
        TypeOrmModule.forFeature([Admin]),
        AdminModule,
        RoleModule,
        PassportModule,
        JwtModule.registerAsync({
            imports: [ConfigModule],
            inject: [ConfigService],
            useFactory: () => ({
                secret: process.env.JWT_SECRET
            })
        }),
    ],
    controllers: [AdminJWTController],
    providers: [AuthService, JWTService, JwtStrategy, UtilService],
    exports: [AuthService, JwtStrategy],
})
export class AuthModule { }
