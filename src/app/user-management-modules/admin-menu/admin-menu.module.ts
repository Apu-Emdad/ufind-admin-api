import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AdminMenuController } from './admin-menu.controller';

import { AdminMenuService } from './admin-menu.service';

import { AdminMenu } from '../../../entity/admin-menu.entity';

@Module({
    imports: [TypeOrmModule.forFeature([AdminMenu])],
    controllers: [AdminMenuController],
    providers: [AdminMenuService],
    exports: [AdminMenuService],
})
export class AdminMenuModule { }
