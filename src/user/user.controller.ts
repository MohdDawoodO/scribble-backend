import { Body, Controller, Patch } from '@nestjs/common';
import { UserService } from './user.service.js';
import { ChangeNameDto } from './dto/change-name.dto.js';

@Controller('users')
export class UserController {
  constructor(private userService: UserService) {}

  @Patch('me/change-name') async changeName(
    @Body() changeNameDto: ChangeNameDto,
  ) {
    const { newName, userID } = changeNameDto;

    return this.userService.changeName(userID, newName);
  }
}
