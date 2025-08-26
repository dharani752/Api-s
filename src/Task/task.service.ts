import { Injectable } from '@nestjs/common';
import { EmployeEntity } from 'src/Entity/Employe_entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
@Injectable()
export class TaskService {
  constructor(
    @InjectRepository(EmployeEntity) private repo: Repository<EmployeEntity>,
  ) {}
  find_details() {
    return this.repo.find();
  }

  create_deatils(body) {
    console.log(body, ' i am in service');
    const data = this.repo.create(body);
    return this.repo.save(data);
  }
}
