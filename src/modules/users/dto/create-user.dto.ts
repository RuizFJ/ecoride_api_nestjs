import { IsString, IsEmail, MinLength, IsEnum } from 'class-validator';
import { UserRole } from '../../../common/enums/user/user-role.enum';

export class CreateUserDto {
  @IsString()
  @MinLength(3)
  username: string;

  @IsEmail()
  email: string;

  @IsString()
  @MinLength(6)
  password: string;

  @IsEnum(UserRole)
  role: UserRole;
}