import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AuthModule } from '@thallesp/nestjs-better-auth';
import { auth } from './auth/auth.js';
import { UserModule } from './user/user.module.js';
import { AuthController } from './auth/auth.controller.js';

@Module({
  imports: [
    ConfigModule.forRoot({ envFilePath: '.env.local' }),
    AuthModule.forRoot({ auth }),
    UserModule,
    AuthModule,
  ],
  controllers: [AppController, AuthController],
  providers: [AppService],
})
export class AppModule {}
