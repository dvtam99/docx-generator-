import { ApiProperty, getSchemaPath } from '@nestjs/swagger';

export class AwardDto {
  @ApiProperty({ example: 'Công ty TNHH ABC' })
  company_fullname: string;

  @ApiProperty({ example: 'ABC' })
  company_shortname: string;

  @ApiProperty({ example: '123' })
  numb_doc: string;

  @ApiProperty({ example: '456' })
  numb_qd: string;

  @ApiProperty({ example: 'Phòng Phát triển Sản phẩm' })
  team_name: string;

  @ApiProperty({
    example: 'Khen thưởng tập thể vì thành tích xuất sắc trong năm 2025',
  })
  qdinh_summary: string;

  @ApiProperty({ example: '5.000.000 VNĐ' })
  praise_amount: string;

  @ApiProperty({ example: 'Năm triệu đồng chẵn' })
  praise_amount_in_w: string;

  @ApiProperty({ example: 'Thành viên Phòng phát triển Sản Phẩm' })
  note: string;
}

export class LeaveRequestDto {
  @ApiProperty({ example: 'Công ty TNHH ABC' })
  companyName: string;

  @ApiProperty({ example: 'Nguyễn Văn A' })
  employeeName: string;

  @ApiProperty({ example: '0987654321' })
  employeePhone: string;

  @ApiProperty({ example: 'Kỹ sư phần mềm' })
  position: string;

  @ApiProperty({ example: 'Phòng Phát triển Sản phẩm' })
  department: string;

  @ApiProperty({ example: '07/08/2025' })
  fromDate: string;

  @ApiProperty({ example: '09/08/2025' })
  toDate: string;

  @ApiProperty({ example: 'Việc gia đình' })
  reason: string;

  @ApiProperty({ example: 'Trần Thị B' })
  backupPerson: string;

  @ApiProperty({ example: '06/08/2025' })
  submitDate: string;

  @ApiProperty({ example: 'Nguyễn Văn C' })
  leaderName: string;

  @ApiProperty({ example: 'Hà Nội' })
  place: string;
}

export enum MyType {
  AWARD = 'award',
  LEAVE = 'leave',
}

export class GenerateDocDto {
  @ApiProperty({
    enum: MyType,
    description: 'Loại tài liệu cần tạo (award hoặc leave)',
  })
  type: MyType;

  @ApiProperty({
    oneOf: [
      { $ref: getSchemaPath(AwardDto) },
      { $ref: getSchemaPath(LeaveRequestDto) },
    ],
    description:
      'Kiểu dữ liệu tùy theo type: nếu "award" thì truyền AwardDto, nếu "leave" thì truyền LeaveRequestDto',
  })
  data: AwardDto | LeaveRequestDto;
}
