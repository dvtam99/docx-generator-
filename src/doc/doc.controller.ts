import {
  BadRequestException,
  Body,
  Controller,
  NotFoundException,
  Post,
  Res,
} from '@nestjs/common';
import { ApiExtraModels, ApiResponse, ApiTags } from '@nestjs/swagger';
import type { Response } from 'express';
import * as fs from 'fs';
import { DocService } from './doc.service';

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
  async generateDocFile(@Body() body: GenerateDocDto, @Res() res: Response) {
    const validTypes: MyType[] = [MyType.AWARD, MyType.LEAVE];

    if (!validTypes.includes(body.type)) {
      throw new BadRequestException('Invalid type');
    }

    if (!body.data) {
      throw new BadRequestException('Missing data');
    }

    const filePath = await this.docService.generateDoc(body);
    // return { filePath };
    if (!fs.existsSync(filePath)) {
      throw new NotFoundException('File not found');
    }

    return res.download(filePath);
  }
}
