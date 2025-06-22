import { Module } from '@nestjs/common';
import { ProductService } from './products.service';
import { ProductController } from './products.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Categories } from 'src/categories/category.entity';
import { Products } from './entities/products.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Categories, Products])],
  providers: [ProductService],
  controllers: [ProductController],
})
export class ProductsModule {}
