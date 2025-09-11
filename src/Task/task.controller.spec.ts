import { Test, TestingModule } from '@nestjs/testing';
import { TaskController } from './task.controller';
import { TaskService } from './task.service';

describe('TaskController', () => {
  let controller: TaskController;

  const mockdetails = {
    Name: 'Dharani',
    Country: 'India',
  };
  const mockresponse = {
    Name: 'Teja',
    Country_Code: '+91',
    Phone_no: 9876543216,
  };
  const mockservice = {
    find_details: jest.fn().mockResolvedValue(mockdetails),
    create_deatils: jest.fn().mockResolvedValue(mockresponse),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TaskController],
      providers: [
        TaskService,
        {
          provide: TaskService,
          useValue: mockservice,
        },
      ],
    }).compile();

    controller = module.get<TaskController>(TaskController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
  it('get the deatils of the employee find_details()', async () => {
    const result = await controller.get_details();

    expect(mockservice.find_details).toHaveBeenCalled();
    expect(result).toEqual(mockdetails);
  });

  const mockCreateDto = {
    Name: 'Teja',
    Country_Code: '+91',
    Phone_no: 9876543216,
    Country: 'India',
  };

  it('posting the details of the users', async () => {
    const result = await controller.create_details('Teja', mockCreateDto);
    expect(mockservice.create_deatils).toHaveBeenCalledWith(mockCreateDto);
    expect(result).toEqual(mockresponse);
  });
});
