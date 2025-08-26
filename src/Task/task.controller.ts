import {
  Controller,
  Post,
  Get,
  Body,
  UseInterceptors,
  Query,
} from '@nestjs/common';
import { TaskService } from './task.service';
import { ShowDetailsInterceptor } from 'src/Interceptor/show_details.interceptor';
import { CreateInterceptor } from 'src/Interceptor/create_interceptor';
import { createDTO } from 'src/Dto/create.dto';
@Controller('')
export class TaskController {
  constructor(private service: TaskService) {}
  @Get('response/interceptor')
  @UseInterceptors(ShowDetailsInterceptor)
  get_details() {
    console.log('Hello1');
    return this.service.find_details();
  }
  @Post('request/interceptor')
  @UseInterceptors(CreateInterceptor)
  create_details(@Query('Name') name: any, @Body() body: createDTO) {
    console.log(name);
    return this.service.create_deatils(body);
  }
}
