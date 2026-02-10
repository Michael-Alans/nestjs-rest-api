import { IsEmail, IsString, IsNotEmpty, IsEnum } from "class-validator"

export class CreateUserDto  {

  @IsString()
  @IsNotEmpty()
  name:string

  @IsEmail()
  email:string

  @IsEnum(['INTERN' , 'ENGINEER' , 'ADMIN'], {
    message: 'valid role require'
  })
  role: 'INTERN' | 'ENGINEER' | 'ADMIN'
}