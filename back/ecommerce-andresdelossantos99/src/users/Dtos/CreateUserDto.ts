import { PickType, ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsEmpty,
  IsNotEmpty,
  IsNumber,
  IsString,
  Length,
  Matches,
} from 'class-validator';

export class CreateUserDto {
  @ApiProperty({
    description: 'This field must contain the users email address',
    example: 'carli@gmail.com',
  })
  @IsNotEmpty()
  @IsEmail()
  email: string;
  @ApiProperty({
    description: 'This field must contain the users name',
    example: 'Carli',
  })
  @IsNotEmpty()
  @IsString()
  @Length(3, 80)
  name: string;
  @ApiProperty({
    description:
      'Must contain at least one uppercase letter, one lowercase letter, one number, and one special character',
    example: 'Carli123!',
  })
  @IsNotEmpty()
  @IsString()
  @Matches(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,15}$/,
    {
      message:
        'The password must have at least one uppercase letter, one lowercase letter, one number, and one special character. (!@#$%^&*)',
    },
  )
  password: string;
  @ApiProperty({ example: 'Av. Siempreviva 742', description: 'User Address' })
  @IsNotEmpty()
  @IsString()
  @Length(3, 80)
  address: string;
  @ApiProperty({ example: 1122334455, description: 'User phone number' })
  @IsNotEmpty()
  @IsNumber()
  phone: number;
  @ApiProperty({ example: 'Argentina', description: 'User country' })
  @IsNotEmpty()
  @IsString()
  @Length(5, 20)
  country: string;
  @ApiProperty({ example: 'Buenos Aires', description: 'User City' })
  @IsNotEmpty()
  @IsString()
  @Length(5, 20)
  city: string;
  @ApiProperty({
    description: 'Reserved field to define if the user has admin privileges',
    default: false,
  })
  @IsEmpty()
  isAdmin?: boolean;
}
export class LoginUserDto extends PickType(CreateUserDto, [
  'email',
  'password',
]) {}
