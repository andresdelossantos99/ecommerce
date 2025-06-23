import { ApiProperty } from '@nestjs/swagger';
import { ProductResponseDto } from 'src/products/Dtos/UpdateProductDto';

export class OrderResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  date: Date;

  @ApiProperty()
  price: number;

  @ApiProperty({ type: [ProductResponseDto] })
  products: ProductResponseDto[];
}
