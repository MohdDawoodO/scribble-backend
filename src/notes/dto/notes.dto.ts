import {
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
  Matches,
} from 'class-validator';

export class NotesDto {
  @IsNotEmpty({ message: 'userID is required' })
  @IsString()
  userID: string;

  @IsNotEmpty({ message: 'title is required' })
  @MinLength(3, { message: 'title must be at least 3 characters long.' })
  @IsString()
  title: string;

  @IsOptional()
  @IsString()
  description: string;

  @IsOptional()
  @IsString()
  @MinLength(6, { message: 'color must be at least 6 characters long' })
  @MaxLength(6, { message: 'color can be no more than 6 characters' })
  @Matches(/^[0-9a-f]{6}$/, { message: 'color must be a hex code' })
  color: string;
}
