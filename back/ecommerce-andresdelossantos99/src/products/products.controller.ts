import { Controller, Get } from '@nestjs/common';
import { ProductService } from './products.service';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
// import { CreateProductDto } from './Dtos/CreateProductDto';
// import { AuthGuard } from 'src/auth/auth.guard';
@ApiTags('products')
@Controller('products')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Get()
  @ApiOperation({ summary: 'Get all products' })
  @ApiResponse({ status: 200, description: 'Product list' })
  findAll() {
    return this.productService.findAll();
  }
  @Get('seeder')
  @ApiOperation({ summary: 'Preload products from JSON' })
  @ApiResponse({ status: 201, description: 'Preloaded products' })
  create() {
    return this.productService.create();
  }
  // @Get()
  // getProducts(@Query('page') page: string, @Query('limit') limit: string) {
  //   const pageNumber = page ? +page : 1;
  //   const limitNumber = limit ? +limit : 5;

  //   return this.productService.getProducts(pageNumber, limitNumber);
  // }
  // @Get(':id')
  // getProductsById(@Param('id') id: string) {
  //   return this.productService.getProductById(Number(id));
  // }
  // @Post()
  // @UseGuards(AuthGuard)
  // createProduct(@Body() product: CreateProductDto) {
  //   return this.productService.createProduct(product);
  // }
  // @Put(':id')
  // @UseGuards(AuthGuard)
  // async updateProductrById(
  //   @Param('id') id: string,
  //   @Body() updateData: Partial<CreateProductDto>,
  // ) {
  //   const updateProduct = await this.productService.updateProductById(
  //     Number(id),
  //     updateData,
  //   );
  //   if (!updateProduct) {
  //     return { message: 'Product not found' };
  //   }
  //   return { id: updateProduct.id };
  // }
  // @Delete(':id')
  // @UseGuards(AuthGuard)
  // async deleteProduct(@Param('id') id: string) {
  //   const result = await this.productService.deleteProductById(Number(id));
  //   if (!result) return { message: 'Product not found' };
  //   return result;
  // }
}
