import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { PermissionTypeController } from './permission-type.controller';

import { PermissionTypeService } from './permission-type.service';

import { PermissionType } from '../../../entity/permission-type.entity';

@Module({
    imports: [TypeOrmModule.forFeature([PermissionType])],
    controllers: [PermissionTypeController],
    providers: [PermissionTypeService],
    exports: [PermissionTypeService],
})
export class PermissionTypeModule { }
