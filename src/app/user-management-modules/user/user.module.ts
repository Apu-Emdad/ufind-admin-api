import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { UserController } from './user.controller';
import { UserService } from './user.service'

import { User } from '../../../entity/user.entity';
import { GeneralInfo } from '../../../entity/general-info.entity';
import { Medical } from '../../../entity/medical.entity';
import { Asset } from '../../../entity/asset.entity';
import { Income } from '../../../entity/income.entity';

@Module({
    imports: [TypeOrmModule.forFeature([User, GeneralInfo, Medical, Asset, Income])],
    controllers: [UserController],
    providers: [UserService],
    exports: [UserService],
})
export class UserModule { }
