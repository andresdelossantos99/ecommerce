import { Injectable } from '@nestjs/common';
import { UserRepository, User } from './users.repository';
import { CreateUserDto } from './Dtos/CreateUserDto';

@Injectable()
export class UsersService {
  constructor(private usersRepository: UserRepository) {}

  getUsers(page?: number, limit?: number): Omit<User, 'password'>[] {
    return this.usersRepository.getPaginatedUsers(page, limit);
  }

  getUserById(id: number) {
    return this.usersRepository.findOneBy(id);
  }
  updateUserById(id: number, updateData: Partial<CreateUserDto>) {
    return this.usersRepository.updateUserById(id, updateData);
  }

  deleteUserById(id: number) {
    return this.usersRepository.deleteUserById(id);
  }
  createUser(user: CreateUserDto) {
    return this.usersRepository.createUser(user);
  }
}
