import { Controller, Get, Query } from '@nestjs/common';
import { Session, type UserSession } from '@thallesp/nestjs-better-auth';
import { TasksService } from './tasks.service.js';

@Controller('tasks')
export class TasksController {
  constructor(private tasksService: TasksService) {}

  @Get() async getTasks(
    @Session() session: UserSession,
    @Query('limit') limit: number,
  ) {
    return await this.tasksService.getTasks(session.user.id, limit);
  }
}
