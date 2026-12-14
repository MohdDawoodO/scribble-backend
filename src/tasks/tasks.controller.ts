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
import { TasksService } from './tasks.service.js';
import { TaskDto } from './dto/task.dto.js';
import { ApiGuard } from '../auth/api.guard.js';

@UseGuards(ApiGuard)
@Controller('tasks')
export class TasksController {
  constructor(private tasksService: TasksService) {}

  @Post('create')
  async createTask(@Body() taskDto: TaskDto) {
    const { userID, task } = taskDto;

    return await this.tasksService.createTask(userID, task);
  }

  @Get() async getTasks(
    @Query('limit', new ParseIntPipe({ optional: true })) limit: number,
    @Query('userID') userID: string,
  ) {
    if (!userID) throw new BadRequestException('userID is required');

    return await this.tasksService.getTasks(userID, limit);
  }

  @Get(':id') async getSpecificTask(
    @Param('id', ParseIntPipe) id: number,
    @Query('userID') userID: string,
  ) {
    if (!userID) throw new BadRequestException('userID is required');

    return await this.tasksService.getSpecificTask(userID, id);
  }

  @Patch(':id/update') async updateTask(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateTaskDto: TaskDto,
  ) {
    const { task, userID } = updateTaskDto;

    return await this.tasksService.editTask({
      task,
      userID: userID,
      taskID: id,
    });
  }

  @Patch(':id/complete') async completeTask(
    @Param('id', ParseIntPipe) id: number,
    @Query('userID') userID: string,
  ) {
    if (!userID) throw new BadRequestException('userID is required');

    return await this.tasksService.completeTask(userID, id);
  }

  @Delete(':id/delete') async deleteTask(
    @Param('id', ParseIntPipe) id: number,
    @Query('userID') userID: string,
  ) {
    if (!userID) throw new BadRequestException('userID is required');

    return await this.tasksService.deleteTask(userID, id);
  }
}
