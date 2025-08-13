import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { PageCategoryController } from './page-category.controller';
import { PageCategoryService } from './page-category.service';
import { PageCategory } from '../../../entity/page-category.entity';

@Module({
    imports: [TypeOrmModule.forFeature([PageCategory])],
    controllers: [PageCategoryController],
    providers: [PageCategoryService],
    exports: [PageCategoryService],
})
export class PageCategoryModule { }
