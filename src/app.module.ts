import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AuthModule } from '@thallesp/nestjs-better-auth';
import { auth } from './auth/auth.js';
import { UserModule } from './user/user.module.js';
import { NotesModule } from './notes/notes.module.js';
import { TasksModule } from './tasks/tasks.module.js';
import { APP_GUARD } from '@nestjs/core';
import { ApiGuard } from './auth/api.guard.js';

@Module({
  imports: [
    ConfigModule.forRoot({ envFilePath: '.env.local' }),
    AuthModule.forRoot({ auth }),
    UserModule,
    NotesModule,
    TasksModule,
  ],
  controllers: [AppController],
  providers: [AppService, { provide: 'AuthGuard', useClass: ApiGuard }],
})
export class AppModule {}
