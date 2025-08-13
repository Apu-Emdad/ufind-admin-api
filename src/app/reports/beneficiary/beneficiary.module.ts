import { Global, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { BeneficiaryService } from './beneficiary.service';

import { BeneficiaryController } from './beneficiary.controller';

import { User } from '../../../entity/user.entity';

import { UtilService } from '../../../shared/util.service';

@Global()
@Module({
    imports: [
        TypeOrmModule.forFeature([User])
    ],
    controllers: [BeneficiaryController],
    providers: [BeneficiaryService, UtilService],
    exports: [BeneficiaryService],
})
export class BeneficiaryModule { }
