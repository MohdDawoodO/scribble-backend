import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { db } from '../server/index.js';
import { and, eq } from 'drizzle-orm';
import { tasks } from '../server/schema.js';

@Injectable()
export class TasksService {
  async createTask(userID: string, task: string) {
    const [createdTask] = await db
      .insert(tasks)
      .values({
        userID,
        task,
      })
      .returning({
        id: tasks.id,
        task: tasks.task,
      });

    return {
      task: createdTask,
      success: 'Task Created!',
    };
  }

  async getTasks(userID: string, limit: number) {
    if (limit !== undefined) {
      if (typeof limit !== 'number') {
        throw new BadRequestException({ error: 'Length must be a number.' });
      }

      if (limit <= 0) {
        throw new BadRequestException({ error: 'Length may not be zero.' });
      }

      const userTasks = await db.query.tasks.findMany({
        where: eq(tasks.userID, userID),
        columns: { userID: false },
        orderBy: (tasks, { desc }) => [desc(tasks.id)],
        limit,
      });

      return {
        tasks: userTasks || [],
        length: userTasks.length || 0,
      };
    }

    const userTasks = await db.query.tasks.findMany({
      where: eq(tasks.userID, userID),
      columns: { userID: false },
      orderBy: (tasks, { desc }) => [desc(tasks.id)],
    });

    return {
      tasks: userTasks || [],
      length: userTasks.length || 0,
    };
  }

  async getSpecificTask(userID: string, taskID: number) {
    const existingTask = await db.query.tasks.findFirst({
      where: and(eq(tasks.id, taskID), eq(tasks.userID, userID)),
      columns: { userID: false },
    });

    if (!existingTask) {
      throw new NotFoundException({ error: 'Task not found' });
    }

    return { task: existingTask, success: 'Task Found' };
  }

  async editTask({
    taskID,
    userID,
    task,
  }: {
    userID: string;
    taskID: number;
    task: string;
  }) {
    const existingTask = await db.query.tasks.findFirst({
      where: and(eq(tasks.id, taskID), eq(tasks.userID, userID)),
    });

    if (!existingTask) {
      throw new NotFoundException({ error: 'Task not found' });
    }

    const [updatedTask] = await db
      .update(tasks)
      .set({
        task: task,
      })
      .where(and(eq(tasks.id, taskID), eq(tasks.userID, userID)))
      .returning({
        id: tasks.id,
        task: tasks.task,
        completed: tasks.completed,
      });

    return { updatedTask: updatedTask, success: 'Task Updated' };
  }

  async completeTask(userID: string, taskID: number) {
    const existingTask = await db.query.tasks.findFirst({
      where: and(eq(tasks.id, taskID), eq(tasks.userID, userID)),
    });

    if (!existingTask) {
      throw new NotFoundException({ error: 'Task not found' });
    }

    const [updatedTask] = await db
      .update(tasks)
      .set({
        completed: !existingTask.completed,
      })
      .where(and(eq(tasks.id, taskID), eq(tasks.userID, userID)))
      .returning({
        id: tasks.id,
        task: tasks.task,
        completed: tasks.completed,
      });

    return { updatedTask: updatedTask, success: 'Task Updated' };
  }

  async deleteTask(userID: string, taskID: number) {
    const existingTask = await db.query.tasks.findFirst({
      where: and(eq(tasks.id, taskID), eq(tasks.userID, userID)),
    });

    if (!existingTask) {
      throw new NotFoundException({ error: 'Task not found' });
    }

    const [deletedTask] = await db
      .delete(tasks)
      .where(and(eq(tasks.id, taskID), eq(tasks.userID, userID)))
      .returning();

    return { deletedTaskID: deletedTask.id, success: 'Task Deleted' };
  }
}
