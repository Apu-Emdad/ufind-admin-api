import { Global, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { RoleController } from './role.controller';

import { CasbinModule } from '../../../shared/nestjs-casbin';

import { Role } from '../../../entity/role.entity';

import { RoleService } from './role.service';
import { JWTModule } from '../../auth/jwt.module';

@Global()
@Module({
    imports: [
        TypeOrmModule.forFeature([Role]),
        CasbinModule.forRootAsync(),
        JWTModule
    ],
    controllers: [RoleController],
    providers: [RoleService],
    exports: [RoleService],
})
export class RoleModule { }
