import {
  Column,
  Entity,
  ManyToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
  Unique,
} from 'typeorm';
import { OrderDetails } from 'src/orders/orderDetail.entity';
import { Categories } from 'src/categories/category.entity';

@Entity('products')
@Unique(['name'])
export class Products {
  @PrimaryGeneratedColumn('uuid')
  id: string;
  @Column({ type: 'varchar', length: 50, nullable: false })
  name: string;
  @Column({ type: 'text', nullable: false })
  description: string;
  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: false })
  price: number;
  @Column({ type: 'int', nullable: false })
  stock: number;
  @Column({ type: 'text', default: 'No Image' })
  imgUrl?: string;

  @ManyToOne(() => Categories, (category) => category.product)
  category: Categories;

  @ManyToMany(() => OrderDetails, (orderDetail) => orderDetail.products)
  orderDetails: OrderDetails[];
}
