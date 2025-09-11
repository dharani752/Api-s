import {
  Controller,
  Post,
  Get,
  Body,
  UseInterceptors,
  Query,
} from '@nestjs/common';
import { TaskService } from './task.service';
import { ShowDetailsInterceptor } from '../Interceptor/show_details.interceptor';
import { CreateInterceptor } from '../Interceptor/create_interceptor';
import { createDTO } from '../Dto/create.dto';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiQuery,
  ApiBody,
} from '@nestjs/swagger';

@ApiTags('Tasks') // Groups all endpoints under "Tasks"
@Controller('')
export class TaskController {
  constructor(private service: TaskService) {}

  @Get('response/interceptor')
  @UseInterceptors(ShowDetailsInterceptor)
  @ApiOperation({ summary: 'Get employee details' }) // Short description
  @ApiResponse({ status: 200, description: 'Returns list of employee details' }) // Expected response
  get_details() {
    console.log('Hello1');
    return this.service.find_details();
  }

  @Post('request/interceptor')
  @UseInterceptors(CreateInterceptor)
  @ApiOperation({ summary: 'Create new employee details' }) // Short description
  @ApiQuery({
    name: 'Name',
    required: true,
    description: 'Name of the employee',
  }) // Query param info
  @ApiBody({ type: createDTO }) // Body schema
  @ApiResponse({
    status: 201,
    description: 'Employee details created successfully',
  }) // Expected response
  create_details(@Query('Name') name: any, @Body() body: createDTO) {
    console.log(name);
    return this.service.create_deatils(body);
  }
}
