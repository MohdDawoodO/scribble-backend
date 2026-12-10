import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
} from '@nestjs/common';
import { Session, type UserSession } from '@thallesp/nestjs-better-auth';
import { TasksService } from './tasks.service.js';
import { TaskDto } from './dto/task.dto.js';

@Controller('tasks')
export class TasksController {
  constructor(private tasksService: TasksService) {}

  @Post('create')
  async createTask(@Body() taskDto: TaskDto, @Session() session: UserSession) {
    if (!taskDto || !taskDto.task) {
      throw new BadRequestException({
        error: 'Missing Required Task',
      });
    }

    const { task } = taskDto;

    return await this.tasksService.createTask(session.user.id, task);
  }

  @Get() async getTasks(
    @Session() session: UserSession,
    @Query('limit') limit: number,
  ) {
    return await this.tasksService.getTasks(session.user.id, limit);
  }

  @Get(':id') async getSpecificTask(
    @Session() session: UserSession,
    @Param('id') id: number,
  ) {
    return await this.tasksService.getSpecificTask(session.user.id, id);
  }
}
