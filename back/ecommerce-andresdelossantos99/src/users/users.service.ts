import { Injectable } from '@nestjs/common';
import { Users } from './Entyties/users.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateUserDto } from './Dtos/CreateUserDto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(Users)
    private readonly usersRepository: Repository<Users>,
  ) {}
  async getUsers(page: number, limit: number): Promise<Users[]> {
    let users = await this.usersRepository.find();
    const start = (page - 1) * limit;
    const end = start * limit;
    users = users.slice(start, end);
    return users;
  }

  // getUserById(id: number) {
  //   return this.usersRepository.findOneBy{ id };
  // }
  // updateUserById(id: number, updateData: Partial<CreateUserDto>) {
  //   return this.usersRepository.updateUserById(id, updateData);
  // }

  // deleteUserById(id: number) {
  //   return this.usersRepository.deleteUserById(id);
  // }
  async createUser(user: CreateUserDto) {
    const findUser = await this.usersRepository.findOneBy({
      email: user.email,
    });
    if (findUser) {
      return 'El usuario ya existe';
    }
    const newUser = this.usersRepository.create(user);
    return this.usersRepository.save(newUser);
  }
}
