import { Injectable } from '@nestjs/common';
import { db } from '../server/index.js';
import { user } from '../server/schema.js';
import { eq } from 'drizzle-orm';

@Injectable()
export class UserService {
  async changeName(userID: string, newName: string) {
    const [updatedUser] = await db
      .update(user)
      .set({
        name: newName,
      })
      .where(eq(user.id, userID))
      .returning();

    return updatedUser;
  }
}
