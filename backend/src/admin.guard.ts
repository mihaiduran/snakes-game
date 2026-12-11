import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import type { Observable } from 'rxjs';

@Injectable()
export class AdminGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();

    return request.user?.username === 'Mihai';
  }
}
