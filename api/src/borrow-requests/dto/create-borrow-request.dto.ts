import { ArrayMinSize, IsArray, IsDateString, IsInt, Min } from 'class-validator';
import { Type } from 'class-transformer';
export class CreateBorrowRequestDto {
  @IsArray() @ArrayMinSize(1) @Type(() => Number) @IsInt({ each: true }) @Min(1, { each: true }) bookIds!: number[];
  @IsDateString() dueDate!: string;
}
