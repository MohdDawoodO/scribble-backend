import { Body, Controller, Post, BadRequestException } from '@nestjs/common';
import { UserLoginDto } from './dto/user-login.dto.js';
import { AllowAnonymous } from '@thallesp/nestjs-better-auth';
import { UserRegisterDto } from './dto/user-register.dto.js';

@AllowAnonymous()
@Controller('auth')
export class AuthController {
  @Post('login') userLogin(@Body() userLoginDto: UserLoginDto) {
    const { email, password } = userLoginDto;
    if (!email || !password) {
      throw new BadRequestException('Missing Required Fields');
    }

    return { email, password };
  }

  @Post('register') userRegister(@Body() userRegisterDto: UserRegisterDto) {
    const { name, email, password } = userRegisterDto;

    if (!name || !email || !password) {
      throw new BadRequestException('Missing required fields.');
    }

    return { name, email, password };
  }
}
