import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateUserDto, LoginUserDto } from 'src/users/Dtos/CreateUserDto';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('signin')
  @ApiOperation({ summary: 'Login' })
  @ApiResponse({ status: 200, description: 'JWT generated successfully' })
  signIn(@Body() credentials: LoginUserDto) {
    return this.authService.signIn(credentials);
  }
  @Post('signup')
  @ApiOperation({ summary: 'Register new user' })
  @ApiResponse({ status: 201, description: 'User created successfully' })
  createUser(@Body() user: CreateUserDto) {
    return this.authService.createUser(user);
  }
}
