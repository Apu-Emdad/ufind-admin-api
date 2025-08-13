import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { UserApplayController } from './user-applay.controller';
import { UserApplayService } from './user-applay.service'

import { User } from '../../../entity/user.entity';
import { GeneralInfo } from '../../../entity/general-info.entity';
import { Medical } from '../../../entity/medical.entity';
import { Asset } from '../../../entity/asset.entity';
import { Income } from '../../../entity/income.entity';
import { UtilService } from '../../../shared/util.service';
import { HouseholdInfoApply } from 'src/entity/household-Info-apply.entity';
import { MemberInfo } from 'src/entity/member-info.entity';
import { MemberInfoApply } from 'src/entity/member-info-apply.entity';
import { HouseholdInfo } from 'src/entity/household-Info.entity';

@Module({
    imports: [TypeOrmModule.forFeature([
        User,
        GeneralInfo,
        Medical,
        Asset,
        Income,
        HouseholdInfo,
        HouseholdInfoApply,
        MemberInfo,
        MemberInfoApply
    ])],
    controllers: [UserApplayController],
    providers: [UserApplayService, UtilService],
    exports: [UserApplayService],
})
export class UserApplayModule { }
