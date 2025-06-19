import { Injectable } from '@nestjs/common';
import { Users } from './Entyties/users.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(Users)
    private readonly usersRepository: Repository<Users>,
  ) {}
  async getUsers(page: number, limit: number): Promise<Users[]> {
    let users = await this.usersRepository.find();
    const start = (page - 1) * limit;
    const end = start + limit;
    users = users.slice(start, end);
    return users;
  }
  async getUserById(id: string) {
    return this.usersRepository.findOne({ where: { id } });
  }
}
