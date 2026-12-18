import {
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
  Matches,
  IsIn,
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
  description?: string;

  @IsOptional()
  @IsString()
  @IsIn(['rose', 'blue', 'green', 'yellow', 'pink'], {
    message: 'invalid color type',
  })
  color?: 'rose' | 'blue' | 'green' | 'yellow' | 'pink';
}
