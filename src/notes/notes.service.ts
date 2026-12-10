import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { db } from '../server/index.js';
import { eq } from 'drizzle-orm';
import { user, notes } from '../server/schema.js';

@Injectable()
export class NotesService {
  async getNotes(userID: string) {
    try {
      const dbUser = await db.query.user.findFirst({
        where: eq(user.id, userID),
      });

      if (!dbUser) {
        throw new NotFoundException('User not found');
      }

      const userNotes = await db.query.notes.findMany({
        where: eq(notes.userID, dbUser.id),
      });

      return {
        notes: userNotes || [],
        length: userNotes.length || 0,
      };
    } catch (err) {
      console.log(err);
      throw new ForbiddenException('SomeThing went wrong');
    }
  }

  async createNote(
    userID: string,
    title: string,
    description: string,
    color: string,
  ) {
    try {
      const dbUser = await db.query.user.findFirst({
        where: eq(user.id, userID),
      });

      if (!dbUser) {
        throw new NotFoundException({ error: 'User not found' });
      }

      if (color) {
        const [createdNote] = await db
          .insert(notes)
          .values({
            userID,
            title,
            description: description || null,
            color: color,
          })
          .returning();

        return {
          note: {
            id: createdNote.id,
            title: createdNote.title,
            description: createdNote.description,
            color: createdNote.color,
          },
          success: 'Note Created!',
        };
      }

      const [createdNote] = await db
        .insert(notes)
        .values({
          userID,
          title,
          description: description || null,
        })
        .returning();

      return {
        note: {
          id: createdNote.id,
          title: createdNote.title,
          description: createdNote.description,
          color: createdNote.color,
        },
        success: 'Note Created!',
      };
    } catch (err) {
      if (err) console.log(err);
      throw new ForbiddenException('SomeThing went wrong');
    }
  }
}
