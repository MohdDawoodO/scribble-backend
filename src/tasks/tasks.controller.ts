import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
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

  @Patch(':id/update') async updateTask(
    @Session() session: UserSession,
    @Param('id') id: number,
    @Body() updateTaskDto: TaskDto,
  ) {
    if (!updateTaskDto || !updateTaskDto.task) {
      throw new BadRequestException({
        error: 'Missing Required Fields',
      });
    }

    const { task } = updateTaskDto;

    return await this.tasksService.editTask({
      task,
      userID: session.user.id,
      noteID: id,
    });
  }

  @Patch(':id/complete') async completeTask(
    @Session() session: UserSession,
    @Param('id') id: number,
  ) {
    return await this.tasksService.completeTask(session.user.id, id);
  }

  @Delete(':id/delete') async deleteTask(
    @Session() session: UserSession,
    @Param('id') id: number,
  ) {
    return await this.tasksService.deleteTask(session.user.id, id);
  }
}
