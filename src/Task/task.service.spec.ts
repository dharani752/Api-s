import { Test, TestingModule } from '@nestjs/testing';
import { TaskService } from './task.service';
import { EmployeEntity } from '../Entity/Employe_entity';
import { Repository } from 'typeorm';
import { getRepositoryToken } from '@nestjs/typeorm';
describe('TaskService', () => {
  let service: TaskService;

  const mockRepo = {
    find: jest.fn().mockResolvedValue([{ Name: 'Dharani', Country: 'India' }]),
    create: jest.fn().mockImplementation((dto) => {
      if (dto.Country_Code === '+91') {
        return { ...dto, Country: 'India' };
      }
      return dto;
    }),
    save: jest
      .fn()
      .mockImplementation((entity) => Promise.resolve({ ...entity, id: 1 })),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TaskService,
        {
          provide: getRepositoryToken(EmployeEntity),
          useValue: mockRepo,
        },
      ],
    }).compile();

    service = module.get<TaskService>(TaskService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
  it('should return all the dstails', async () => {
    const result = await service.find_details();
    expect(mockRepo.find).toHaveBeenCalled();
    expect(result).toEqual([
      {
        Name: 'Dharani',
        Country: 'India',
      },
    ]);
  });

  it('should save the details', async () => {
    const inputDto = {
      Name: 'Teja',
      Country_Code: '+91',
      Phone_no: 9876543216,
    };
    const result = await service.create_deatils(inputDto);
    expect(mockRepo.create).toHaveBeenCalledWith(inputDto);
    expect(mockRepo.save).toHaveBeenCalledWith({
      Name: 'Teja',
      Country_Code: '+91',
      Phone_no: 9876543216,
      Country: 'India',
    });
    expect(result).toEqual({
      Name: 'Teja',
      Country_Code: '+91',
      Phone_no: 9876543216,
      Country: 'India',
      id: 1,
    });
  });
});
