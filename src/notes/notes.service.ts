import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { db } from '../server/index.js';
import { and, eq } from 'drizzle-orm';
import { user, notes } from '../server/schema.js';

@Injectable()
export class NotesService {
  async getNotes(userID: string, limit: number) {
    const dbUser = await db.query.user.findFirst({
      where: eq(user.id, userID),
    });

    if (!dbUser) {
      throw new NotFoundException('User not found');
    }

    if (limit) {
      if (typeof limit !== 'number') {
        throw new BadRequestException({ error: 'Length must be a number.' });
      }

      if (limit <= 0) {
        throw new BadRequestException({ error: 'Length may not be zero.' });
      }

      const userNotes = await db.query.notes.findMany({
        where: eq(notes.userID, dbUser.id),
        columns: { userID: false },
        limit,
      });

      return {
        notes: userNotes || [],
        length: userNotes.length || 0,
      };
    }

    const userNotes = await db.query.notes.findMany({
      where: eq(notes.userID, dbUser.id),
      columns: { userID: false },
    });

    return {
      notes: userNotes || [],
      length: userNotes.length || 0,
    };
  }

  async createNote(
    userID: string,
    title: string,
    description: string,
    color: string,
  ) {
    const dbUser = await db.query.user.findFirst({
      where: eq(user.id, userID),
    });

    if (!dbUser) {
      throw new NotFoundException({ error: 'User not found' });
    }

    if (color) {
      if (!color.match(/^[0-9a-f]{6}$/)) {
        throw new BadRequestException({
          error: 'Invalid color',
          hint: "Only hex code is allowed. Don't include the hashtag",
        });
      }

      const [createdNote] = await db
        .insert(notes)
        .values({
          userID,
          title,
          description: description || null,
          color: '#' + color,
        })
        .returning({
          id: notes.id,
          title: notes.title,
          description: notes.description,
          color: notes.color,
        });

      return {
        note: createdNote,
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
      .returning({
        id: notes.id,
        title: notes.title,
        description: notes.description,
        color: notes.color,
      });

    return {
      note: createdNote,
      success: 'Note Created!',
    };
  }

  async deleteNote(userID: string, noteID: number) {
    const dbUser = await db.query.user.findFirst({
      where: eq(user.id, userID),
    });

    if (!dbUser) {
      throw new NotFoundException({ error: 'User not found' });
    }

    const existingNote = await db.query.notes.findFirst({
      where: and(eq(notes.id, noteID), eq(notes.userID, userID)),
    });

    if (!existingNote) {
      throw new NotFoundException({ error: 'Note not found' });
    }

    const [deletedNoteID] = await db
      .delete(notes)
      .where(eq(notes.id, noteID))
      .returning({
        id: notes.id,
      });

    return { deletedNoteID: deletedNoteID, success: 'Note Deleted' };
  }

  async editNote({
    noteID,
    userID,
    description,
    color,
    title,
  }: {
    userID: string;
    noteID: number;
    title: string;
    description: string;
    color: string;
  }) {
    const dbUser = await db.query.user.findFirst({
      where: eq(user.id, userID),
    });

    if (!dbUser) {
      throw new NotFoundException({ error: 'User not found' });
    }

    const existingNote = await db.query.notes.findFirst({
      where: and(eq(notes.id, noteID), eq(notes.userID, userID)),
    });

    if (!existingNote) {
      throw new NotFoundException({ error: 'Note not found' });
    }

    if (color && !color.match(/^[0-9a-f]{6}$/)) {
      throw new BadRequestException({
        error: 'Invalid color',
      });
    }

    const [updatedNote] = await db
      .update(notes)
      .set({
        title: title || existingNote.title,
        description: description || existingNote.description,
        color: color ? '#' + color : existingNote.color,
      })
      .where(eq(notes.id, noteID))
      .returning({
        id: notes.id,
        title: notes.title,
        description: notes.description,
        color: notes.color,
      });

    return { note: updatedNote, success: 'Note Updated' };
  }

  async getSpecificNote(userID: string, noteID: number) {
    const dbUser = await db.query.user.findFirst({
      where: eq(user.id, userID),
    });

    if (!dbUser) {
      throw new NotFoundException({ error: 'User not found' });
    }

    const existingNote = await db.query.notes.findFirst({
      where: and(eq(notes.id, noteID), eq(notes.userID, userID)),
      columns: { userID: false },
    });

    if (!existingNote) {
      throw new NotFoundException({ error: 'Note not found' });
    }

    return { note: existingNote, success: 'Note Found' };
  }
}
