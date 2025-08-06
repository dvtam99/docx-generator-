import { Module } from '@nestjs/common';
import { DocController } from './doc/doc.controller';
import { DocService } from './doc/doc.service';

@Module({
  controllers: [DocController],
  providers: [DocService],
})
export class AppModule {}
