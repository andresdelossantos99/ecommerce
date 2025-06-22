import {
  Controller,
  Get,
  Body,
  UseGuards,
  Query,
  Param,
  ForbiddenException,
  ParseUUIDPipe,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { AuthGuard } from 'src/auth/auth.guard';
import { Roles } from 'src/decorators/role.decorator';
import { Role } from 'src/roles.enum';
import { RolesGuard } from 'src/auth/Dtos/role.guard';
import { ApiBearerAuth } from '@nestjs/swagger';
import { JwtPayload } from 'src/auth/jwt-payload.interface';
import { User } from 'src/decorators/user.decorator';
@UseGuards(AuthGuard)
@ApiBearerAuth()
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @UseGuards(AuthGuard, RolesGuard)
  @Roles(Role.Admin)
  @Get()
  getUsers(@Query('page') page: string, @Query('limit') limit: string) {
    const pageNumber = page ? +page : 1;
    const limitNumber = limit ? +limit : 5;

    return this.usersService.getUsers(pageNumber, limitNumber);
  }
  @UseGuards(AuthGuard)
  @Get(':id')
  getUserById(
    @Param('id', ParseUUIDPipe) id: string,
    @User() user: JwtPayload,
  ) {
    if (user.roles.includes(Role.Admin) || user.id === id) {
      return this.usersService.getUserById(id);
    }
    throw new ForbiddenException('You can only access your own profile');
  }
}
