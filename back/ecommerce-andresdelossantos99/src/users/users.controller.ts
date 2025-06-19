import {
  Controller,
  Get,
  Body,
  UseGuards,
  Query,
  Param,
  ParseUUIDPipe,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { AuthGuard } from 'src/auth/auth.guard';
import { Roles } from 'src/decorators/role.decorator';
import { Role } from 'src/roles.enum';
import { RolesGuard } from 'src/auth/Dtos/role.guard';
import { ApiBearerAuth } from '@nestjs/swagger';
@UseGuards(AuthGuard)
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}
  @ApiBearerAuth()
  @Get()
  @Roles(Role.Admin)
  @UseGuards(RolesGuard)
  getUsers(@Query('page') page: string, @Query('limit') limit: string) {
    const pageNumber = page ? +page : 1;
    const limitNumber = limit ? +limit : 5;

    return this.usersService.getUsers(pageNumber, limitNumber);
  }
  @ApiBearerAuth()
  @Get(':id')
  getUserById(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.usersService.getUserById(id);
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
  // @ApiBearerAuth()
  // @Delete(':id')
  //@Roles(Role.Admin)
  // @UseGuards(AuthGuard, RolesGuard)
  // async deleteUser(@Param('id') id: string) {
  //   const result = await this.usersService.deleteUserById(Number(id));
  //   if (!result) return { message: 'User not found' };
  //   return result;
  // }
}
