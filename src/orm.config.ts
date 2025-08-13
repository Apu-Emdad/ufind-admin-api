import { registerAs } from '@nestjs/config';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
// eslint-disable-next-line @typescript-eslint/no-var-requires
require('dotenv').config();

const commonConf = {
  SYNCRONIZE: false,
  ENTITIES: [__dirname + '/**/*.entity.{js,ts}'],
  MIGRATIONS: [__dirname + '/migrations/**/*{.ts,.js}'],
  CLI: {
    migrationsDir: 'src/migrations',
  },
  MIGRATIONS_RUN: false, 
};

export const typeOrmConfig = (): TypeOrmModuleOptions => ({
  name: 'default',
  type: process.env.DATABASE_TYPE === 'oracle' ? 'oracle' : 'mysql',
  sid: process.env.DATABASE_SID,
  host: process.env.DATABASE_HOST,
  port: parseInt(process.env.DATABASE_PORT, 10),
  username: process.env.DATABASE_USERNAME,
  password: process.env.DATABASE_PASSWORD,
  database: process.env.DATABASE_NAME,
  entities: commonConf.ENTITIES,
  migrations: commonConf.MIGRATIONS,
  migrationsRun: commonConf.MIGRATIONS_RUN,
  extra: {
    charset: 'utf8mb4_unicode_ci',
  },
  synchronize: commonConf.SYNCRONIZE,
  logging: true,
  // bigNumberStrings: true,
  logger: 'file',
  keepConnectionAlive: false,
});

export default registerAs('database', () => ({
  config: typeOrmConfig(),
}));

export const appDataSource: any = new DataSource({
  ...typeOrmConfig() as any
});
