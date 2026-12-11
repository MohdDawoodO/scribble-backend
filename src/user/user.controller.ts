import { Body, Controller, Get, Param, Patch } from '@nestjs/common';
import {
  Session,
  AllowAnonymous,
  OptionalAuth,
  type UserSession,
} from '@thallesp/nestjs-better-auth';
import { UserService } from './user.service.js';
import { ChangeNameDto } from './dto/change-name.dto.js';

@Controller('users')
export class UserController {
  constructor(private userService: UserService) {}

  @Get('me')
  async getProfile(@Session() session: UserSession) {
    return { user: session.user };
  }

  @Get('public')
  @AllowAnonymous() // Allow anonymous access
  async getPublic() {
    return { message: 'Public route' };
  }

  @Get('optional')
  @OptionalAuth() // Authentication is optional
  async getOptional(@Session() session: UserSession) {
    return { authenticated: !!session };
  }

  @Patch('me/change-name') async changeName(
    @Body() changeNameDto: ChangeNameDto,
    @Session() session: UserSession,
  ) {
    const { newName } = changeNameDto;

    return this.userService.changeName(session.user.id, newName);
  }
}
