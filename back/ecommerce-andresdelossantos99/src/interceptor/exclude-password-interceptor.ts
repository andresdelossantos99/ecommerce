// import {
//   CallHandler,
//   ExecutionContext,
//   Injectable,
//   NestInterceptor,
// } from '@nestjs/common';
// import { Observable, map } from 'rxjs';

// @Injectable()
// export class ExcludePasswordInterceptor implements NestInterceptor {
//   intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
//     return next.handle().pipe(
//       map((data) => {
//         if (Array.isArray(data)) {
//           return data.map(({ password, ...rest }) => rest);
//         }
//         const { password, ...rest } = data;
//         return rest;
//       }),
//     );
//   }
//
//esto sirve para eliminar el password en las respuestas, analizar bien como funciona//
