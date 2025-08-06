import Docxtemplater from 'docxtemplater';
import PizZip from 'pizzip';

// Nếu bạn muốn sử dụng HTML hoặc biểu thức trong tương lai:
// import HTMLModule from 'docxtemplater-html-module';
// import expressionParser from 'docxtemplater/expressions.js';

export async function replacePlaceholdersInTemplate(
  buffer: Buffer | string,
  data: Record<string, any>,
): Promise<Buffer> {
  // Khởi tạo file zip từ buffer .docx
  const zip = new PizZip(buffer);

  // Nếu cần xử lý HTML, có thể thêm HTMLModule tại đây
  // const htmlModule = new HTMLModule();

  const doc = new Docxtemplater(zip, {
    // parser: expressionParser,
    paragraphLoop: true,
    linebreaks: true,
    // modules: [htmlModule],
  });

  // Gán data vào template
  // doc.setData(data);

  try {
    doc.render(data); // hoặc doc.renderAsync() nếu bạn dùng async
  } catch (error) {
    console.error('Error rendering docx:', error);
    throw error;
  }

  // Xuất kết quả ra Buffer
  return doc.getZip().generate({ type: 'nodebuffer' });
}
