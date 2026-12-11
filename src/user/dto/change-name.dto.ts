import { IsString, MaxLength, MinLength } from 'class-validator';

export class ChangeNameDto {
  @IsString()
  @MinLength(3)
  @MaxLength(24)
  newName: string;
}
