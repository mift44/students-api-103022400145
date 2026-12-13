import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { AiService } from './ai.service';
import { ParseStudentDto } from './dto/parse-student.dto';
import { AiEndpointKeyGuard } from './guards/ai-endpoint-key.guard';

@Controller('ai')
@UseGuards(AiEndpointKeyGuard)
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('parse-student')
  parseStudent(@Body() body: ParseStudentDto) {
    return this.aiService.parseStudent(body.description);
  }
}
