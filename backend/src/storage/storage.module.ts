import { SequelizeModule } from '@nestjs/sequelize';
import { AttachmentEntity } from './entities/attachment.entity';
import { Module } from '@nestjs/common';
import { StorageService } from './storage.service';

@Module({
  imports: [SequelizeModule.forFeature([AttachmentEntity])],
  providers: [StorageService],
  exports: [StorageService],
})
export class StorageModule {}
