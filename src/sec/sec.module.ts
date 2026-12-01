import { Module } from '@nestjs/common';
import { SecClientService } from './sec-client/sec-client.service';

@Module({
  providers: [SecClientService],
  exports: [SecClientService],
})
export class SecModule {}