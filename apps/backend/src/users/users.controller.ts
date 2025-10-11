import { Session } from '@mguay/nestjs-better-auth';
import type { UserSession } from '@mguay/nestjs-better-auth';
import { Controller, Get } from '@nestjs/common';

@Controller('users')
export class UsersController {
  @Get('session')
  getSession(@Session() session: UserSession) {
    console.log('Session received:', session);
    if (!session || !session.user) {
      return { error: 'No session found' };
    }
    return session.user;
  }
}
