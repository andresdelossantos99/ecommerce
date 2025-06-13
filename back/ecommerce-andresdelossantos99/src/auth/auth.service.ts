import { Injectable } from '@nestjs/common';
import { SigninDto } from './Dtos/signin';
import { Users } from 'src/users/Entyties/users.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(Users)
    private readonly userRepository: Repository<Users>,
  ) {}
  async signin(signinDto: SigninDto) {
    const { email, password } = signinDto;

    if (
      !email ||
      !password ||
      typeof email !== 'string' ||
      typeof password !== 'string'
    ) {
      return { message: 'Email o password incorrectos' };
    }
    const user = await this.userRepository.findOneBy({ email });
    if (!user || user.password !== password) {
      return { message: 'Email o password incorrectos' };
    }
    return { message: `Bienvenido ${user.name}` };
  }
  getAuths() {
    return 'Get all Auths';
  }
}
