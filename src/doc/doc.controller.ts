import { Controller, Post, Body, BadRequestException } from '@nestjs/common';
import { DocService } from './doc.service';
import { ApiExtraModels, ApiResponse, ApiTags } from '@nestjs/swagger';
import {
  AwardDto,
  GenerateDocDto,
  LeaveRequestDto,
  MyType,
} from './dto/index.dto';

@Controller('doc')
@ApiTags('docx')
@ApiExtraModels(AwardDto, LeaveRequestDto)
export class DocController {
  constructor(private readonly docService: DocService) {}

  @Post('generate-file')
  @ApiResponse({
    status: 201,
    description: 'File gen successfully.',
  })
  async generateDocFile(@Body() body: GenerateDocDto) {
    const validTypes: MyType[] = [MyType.AWARD, MyType.LEAVE];

    if (!validTypes.includes(body.type)) {
      throw new BadRequestException('Invalid type');
    }

    if (!body.data) {
      throw new BadRequestException('Missing data');
    }

    const filePath = await this.docService.generateDoc(body);
    return { filePath };
  }
}
