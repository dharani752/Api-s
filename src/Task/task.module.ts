import { Module } from '@nestjs/common';
import { TaskController } from './task.controller';
import { TaskService } from './task.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EmployeEntity } from 'src/Entity/Employe_entity';
@Module({
  imports: [TypeOrmModule.forFeature([EmployeEntity])],
  controllers: [TaskController],
  providers: [TaskService],
})
export class TaskModule {}
