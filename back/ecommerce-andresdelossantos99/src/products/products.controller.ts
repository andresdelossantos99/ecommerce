import { Controller, Get } from '@nestjs/common';
import { ProductService } from './products.service';
// import { CreateProductDto } from './Dtos/CreateProductDto';
// import { AuthGuard } from 'src/auth/auth.guard';

@Controller('products')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Get('seeder')
  create() {
    return this.productService.create();
  }
  @Get()
  findAll() {
    return this.productService.findAll();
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
