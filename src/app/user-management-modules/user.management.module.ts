import { Module } from '@nestjs/common';


import { AdminModule } from './admin/admin.module';
import { RoleModule } from './role/role.module';
import { AdminMenuModule } from './admin-menu/admin-menu.module';
import { PermissionTypeModule } from './permission-type/permission-type.module';
import { MerchantUserModule } from './merchant-user/merchant-user.module';
import { UserModule } from './user/user.module';
import { UserApplayModule } from './user-applay/user-applay.module';


@Module({
  imports: [
    AdminModule,
    AdminMenuModule,
    RoleModule,
    PermissionTypeModule,
    MerchantUserModule,
    UserModule,
    UserApplayModule
  ],
  controllers: [],
  providers: [],
})
export class UserManagementModule { }
