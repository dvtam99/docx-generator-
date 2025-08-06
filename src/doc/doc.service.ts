import { Injectable } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import { replacePlaceholdersInTemplate } from './utils/docx-utils';

@Injectable()
export class DocService {
  async generateDoc(data: Record<string, any>): Promise<string> {
    const templateName = (data.type || 'ward') + '-template.docx';
    const templatePath = path.join(process.cwd(), 'templates', templateName);

    const templateContent = fs.readFileSync(templatePath);
    console.log(templatePath, data);
    const finalBuffer = await replacePlaceholdersInTemplate(
      templateContent,
      data.data,
    );

    // Tạo thư mục nếu chưa có
    const outputDir = path.join(process.cwd(), 'generated-docs');
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir);
    }

    const filename = `${data.type || 'ward'}-${Date.now()}.docx`;
    const outputPath = path.join(outputDir, filename);

    // Ghi buffer ra file .docx
    fs.writeFileSync(outputPath, finalBuffer);

    return outputPath;
  }
}
