import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateUserDto, LoginUserDto } from 'src/users/Dtos/CreateUserDto';
import { Users } from 'src/users/Entyties/users.entity';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(Users)
    private readonly usersRepository: Repository<Users>,
    private readonly jwtService: JwtService,
  ) {}
  async signIn(credentials: LoginUserDto) {
    const findUser: Users | null = await this.usersRepository.findOneBy({
      email: credentials.email,
    });
    if (!findUser) throw new BadRequestException('Bad Credentials');

    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const passwordMatch = await bcrypt.compare(
      credentials.password,
      findUser.password,
    );
    if (!passwordMatch) throw new BadRequestException('Bad Credentials');
    const payload = {
      id: findUser.id,
      email: findUser.email,
      isAdmin: findUser.isAdmin,
    };

    const token = this.jwtService.sign(payload);
    return token;
  }
  async createUser(user: CreateUserDto) {
    const findUser = await this.usersRepository.findOneBy({
      email: user.email,
    });
    if (findUser) {
      throw new BadRequestException('user already registered previously');
    }

    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const hashedPassword = await bcrypt.hash(user.password, 10);

    const newUser = await this.usersRepository.save({
      ...user,
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      password: hashedPassword,
    });
    // eslint-disable-next-line @typescript-eslint/no-unused-vars, @typescript-eslint/no-unsafe-assignment
    const { password, ...userWithoutPassword } = newUser;
    return userWithoutPassword;
  }
}
