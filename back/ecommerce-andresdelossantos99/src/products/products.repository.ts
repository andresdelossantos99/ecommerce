import { Injectable } from '@nestjs/common';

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
  ];
  async getProduct() {
    return Promise.resolve(this.products);
  }
}
