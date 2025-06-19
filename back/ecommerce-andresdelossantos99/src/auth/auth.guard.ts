import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';
import { Observable } from 'rxjs';
import { Role } from 'src/roles.enum';

// Extend Express Request interface to include 'user'
declare module 'express' {
  export interface Request {
    user?: any;
  }
}
@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly jwtService: JwtService) {}
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const request: Request = context.switchToHttp().getRequest();

    const authorization = request.headers.authorization;

    if (!authorization) return false;

    const token = authorization.split(' ')[1];

    if (!token) return false;

    const secret = process.env.JWT_SECRET;

    try {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      const user = this.jwtService.verify(token, { secret });

      if (user.isAdmin) {
        user.roles = [Role.Admin];
      } else {
        user.roles = [Role.User];
      }

      user.exp = new Date(user.exp * 1000);
      user.iat = new Date(user.iat * 1000);

      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      request.user = user;

      console.log(user);
      return true;
    } catch (error) {
      console.log(error);
      return false;
    }
  }
}
