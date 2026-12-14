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
import { NotesDto } from './dto/notes.dto.js';
import { ApiGuard } from '../auth/api.guard.js';

@UseGuards(ApiGuard)
@Controller('notes')
export class NotesController {
  constructor(private notesService: NotesService) {}

  @Post('create')
  async createNote(@Body() notesDto: NotesDto) {
    const { userID, title, description, color } = notesDto;

    return await this.notesService.createNote(
      userID,
      title,
      description,
      color,
    );
  }

  @Get()
  async getNotes(
    @Query('limit', new ParseIntPipe({ optional: true })) limit: number,
    @Query('userID') userID: string,
  ) {
    if (!userID) throw new BadRequestException('userID is required');

    return await this.notesService.getNotes(userID, limit);
  }

  @Get(':id') async getSpecificNote(
    @Param('id', ParseIntPipe) id: number,
    @Query('userID') userID: string,
  ) {
    if (!userID) throw new BadRequestException('userID is required');

    return await this.notesService.getSpecificNote(userID, id);
  }

  @Patch(':id/update') async updateNote(
    @Param('id', ParseIntPipe) id: number,
    @Body() notesDto: NotesDto,
  ) {
    const { userID, title, description, color } = notesDto;

    return await this.notesService.editNote({
      title,
      description,
      color,
      userID,
      noteID: id,
    });
  }

  @Delete(':id/delete') async deleteNote(
    @Param('id', ParseIntPipe) id: number,
    @Query('userID') userID: string,
  ) {
    if (!userID) throw new BadRequestException('userID is required');

    return await this.notesService.deleteNote(userID, id);
  }
}
