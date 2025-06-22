import { Role } from 'src/roles.enum';

export interface JwtPayload {
  id: string;
  email: string;
  isAdmin: boolean;
  roles: Role[];
  iat?: number;
  exp?: number;
}
