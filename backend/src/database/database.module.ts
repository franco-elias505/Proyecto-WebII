import { Global, Module } from '@nestjs/common';
import { DatabaseRepository } from './database.repository';
import { SequelizeModule } from '@nestjs/sequelize';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { databaseOptions } from '../config/database.config';

@Global()
@Module({
  imports: [
    SequelizeModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        ...databaseOptions((key) => config.get<string>(key)),
        autoLoadModels: true,
        synchronize: false,
        retryAttempts: 1,
      }),
    }),
  ],
  providers: [DatabaseRepository],
  exports: [DatabaseRepository],
})
export class DatabaseModule {}
