import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString, Length, Min } from 'class-validator';

export class UpdateProductDto {
  @ApiProperty({
    description: 'Product Name',
    example: 'Motorola edge 50',
  })
  @IsNotEmpty()
  @IsString()
  @Length(2, 100)
  name: string;
  @ApiProperty({
    description: 'Product description',
    example: 'the best phone in the market',
  })
  @IsNotEmpty()
  @IsString()
  @Length(5, 500)
  description: string;
  @ApiProperty({
    description: 'Product price',
    example: 550,
  })
  @IsNotEmpty()
  @IsNumber()
  @Min(0)
  price: number;
  @ApiProperty({
    description: 'Product stock',
    example: '11',
  })
  @IsNotEmpty()
  @IsNumber()
  @Min(0)
  stock: number;
  @ApiProperty({
    description: 'Product image',
    example: 'www.example.jpg',
  })
  @IsNotEmpty()
  @IsString()
  imgUrl: string;
}
export class ProductResponseDto extends UpdateProductDto {
  @ApiProperty()
  id: string;
}
