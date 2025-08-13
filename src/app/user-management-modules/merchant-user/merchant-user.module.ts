import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { MerchantUserController } from './merchant-user.controller';
import { MerchantUserService } from './merchant-user.service'
import { MerchantUser } from '../../../entity/merchant-user.entity';

@Module({
    imports: [TypeOrmModule.forFeature([MerchantUser])],
    controllers: [MerchantUserController],
    providers: [MerchantUserService],
    exports: [MerchantUserService],
})
export class MerchantUserModule { }
