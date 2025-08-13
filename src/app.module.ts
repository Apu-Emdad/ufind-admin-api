import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { APP_INTERCEPTOR } from '@nestjs/core';

import { typeOrmConfig } from './orm.config';

import { LanguageModule } from './app/language/language.module';

// import { AppController } from './app.controller';

import { AppService } from './app.service';
import { AuthModule } from './app/auth/auth.module';
import { JWTModule } from './app/auth/jwt.module';
import { CmsModule } from './app/cms-modules/cms.module';
import { UserManagementModule } from './app/user-management-modules/user.management.module';
import { SettingsModule } from './app/settings/settings.module';
import { CommonModule } from './app/common/common.module';
import { ReportsModule } from './app/reports/reports.module';
import { DbModule } from './db/db.module';

import { LanguageInterceptor } from './client/interceptors/language.interceptor';
import { ReqLoggingInterceptor } from './client/interceptors/app.interceptor';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, envFilePath: '.env' }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: () => typeOrmConfig()
    }),
    LanguageModule,
    DbModule,
    JWTModule,
    AuthModule,
    CommonModule,
    CmsModule,
    UserManagementModule,
    SettingsModule,
    ReportsModule
  ],
  // controllers: [AppController],
  providers: [
    ConfigService,
    AppService,
    {
      provide: APP_INTERCEPTOR,
      useClass: LanguageInterceptor,
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: ReqLoggingInterceptor,
    }],
})
export class AppModule { }
