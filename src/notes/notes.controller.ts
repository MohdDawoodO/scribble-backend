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
import { NotesService } from './notes.service.js';
import { Session, type UserSession } from '@thallesp/nestjs-better-auth';
import { NotesDto } from './dto/notes.dto.js';
import { ApiGuard } from '../auth/api.guard.js';

@UseGuards(ApiGuard)
@Controller('notes')
export class NotesController {
  constructor(private notesService: NotesService) {}

  @Post('create')
  async createNote(
    @Body() notesDto: NotesDto,
    @Session() session: UserSession,
  ) {
    const { title, description, color } = notesDto;

    return await this.notesService.createNote(
      session.user.id,
      title,
      description,
      color,
    );
  }

  @Get()
  async getNotes(
    @Session() session: UserSession,
    @Query('limit', new ParseIntPipe({ optional: true })) limit: number,
  ) {
    return await this.notesService.getNotes(session.user.id, limit);
  }

  @Get(':id') async getSpecificNote(
    @Session() session: UserSession,
    @Param('id', ParseIntPipe) id: number,
  ) {
    return await this.notesService.getSpecificNote(session.user.id, id);
  }

  @Patch(':id/update') async updateNote(
    @Session() session: UserSession,
    @Param('id', ParseIntPipe) id: number,
    @Body() notesDto: NotesDto,
  ) {
    const { title, description, color } = notesDto;

    return await this.notesService.editNote({
      title,
      description,
      color,
      userID: session.user.id,
      noteID: id,
    });
  }

  @Delete(':id/delete') async deleteNote(
    @Session() session: UserSession,
    @Param('id', ParseIntPipe) id: number,
  ) {
    return await this.notesService.deleteNote(session.user.id, id);
  }
}
