import { Injectable } from '@nestjs/common';

@Injectable()
export class UserRepository {
  private users = [
    {
      id: 1,
      email: 'andres@gmail.com',
      name: 'andres',
      password: 'andres123',
      address: 'calle64',
      phone: 2213501398,
      country: 'Argentina',
      city: 'LP',
    },
    {
      id: 2,
      email: 'carli@gmail.com',
      name: 'carli',
      password: 'carli123',
      address: 'calle64y12',
      phone: 2213501399,
      country: 'Argentina',
      city: 'La Plata',
    },
  ];
  async getUsers() {
    return Promise.resolve(this.users);
  }
}
