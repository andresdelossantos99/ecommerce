import { Controller, Get } from '@nestjs/common';
import { ProductService } from './products.service';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
@ApiTags('products')
@Controller('products')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @ApiOperation({ summary: 'Get all products' })
  @ApiResponse({ status: 200, description: 'Product list' })
  @Get()
  findAll() {
    return this.productService.findAll();
  }
  @ApiOperation({ summary: 'Preload products from JSON' })
  @ApiResponse({ status: 201, description: 'Preloaded products' })
  @ApiResponse({ status: 403, description: 'Forbidden. Only admin alowed' })
  @Get('seeder')
  create() {
    return this.productService.create();
  }
}
