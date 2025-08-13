import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { PageComponentController } from './page-component.controller';
import { PageComponentService } from './page-component.service';
import { PageComponent } from '../../../entity/page-component.entity';

@Module({
    imports: [TypeOrmModule.forFeature([PageComponent])],
    controllers: [PageComponentController],
    providers: [PageComponentService],
    exports: [PageComponentService],
})
export class PageComponentModule { }
