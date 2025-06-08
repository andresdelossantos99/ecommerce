import {
  Column,
  Entity,
  ManyToMany,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Order } from './order.entity';
import { Product } from 'src/products/entities/products.entity';

@Entity({ name: 'orderdetail' })
export class OrderDetail {
  @PrimaryGeneratedColumn('uuid')
  id: string;
  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: false })
  price: number;
  @OneToOne(() => Order, (order) => order.orderDetail)
  order: Order;
  @ManyToMany(() => Product, (product) => product.orderDetails)
  product: Product[];
}
