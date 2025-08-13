import { Global, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { DsDivisionController } from './ds-division.controller';
import { DsDivisionService } from './ds-division.service';
import { GeoDsDivision } from '../../../entity/geo.ds-division.entity';

@Global()
@Module({
    imports: [TypeOrmModule.forFeature([GeoDsDivision])],
    controllers: [DsDivisionController],
    providers: [DsDivisionService],
    exports: [DsDivisionService],
})
export class DsDivisionModule { }
