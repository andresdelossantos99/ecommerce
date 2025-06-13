import { Controller, Post, Body } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dtos/create-order.dto';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  create(@Body() CreateOrderDto: CreateOrderDto) {
    const { userId, products } = CreateOrderDto;
    return this.ordersService.create(userId, products);
  }
}
