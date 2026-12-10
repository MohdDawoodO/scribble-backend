import { BadRequestException, Injectable } from '@nestjs/common';
import { db } from '../server/index.js';
import { eq } from 'drizzle-orm';
import { tasks } from '../server/schema.js';

@Injectable()
export class TasksService {
  async getTasks(userID: string, limit: number) {
    if (limit) {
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
}
