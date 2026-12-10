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
import { NotesService } from './notes.service.js';
import { Session, type UserSession } from '@thallesp/nestjs-better-auth';
import { NotesDto } from './dto/notes.dto.js';

@Controller('notes')
export class NotesController {
  constructor(private notesService: NotesService) {}

  @Get() async getNotes(
    @Session() session: UserSession,
    @Query('limit') limit: number,
  ) {
    const response = await this.notesService.getNotes(session.user.id, limit);

    return response;
  }

  @Post('create') async createNote(
    @Body() notesDto: NotesDto,
    @Session() session: UserSession,
  ) {
    if (!notesDto || !notesDto.title) {
      throw new BadRequestException({
        error: 'Missing Required Field',
        cause: 'Missing title',
      });
    }

    const { title, description, color } = notesDto;

    const response = await this.notesService.createNote(
      session.user.id,
      title,
      description,
      color,
    );

    return response;
  }

  @Delete(':id/delete') async deleteNote(
    @Session() session: UserSession,
    @Param('id') id: number,
  ) {
    const response = await this.notesService.deleteNote(session.user.id, id);

    return response;
  }

  @Patch(':id/update') async updateNote(
    @Session() session: UserSession,
    @Param('id') id: number,
    @Body() notesDto: NotesDto,
  ) {
    if (!notesDto) {
      throw new BadRequestException({
        error: 'Missing Required Fields',
      });
    }

    const { title, description, color } = notesDto;

    const response = await this.notesService.editNote({
      title,
      description,
      color,
      userID: session.user.id,
      noteID: id,
    });

    return response;
  }

  @Get(':id') async getSpecificNote(
    @Session() session: UserSession,
    @Param('id') id: number,
  ) {
    const response = await this.notesService.getSpecificNote(
      session.user.id,
      id,
    );

    return response
  }
}
