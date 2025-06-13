import { Products } from 'src/products/entities/products.entity';

export class CreateOrderDto {
  userId: string;
  products: Partial<Products[]>;
}
