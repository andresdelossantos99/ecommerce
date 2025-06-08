import {
  Column,
  Entity,
  JoinTable,
  ManyToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { v4 as uuid } from 'uuid';
import { OrderDetail } from 'src/orders/orderDetail.entity';
import { Category } from 'src/categories/category.entity';
@Entity({
  name: 'products',
})
export class Product {
  @PrimaryGeneratedColumn('uuid')
  id: string = uuid();
  @Column({ type: 'varchar', length: 50, nullable: false })
  name: string;
  @Column({ type: 'text', nullable: false })
  description: string;
  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: false })
  price: number;
  @Column({ type: 'int', nullable: false })
  stock: number;
  @Column({ type: 'varchar', default: 'https://example.com/default-image.png' })
  imgUrl: string;

  @ManyToOne(() => Category, (category) => category.product)
  category: Category;

  @ManyToMany(() => OrderDetail, (orderDetail) => orderDetail.product)
  @JoinTable()
  orderDetails: OrderDetail[];
}
