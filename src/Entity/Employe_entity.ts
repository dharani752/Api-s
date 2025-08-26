import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class EmployeEntity {
  @PrimaryGeneratedColumn()
  Id: number;

  @Column()
  Name: string;

  @Column()
  Country_Code: string;

  @Column()
  Phone_no: number;

  @Column({ default: 'Unknown' })
  Country: string;
}
