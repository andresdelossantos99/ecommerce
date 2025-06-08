import { Injectable } from '@nestjs/common';
import { UserRepository } from 'src/users/users.repository';
import { SigninDto } from './Dtos/signin';

@Injectable()
export class AuthService {
  constructor(private userRepository: UserRepository) {}

  signin(SigninDto: SigninDto) {
    const { email, password } = SigninDto;

    if (
      !email ||
      !password ||
      typeof email !== 'string' ||
      typeof password !== 'string'
    ) {
      return { message: 'Email o password incorrectos' };
    }
    const user = this.userRepository.findByEmail(email);
    if (!user || user.password !== password) {
      return { message: 'Email o password incorrectos' };
    }
    return { message: `Bienvenido ${user.name}` };
  }
  getAuths() {
    return 'Get all Auths';
  }
}
