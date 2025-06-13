import { Module } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { OrdersController } from './orders.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Products } from 'src/products/entities/products.entity';
import { Users } from 'src/users/Entyties/users.entity';
import { Orders } from './order.entity';
import { OrderDetails } from './orderDetail.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Products, Users, OrderDetails, Orders])],
  controllers: [OrdersController],
  providers: [OrdersService],
})
export class OrdersModule {}
