import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUser } from './dto/update-user.dto';
import { NotFoundException } from '@nestjs/common';

@Injectable()
export class UsersService {

    private users = [
        {
          "id": 1,
          "name": "Alice Johnson",
          "email": "alice.j@example.com",
          "role": "ADMIN"
        },
        {
          "id": 2,
          "name": "Bob Smith",
          "email": "bob.s@example.com",
          "role": "ENGINEER"
        },
        {
          "id": 3,
          "name": "Charlie Brown",
          "email": "charlie.b@example.com",
          "role": "INTERN"
        },
        {
          "id": 4,
          "name": "Diana Prince",
          "email": "diana.p@example.com",
          "role": "ADMIN"
        },
        {
          "id": 5,
          "name": "Evan Reed",
          "email": "evan.r@example.com",
          "role": "ENGINEER"
        }
      ]

      findAll(role? : 'INTERN' | 'ADMIN' | 'ENGINEER') {
        if(role) {
            return this.users.filter(user => user.role === role)
        }

        return this.users
      }

      findOne(id:number) {
        const user = this.users.find(user => user.id === id)

        if(!user) throw new NotFoundException('User not found')
        
        return user
      }

      create(CreateUserDto:CreateUserDto) {

        const userByHighestId = [...this.users].sort((a,b) => b.id - a.id)

         const newUser = {
            id:userByHighestId[0].id + 1,
            ...CreateUserDto
         }
      }

      update(id:number, UpdateUser:UpdateUser) {
         this.users = this.users.map(user => {
            if(user.id === id) {  
                return {...user, ...UpdateUser}
            }

            return user
         })
      }

      delete(id:number) {
        const removedUser = this.findOne(id)
        this.users = this.users.filter(user => user.id !== id)

        return removedUser
      }
}
