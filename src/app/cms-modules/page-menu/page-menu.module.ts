import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { PageMenuController } from './page-menu.controller';

import { PageMenuService } from './page-menu.service';
import { PageService } from '../page/page.service';
import { PageMenuRouteService } from './page-menu-route.service';

import { PageMenu } from '../../../entity/page-menu.entity';
import { Page } from '../../../entity/page.entity';
import { PageBuilder } from '../../../entity/page-builder.entity';
import { PageCategory } from '../../../entity/page-category.entity';

@Module({
    imports: [TypeOrmModule.forFeature([PageMenu, Page, PageBuilder, PageCategory])],
    controllers: [PageMenuController],
    providers: [PageMenuService, PageService, PageMenuRouteService],
    exports: [PageMenuService],
})
export class PageMenuModule { }
