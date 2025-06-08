import { Injectable } from '@nestjs/common';
import { CreateProductDto } from './Dtos/CreateProductDto';

export interface Product extends CreateProductDto {
  id: number;
}

@Injectable()
export class ProductsRepository {
  private products = [
    {
      id: 1,
      name: 'Producto',
      description: 'el producto es asi',
      price: 100,
      stock: true,
      imgUrl: 'www.urlimage.com',
    },
    {
      id: 2,
      name: 'Producto2',
      description: 'el producto 2 es asi',
      price: 120,
      stock: true,
      imgUrl: 'www.urlimage2.com',
    },
    {
      id: 3,
      name: 'Producto3',
      description: 'el producto 3 es asi',
      price: 320,
      stock: true,
      imgUrl: 'www.urlimage3.com',
    },
    {
      id: 4,
      name: 'Producto4',
      description: 'el producto 4 es asi',
      price: 420,
      stock: true,
      imgUrl: 'www.urlimage4.com',
    },
    {
      id: 5,
      name: 'Producto5',
      description: 'el producto 5 es asi',
      price: 520,
      stock: true,
      imgUrl: 'www.urlimage5.com',
    },
  ];
  getProducts(): Product[] {
    return this.products;
  }
  getPaginatedProducts(page: number = 1, limit: number = 5): Product[] {
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    return this.products.slice(startIndex, endIndex);
  }
  async findOneBy(id: number) {
    return Promise.resolve(this.products.find((product) => product.id === id));
  }
  async updateProductById(id: number, updateData: Partial<CreateProductDto>) {
    const productIndex = this.products.findIndex(
      (product) => product.id === id,
    );
    if (productIndex === -1) return null;
    this.products[productIndex] = {
      ...this.products[productIndex],
      ...updateData,
    };
    return Promise.resolve(this.products[productIndex]);
  }
  async deleteProductById(id: number) {
    const product = this.products.find((p) => p.id === id);
    if (!product) return Promise.resolve(null);
    this.products = this.products.filter((p) => p.id !== id);
    return {
      id: product.id,
      message: `The product with the id: ${product.id} was successfully deleted`,
    };
  }
  createProduct(product: Omit<CreateProductDto, 'id'>) {
    const id = this.products.length + 1;
    this.products = [...this.products, { id, ...product }];
    return { ...product, id };
  }
}
