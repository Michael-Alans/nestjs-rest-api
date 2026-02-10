import { Body, Controller, Delete, Get, Param, Patch, Post, Query ,ParseIntPipe} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUser } from './dto/update-user.dto';
import { ValidationPipe } from '@nestjs/common';

@Controller('users')
export class UsersController {

   constructor(private readonly usersService:UsersService) {

      
   }

     @Get() //Get all users
     findAll(@Query('role') role?: 'INTERN' | 'ENGINEER' | 'ADMIN') {
        return this.usersService.findAll(role)
     }

     @Get(':id') 
     findOne(@Param('id',ParseIntPipe) id:number) {
        return this.usersService.findOne(id)
     }

     @Post()
     create(@Body(ValidationPipe) CreateUserDto:CreateUserDto) {
       return this.usersService.create(CreateUserDto)
     }

     @Patch(':id') 
     update(@Param('id',ParseIntPipe) id:number, @Body(ValidationPipe) UpdateUser:UpdateUser) {
        return this.usersService.update(+id,UpdateUser)
     }

     @Delete(':id') 
     delete(@Param('id',ParseIntPipe) id:number) {
        return this.usersService.delete(id)
     }

}
