import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { db } from '../server/index.js';
import { and, eq } from 'drizzle-orm';
import { notes } from '../server/schema.js';

@Injectable()
export class NotesService {
  getColorCode(colorName?: 'yellow' | 'green' | 'rose' | 'pink' | 'blue') {
    const colors = [
      { color: 'yellow', code: 'fff0b7' },
      { color: 'green', code: 'acffb1' },
      { color: 'rose', code: 'facaca' },
      { color: 'pink', code: 'ffa2f3' },
      { color: 'blue', code: 'acf0ff' },
    ];

    const colorCode =
      colors.find((color) => color.color === colorName)?.code || colors[0].code;

    return '#' + colorCode;
  }

  async getNotes(userID: string, limit: number) {
    if (limit !== undefined) {
      if (typeof limit !== 'number') {
        throw new BadRequestException({ error: 'Length must be a number.' });
      }

      if (limit <= 0) {
        throw new BadRequestException({ error: 'Length may not be zero.' });
      }

      const userNotes = await db.query.notes.findMany({
        where: eq(notes.userID, userID),
        columns: { userID: false },
        orderBy: (notes, { desc }) => [desc(notes.id)],
        limit,
      });

      return {
        notes: userNotes || [],
        length: userNotes.length || 0,
      };
    }

    const userNotes = await db.query.notes.findMany({
      where: eq(notes.userID, userID),
      columns: { userID: false },
      orderBy: (notes, { desc }) => [desc(notes.id)],
    });

    return {
      notes: userNotes || [],
      length: userNotes.length || 0,
    };
  }

  async createNote(
    userID: string,
    title: string,
    description?: string,
    color?: 'yellow' | 'green' | 'rose' | 'pink' | 'blue',
  ) {
    if (color) {
      const colorCode = this.getColorCode(color);

      const [createdNote] = await db
        .insert(notes)
        .values({
          userID,
          title,
          description: description || null,
          color: colorCode,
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
    const existingNote = await db.query.notes.findFirst({
      where: and(eq(notes.id, noteID), eq(notes.userID, userID)),
    });

    if (!existingNote) {
      throw new NotFoundException({ error: 'Note not found' });
    }

    const [deletedNote] = await db
      .delete(notes)
      .where(and(eq(notes.id, noteID), eq(notes.userID, userID)))
      .returning();

    return { deletedNoteID: deletedNote.id, success: 'Note Deleted' };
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
    title?: string;
    description?: string;
    color?: 'yellow' | 'green' | 'rose' | 'pink' | 'blue';
  }) {
    const existingNote = await db.query.notes.findFirst({
      where: and(eq(notes.id, noteID), eq(notes.userID, userID)),
    });

    if (!existingNote) {
      throw new NotFoundException({ error: 'Note not found' });
    }

    const colorCode = this.getColorCode(color);

    const [updatedNote] = await db
      .update(notes)
      .set({
        title: title || existingNote.title,
        description:
          description != null ? description : existingNote.description,
        color: color ? colorCode : existingNote.color,
      })
      .where(and(eq(notes.id, noteID), eq(notes.userID, userID)))
      .returning({
        id: notes.id,
        title: notes.title,
        description: notes.description,
        color: notes.color,
      });

    return { updatedNote: updatedNote, success: 'Note Updated' };
  }

  async getSpecificNote(userID: string, noteID: number) {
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
