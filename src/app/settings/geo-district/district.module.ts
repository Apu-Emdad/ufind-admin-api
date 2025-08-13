import { Global, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { DistrictController } from './district.controller';
import { DistrictService } from './district.service';
import { GeoDistrict } from '../../../entity/geo.district.entity';

@Global()
@Module({
    imports: [TypeOrmModule.forFeature([GeoDistrict])],
    controllers: [DistrictController],
    providers: [DistrictService],
    exports: [DistrictService],
})
export class DistrictModule { }
