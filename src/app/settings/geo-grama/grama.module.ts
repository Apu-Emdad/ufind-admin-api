import { Global, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { GramaController } from './grama.controller';
import { GramaService } from './grama.service';
import { GeoGrama } from '../../../entity/geo.grama.entity';

@Global()
@Module({
    imports: [TypeOrmModule.forFeature([GeoGrama])],
    controllers: [GramaController],
    providers: [GramaService],
    exports: [GramaService],
})
export class GramaModule { }
