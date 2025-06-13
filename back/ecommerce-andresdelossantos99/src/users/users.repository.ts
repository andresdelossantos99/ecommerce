// import { Injectable } from '@nestjs/common';
// import { CreateUserDto } from './Dtos/CreateUserDto';

// export interface User extends CreateUserDto {
//   id: number;
//   password: string;
// }

// @Injectable()
// export class UserRepository {
//   findByEmail(email: string) {
//     return this.users.find((user) => user.email === email);
//   }
//   private users = [
//     {
//       id: 1,
//       email: 'andres@gmail.com',
//       password: 'andres123',
//       name: 'andres',
//       address: 'calle64',
//       phone: 2213501398,
//       country: 'Argentina',
//       city: 'LP',
//     },
//     {
//       id: 2,
//       email: 'carli@gmail.com',
//       name: 'carli',
//       password: 'carli123',
//       address: 'calle64y12',
//       phone: 2213501399,
//       country: 'Argentina',
//       city: 'La Plata',
//     },
//     {
//       id: 3,
//       email: 'bart@gmail.com',
//       name: 'bart',
//       password: 'bart123',
//       address: 'carrera 6',
//       phone: 2213501300,
//       country: 'Colombia',
//       city: 'Bogota',
//     },
//     {
//       id: 4,
//       email: 'pollo@gmail.com',
//       name: 'pollo',
//       password: 'pollo123',
//       address: 'alitas y muslo',
//       phone: 2213501311,
//       country: 'gallinero',
//       city: 'corral',
//     },
//     {
//       id: 5,
//       email: 'mariano@gmail.com',
//       name: 'mariano',
//       password: 'mariano123',
//       address: 'calle falsa 123',
//       phone: 2213501900,
//       country: 'Bolivia',
//       city: 'La Paz',
//     },
//   ];
//   getUsers(): User[] {
//     return this.users;
//   }
//   getPaginatedUsers(
//     page: number = 1,
//     limit: number = 5,
//   ): Omit<User, 'password'>[] {
//     const startIndex = (page - 1) * limit;
//     const endIndex = startIndex + limit;
//     return this.users
//       .slice(startIndex, endIndex) // eslint-disable-next-line @typescript-eslint/no-unused-vars
//       .map(({ password, ...rest }) => rest);
//   }
//   findOneBy(id: number) {
//     const user = this.users.find((user) => user.id === id);
//     if (!user) return null; // eslint-disable-next-line @typescript-eslint/no-unused-vars
//     const { password, ...rest } = user;
//     return rest;
//   }

//   async updateUserById(id: number, updateData: Partial<CreateUserDto>) {
//     const userIndex = this.users.findIndex((user) => user.id === id);
//     if (userIndex === -1) return null;

//     this.users[userIndex] = { ...this.users[userIndex], ...updateData };
//     return Promise.resolve(this.users[userIndex]);
//   }
//   async deleteUserById(id: number) {
//     const user = this.users.find((u) => u.id === id);
//     if (!user) return Promise.resolve(null);

//     this.users = this.users.filter((u) => u.id !== id);
//     return {
//       id: user.id,
//       message: `The user with the id: ${user.id} was successfully deleted..`,
//     };
//   }
//   createUser(user: Omit<CreateUserDto, 'id'>) {
//     const id = this.users.length + 1;
//     this.users = [...this.users, { id, ...user }];
//     return { ...user, id };
//   }
// }
