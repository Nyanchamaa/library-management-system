export class CreateBookDto {
  title: string;
  author: string;
  description?: string;
  published?: number;
  genreId: number;
  userId?: number;
}