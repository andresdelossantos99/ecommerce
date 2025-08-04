import { Controller, Get, Param, ParseUUIDPipe } from '@nestjs/common';
import { ProductService } from './products.service';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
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
  @Get('seeder')
  create() {
    return this.productService.create();
  }
  @ApiOperation({ summary: 'Get Product By Id' })
  @ApiResponse({ status: 201, description: 'Product:' })
  @ApiBearerAuth()
  @Get(':id')
  getProductById(@Param('id', ParseUUIDPipe) id: string) {
    return this.productService.getProduct(id);
  }
}
