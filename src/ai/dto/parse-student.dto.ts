import { IsString, MaxLength, MinLength } from 'class-validator';

export class ParseStudentDto {
  @IsString()
  @MinLength(5)
  @MaxLength(500)
  description: string;
}
