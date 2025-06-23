import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Users } from 'src/users/Entyties/users.entity';
import { Products } from 'src/products/entities/products.entity';
import { Orders } from './order.entity';
import { OrderDetails } from './orderDetail.entity';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Users)
    private readonly usersrRepository: Repository<Users>,
    @InjectRepository(Orders)
    private ordersRepository: Repository<Orders>,
    @InjectRepository(Products)
    private productsRepository: Repository<Products>,
    @InjectRepository(OrderDetails)
    private orderDetailsRepository: Repository<OrderDetails>,
  ) {}

  async create(userId: string, products: Partial<Products>[]) {
    const user: Users | null = await this.usersrRepository.findOneBy({
      id: userId,
    });
    if (!user) {
      throw new NotFoundException('The user does not exist');
    }

    const order = new Orders();
    order.user = user;
    order.date = new Date();
    const newOrder = await this.ordersRepository.save(order);

    let total = 0;

    const productArray: Products[] = await Promise.all(
      products.map(async (element) => {
        if (!element?.id) {
          throw new BadRequestException('Each product must have an id');
        }
        const product: Products | null =
          await this.productsRepository.findOneBy({
            id: element?.id,
          });
        if (!product) {
          throw new NotFoundException('There are no products');
        }
        if (product.stock <= 0) {
          throw new BadRequestException(`Product ${product.name} has no stock`);
        }
        total += Number(product.price);
        await this.productsRepository.update(
          { id: product.id },
          { stock: product.stock - 1 },
        );
        return product;
      }),
    );
    const orderDetail = new OrderDetails();
    orderDetail.order = newOrder;
    orderDetail.price = Number(total.toFixed(2));
    orderDetail.products = productArray;

    await this.orderDetailsRepository.save(orderDetail);

    return {
      id: newOrder.id,
      date: newOrder.date,
      price: Number(orderDetail.price),
      products: productArray,
    };
  }
  async getOrder(id: string) {
    const order: Orders | null = await this.ordersRepository.findOne({
      where: { id },
      relations: {
        orderDetail: {
          products: true,
        },
      },
    });
    if (!order) {
      throw new NotFoundException('Order Not Found');
    }
    return {
      id: order.id,
      date: order.date,
      price: Number(order.orderDetail.price),
      products: order.orderDetail.products,
    };
  }
  async getOrdersByUser(userId: string) {
    const orders = await this.ordersRepository.find({
      where: { user: { id: userId } },
      relations: {
        orderDetail: {
          products: true,
        },
      },
    });

    if (!orders.length) {
      throw new NotFoundException('This user has no orders');
    }
    return orders.map((order) => ({
      id: order.id,
      date: order.date,
      price: Number(order.orderDetail.price),
      products: order.orderDetail.products,
    }));
  }
}
