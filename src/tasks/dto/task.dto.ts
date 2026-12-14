import { IsNotEmpty, IsString, MinLength } from 'class-validator';

export class TaskDto {
  @IsNotEmpty({ message: 'userID is required' })
  @IsString()
  userID: string;

  @IsNotEmpty({ message: 'task is required' })
  @IsString()
  @MinLength(3, { message: 'task length must be at least 3 characters long.' })
  task: string;
}
