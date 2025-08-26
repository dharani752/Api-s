import { CallHandler, ExecutionContext, NestInterceptor } from '@nestjs/common';
import { Observable } from 'rxjs';
import { Countries } from '../Data/Countries';
import { Request } from 'express';
export class CreateInterceptor implements NestInterceptor {
  intercept(
    context: ExecutionContext,
    next: CallHandler<any>,
  ): Observable<any> | Promise<Observable<any>> {
    const req = context.switchToHttp().getRequest<Request>();
    console.log(req.body);
    if (req.body) {
      const countrycode = req.body.Country_Code;
      console.log(countrycode);
      const countryObj = Countries.find((c) => countrycode === c.code);
      const countryName = countryObj ? countryObj.name : undefined;
      req.body.Country = countryName;
    }
    try {
      if (req.query) {
        const name: string = req.query.Name as string;
        req.body.Name = name.toUpperCase();
      }
    } catch (e) {
      console.log('query object is not defined');
    }

    console.log('Modified Request Body:', req.body);
    return next.handle().pipe();
  }
}
