import { IsUUID, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class OrderProductDto {
  @ApiProperty({
    description: 'Product ID (UUID)',
    example: 'a3fbc4b2-93dc-4b56-90a3-2f4efcf340f6',
  })
  @IsUUID()
  @IsNotEmpty()
  id: string;
}
