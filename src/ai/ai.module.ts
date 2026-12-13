import { Module } from '@nestjs/common';
import { AiController } from './ai.controller';
import { AiService } from './ai.service';
import { AiEndpointKeyGuard } from './guards/ai-endpoint-key.guard';

@Module({
  controllers: [AiController],
  providers: [AiService, AiEndpointKeyGuard],
})
export class AiModule {}
