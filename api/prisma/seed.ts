import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client';

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('Starting database seeding...');

  // Create the four genres
  const genreNames = [
    'Fiction',
    'Science Fiction',
    'Mystery',
    'Fantasy',
  ];

  const genreIds: Record<string, number> = {};

  for (const name of genreNames) {
    const genre = await prisma.genre.upsert({
      where: { name },
      update: {},
      create: {
        name,
        description: `Books belonging to the ${name} genre.`,
      },
    });

    genreIds[name] = genre.id;
  }

  // Prepare sixteen books across the four genres
  const books = [
    {
      title: 'Things Fall Apart',
      author: 'Chinua Achebe',
      published: 1958,
      genre: 'Fiction',
    },
    {
      title: 'The River Between',
      author: 'Ngugi wa Thiong’o',
      published: 1965,
      genre: 'Fiction',
    },
    {
      title: 'The Great Gatsby',
      author: 'F. Scott Fitzgerald',
      published: 1925,
      genre: 'Fiction',
    },
    {
      title: 'To Kill a Mockingbird',
      author: 'Harper Lee',
      published: 1960,
      genre: 'Fiction',
    },
    {
      title: 'Dune',
      author: 'Frank Herbert',
      published: 1965,
      genre: 'Science Fiction',
    },
    {
      title: 'Foundation',
      author: 'Isaac Asimov',
      published: 1951,
      genre: 'Science Fiction',
    },
    {
      title: '1984',
      author: 'George Orwell',
      published: 1949,
      genre: 'Science Fiction',
    },
    {
      title: 'The Martian',
      author: 'Andy Weir',
      published: 2011,
      genre: 'Science Fiction',
    },
    {
      title: 'Murder on the Orient Express',
      author: 'Agatha Christie',
      published: 1934,
      genre: 'Mystery',
    },
    {
      title: 'The Hound of the Baskervilles',
      author: 'Arthur Conan Doyle',
      published: 1902,
      genre: 'Mystery',
    },
    {
      title: 'Gone Girl',
      author: 'Gillian Flynn',
      published: 2012,
      genre: 'Mystery',
    },
    {
      title: 'The Girl with the Dragon Tattoo',
      author: 'Stieg Larsson',
      published: 2005,
      genre: 'Mystery',
    },
    {
      title: 'The Hobbit',
      author: 'J.R.R. Tolkien',
      published: 1937,
      genre: 'Fantasy',
    },
    {
      title: 'Harry Potter and the Philosopher’s Stone',
      author: 'J.K. Rowling',
      published: 1997,
      genre: 'Fantasy',
    },
    {
      title: 'A Game of Thrones',
      author: 'George R.R. Martin',
      published: 1996,
      genre: 'Fantasy',
    },
    {
      title: 'The Name of the Wind',
      author: 'Patrick Rothfuss',
      published: 2007,
      genre: 'Fantasy',
    },
  ];

  // Insert books without duplicating existing titles and authors
  for (const book of books) {
    const existingBook = await prisma.book.findFirst({
      where: {
        title: book.title,
        author: book.author,
      },
    });

    if (!existingBook) {
      await prisma.book.create({
        data: {
          title: book.title,
          author: book.author,
          published: book.published,
          genreId: genreIds[book.genre],
        },
      });

      console.log(`Added: ${book.title}`);
    } else {
      console.log(`Already exists: ${book.title}`);
    }
  }

  const spaces = [
    { name: 'Quiet Study Room', description: 'Quiet individual study room', capacity: 1 },
    { name: 'Group Study Room', description: 'Room for collaborative study', capacity: 6 },
    { name: 'Computer Lab', description: 'Shared computer workspace', capacity: 12 },
  ];
  for (const space of spaces) {
    await prisma.space.upsert({ where: { name: space.name }, update: {}, create: space });
  }

  console.log('Database seeding completed!');
}

main()
  .catch((error) => {
    console.error('Seeding failed:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });