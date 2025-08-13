import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { PageController } from './page.controller';
import { PageService } from './page.service';

import { PageBuilder } from '../../../entity/page-builder.entity';
import { Page } from '../../../entity/page.entity';

@Module({
    imports: [
        TypeOrmModule.forFeature([Page, PageBuilder])
    ],
    controllers: [PageController],
    providers: [PageService],
    exports: [PageService],
})
export class PageModule { }
