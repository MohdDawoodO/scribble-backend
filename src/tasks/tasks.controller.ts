import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { Session, type UserSession } from '@thallesp/nestjs-better-auth';
import { TasksService } from './tasks.service.js';
import { TaskDto } from './dto/task.dto.js';
import { ApiGuard } from '../auth/api.guard.js';

@UseGuards(ApiGuard)
@Controller('tasks')
export class TasksController {
  constructor(private tasksService: TasksService) {}

  @Post('create')
  async createTask(@Body() taskDto: TaskDto, @Session() session: UserSession) {
    const { task } = taskDto;

    return await this.tasksService.createTask(session.user.id, task);
  }

  @Get() async getTasks(
    @Session() session: UserSession,
    @Query('limit', new ParseIntPipe({ optional: true })) limit: number,
  ) {
    return await this.tasksService.getTasks(session.user.id, limit);
  }

  @Get(':id') async getSpecificTask(
    @Session() session: UserSession,
    @Param('id', ParseIntPipe) id: number,
  ) {
    return await this.tasksService.getSpecificTask(session.user.id, id);
  }

  @Patch(':id/update') async updateTask(
    @Session() session: UserSession,
    @Param('id', ParseIntPipe) id: number,
    @Body() updateTaskDto: TaskDto,
  ) {
    const { task } = updateTaskDto;

    return await this.tasksService.editTask({
      task,
      userID: session.user.id,
      taskID: id,
    });
  }

  @Patch(':id/complete') async completeTask(
    @Session() session: UserSession,
    @Param('id', ParseIntPipe) id: number,
  ) {
    return await this.tasksService.completeTask(session.user.id, id);
  }

  @Delete(':id/delete') async deleteTask(
    @Session() session: UserSession,
    @Param('id', ParseIntPipe) id: number,
  ) {
    return await this.tasksService.deleteTask(session.user.id, id);
  }
}
