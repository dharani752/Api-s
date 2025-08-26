import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ShowDTO } from 'src/Dto/show.dto';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class ShowDetailsInterceptor implements NestInterceptor {
  intercept(
    context: ExecutionContext,
    next: CallHandler<any>,
  ): Observable<any> {
    console.log('Before sending the response...');

    return next.handle().pipe(
      map((data) => {
        return plainToInstance(ShowDTO, data, {
          excludeExtraneousValues: true,
        });
      }),
    );
  }
}
