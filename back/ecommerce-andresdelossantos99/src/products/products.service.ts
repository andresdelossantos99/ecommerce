import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Products } from './entities/products.entity';
import { Repository } from 'typeorm';
import * as data from '../data.json';
import { Categories } from 'src/categories/category.entity';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Products)
    private readonly productsRepository: Repository<Products>,
    @InjectRepository(Categories)
    private readonly categoriesRepository: Repository<Categories>,
  ) {}
  async create(): Promise<string> {
    const categories: Categories[] = await this.categoriesRepository.find();

    const products: Products[] = data.map((element) => {
      const category: Categories | undefined = categories.find(
        (category) => element.category === category.name,
      );
      const newProduct = new Products();
      newProduct.name = element.name;
      newProduct.description = element.description;
      newProduct.price = element.price;
      newProduct.imgUrl = element?.img;
      newProduct.stock = element.stock;
      newProduct.category = category!;

      return newProduct;
    });

    await this.productsRepository.upsert(products, ['name']);

    return 'Products Added';
  }
  async findAll(): Promise<Products[]> {
    return this.productsRepository.find();
  }
  // getProducts(page?: number, limit?: number): Product[] {
  //   return this.productsRepository.getPaginatedProducts(page, limit);
  // }
}

// getProductById(id: number) {
//   return this.productsRepository.findOneBy(id);
// }
// updateProductById(id: number, updateData: Partial<CreateProductDto>) {
//   return this.productsRepository.updateProductById(id, updateData);
// }
// deleteProductById(id: number) {
//   return this.productsRepository.deleteProductById(id);
// }
// createProduct(product: CreateProductDto) {
//   return this.productsRepository.createProduct(product);
// //}
