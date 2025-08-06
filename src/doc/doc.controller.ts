import { Controller, Post, Body, BadRequestException } from '@nestjs/common';
import { DocService } from './doc.service';

type MyType = 'ward' | 'leave';

interface ParamGenFile {
  type: MyType;
  data: Record<string, any>;
}

@Controller('doc')
export class DocController {
  constructor(private readonly docService: DocService) {}

  @Post('generate-file')
  async generateDocFile(@Body() body: ParamGenFile) {
    const validTypes: MyType[] = ['ward', 'leave'];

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
