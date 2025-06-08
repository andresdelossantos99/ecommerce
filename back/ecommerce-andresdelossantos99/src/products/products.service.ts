import { Injectable } from '@nestjs/common';
import { ProductsRepository, Product } from './products.repository';
import { CreateProductDto } from './Dtos/CreateProductDto';

@Injectable()
export class ProductService {
  constructor(private productsRepository: ProductsRepository) {}
  getProducts(page?: number, limit?: number): Product[] {
    return this.productsRepository.getPaginatedProducts(page, limit);
  }

  getProductById(id: number) {
    return this.productsRepository.findOneBy(id);
  }
  updateProductById(id: number, updateData: Partial<CreateProductDto>) {
    return this.productsRepository.updateProductById(id, updateData);
  }
  deleteProductById(id: number) {
    return this.productsRepository.deleteProductById(id);
  }
  createProduct(product: CreateProductDto) {
    return this.productsRepository.createProduct(product);
  }
}
