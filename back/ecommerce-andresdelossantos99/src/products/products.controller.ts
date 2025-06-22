import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Put,
  UseGuards,
} from '@nestjs/common';
import { ProductService } from './products.service';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { RolesGuard } from 'src/auth/Dtos/role.guard';
import { Roles } from 'src/decorators/role.decorator';
import { Role } from 'src/roles.enum';
import { AuthGuard } from 'src/auth/auth.guard';
import { UpdateProductDto } from './Dtos/UpdateProductDto';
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
  @ApiBearerAuth()
  @Roles(Role.Admin)
  @UseGuards(AuthGuard, RolesGuard)
  @Get('seeder')
  create() {
    return this.productService.create();
  }
  @ApiOperation({ summary: 'Update product by ID' })
  @ApiResponse({ status: 200, description: 'Product updated' })
  @ApiResponse({ status: 404, description: 'Product not found' })
  @ApiBearerAuth()
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(Role.Admin)
  @Put(':id')
  updateProduct(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateProductDto: UpdateProductDto,
  ) {
    return this.productService.update(id, updateProductDto);
  }
}
