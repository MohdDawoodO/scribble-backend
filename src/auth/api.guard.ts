import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Observable } from 'rxjs';

@Injectable()
export class ApiGuard implements CanActivate {
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const request = context.switchToHttp().getRequest();

    console.log();

    if (request.url.startsWith('/api/auth')) {
      return true;
    }

    const requestedApiKey = request.headers['x-api-key'];
    const apiKey = process.env.API_KEY;

    return requestedApiKey === apiKey;
  }
}
