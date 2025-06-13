import { Controller, Get, Post, Body, UseGuards, Query } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './Dtos/CreateUserDto';
import { AuthGuard } from 'src/auth/auth.guard';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}
  @Get()
  @UseGuards(AuthGuard)
  getUsers(@Query('page') page: string, @Query('limit') limit: string) {
    const pageNumber = page ? +page : 1;
    const limitNumber = limit ? +limit : 5;

    return this.usersService.getUsers(pageNumber, limitNumber);
  }
  // @Get(':id')
  // @UseGuards(AuthGuard)
  // getUserById(@Param('id') id: string) {
  //   return this.usersService.getUserById(Number(id));
  // }
  @Post()
  createUser(@Body() user: CreateUserDto) {
    return this.usersService.createUser(user);
  }
  // @Put(':id')
  // @UseGuards(AuthGuard)
  // async updateUserById(
  //   @Param('id') id: string,
  //   @Body() updateData: Partial<CreateUserDto>,
  // ) {
  //   const updateUser = await this.usersService.updateUserById(
  //     Number(id),
  //     updateData,
  //   );
  //   if (!updateUser) {
  //     return { messsage: 'Usuario no encontrado' };
  //   }
  //   return { id: updateUser.id };
  // }
  // @Delete(':id')
  // @UseGuards(AuthGuard)
  // async deleteUser(@Param('id') id: string) {
  //   const result = await this.usersService.deleteUserById(Number(id));
  //   if (!result) return { message: 'User not found' };
  //   return result;
  // }
}
