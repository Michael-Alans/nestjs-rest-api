import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { DatabaseService } from 'src/database/database.service';

@Injectable()
export class EmployeesService {

  constructor(private readonly databaseServices:DatabaseService) { }

  async create(createEmployeeDto: Prisma.EmployeeCreateInput) {
    return this.databaseServices.employee.create({
      data:createEmployeeDto
    })
  }

  async findAll(role ? : 'INTERN' | 'ADMIN' | 'ENGINEER' ) {
     if(role ) return this.databaseServices.employee.findMany({
      where: {
      Role:role
      }
    })

    return this.databaseServices.employee.findMany()
  }
 
  async findOne(id: number) {
    return this.databaseServices.employee.findUnique({
      where : {
        id,
      }
    });
  }

  async update(id: number, updateEmployeeDto: Prisma.EmployeeUpdateInput) {
    return this.databaseServices.employee.update({
      where : {
        id,
      },
      data:updateEmployeeDto
    });
  }

  async remove(id: number) {
    return this.databaseServices.employee.delete({
      where : {
        id,
      }
    });
  }
}
