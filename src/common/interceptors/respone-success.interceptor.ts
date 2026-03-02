
import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Request, Response } from 'express';
import { Observable } from 'rxjs';
import { map, tap } from 'rxjs/operators';

@Injectable()
export class ResponeSuccessInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    

    const res:Response =context.switchToHttp().getResponse();
    
   

    const now = Date.now();
    return next
      .handle()
      .pipe(
        map((data) => { 

          console.log({data})
          return {
            status: 'success',
            message: res.statusCode,
            data: data,
          }
        } ),
      );
  }
}
