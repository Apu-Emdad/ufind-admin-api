import { Global, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { ProvinceController } from './province.controller';
import { ProvinceService } from './province.service';
import { GeoProvince } from '../../../entity/geo.province.entity';

@Global()
@Module({
    imports: [TypeOrmModule.forFeature([GeoProvince])],
    controllers: [ProvinceController],
    providers: [ProvinceService],
    exports: [ProvinceService],
})
export class ProvinceModule { }
