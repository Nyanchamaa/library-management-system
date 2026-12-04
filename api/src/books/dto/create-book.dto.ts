import { IsInt, IsISBN, IsNotEmpty, IsString, MaxLength, Min } from 'class-validator';

export class CreateBookDto {
  @IsString() @IsNotEmpty() @MaxLength(200)
  title!: string;

  @IsString() @IsNotEmpty() @MaxLength(120)
  author!: string;

  @IsString() @IsISBN()
  isbn!: string;

  @IsInt() @Min(0)
  totalCopies!: number;

  @IsInt() @Min(1)
  genreId!: number;
}
