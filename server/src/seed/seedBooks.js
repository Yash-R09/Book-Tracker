require('dotenv').config();

const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Book = require('../models/Book');

const coverFromIsbn = (isbn) =>
  `https://covers.openlibrary.org/b/isbn/${isbn}-L.jpg`;

const books = [
  // NOVELS (20)
  { title: '1984', author: 'George Orwell', isbn: '9780451524935', genre: 'Dystopian', category: 'novel', description: 'Dystopian novel about totalitarian surveillance and thought control.', totalPages: 328, totalChapters: 24, coverImage: coverFromIsbn('9780451524935'), averageRating: 0, ratingsCount: 0 },
  { title: 'Brave New World', author: 'Aldous Huxley', isbn: '9780060850524', genre: 'Science Fiction', category: 'novel', description: 'A futuristic society controlled by technology and conditioning.', totalPages: 311, totalChapters: 18, coverImage: coverFromIsbn('9780060850524'), averageRating: 0, ratingsCount: 0 },
  { title: 'To Kill a Mockingbird', author: 'Harper Lee', isbn: '9780061935466', genre: 'Classic', category: 'novel', description: 'A story of racial injustice and moral growth in the American South.', totalPages: 336, totalChapters: 31, coverImage: coverFromIsbn('9780061935466'), averageRating: 0, ratingsCount: 0 },
  { title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', isbn: '9780743273565', genre: 'Classic', category: 'novel', description: 'A tale of wealth, obsession, and the American Dream in the 1920s.', totalPages: 180, totalChapters: 9, coverImage: coverFromIsbn('9780743273565'), averageRating: 0, ratingsCount: 0 },
  { title: 'Dune', author: 'Frank Herbert', isbn: '9780441013593', genre: 'Science Fiction', category: 'novel', description: 'Epic sci-fi saga of politics, religion, and survival on a desert planet.', totalPages: 896, totalChapters: 48, coverImage: coverFromIsbn('9780441013593'), averageRating: 0, ratingsCount: 0 },
  { title: "The Hitchhiker's Guide to the Galaxy", author: 'Douglas Adams', isbn: '9780345391803', genre: 'Science Fiction', category: 'novel', description: "A comedic sci-fi journey across the universe after Earth's demolition.", totalPages: 224, totalChapters: 35, coverImage: coverFromIsbn('9780345391803'), averageRating: 0, ratingsCount: 0 },
  { title: 'Crime and Punishment', author: 'Fyodor Dostoevsky', isbn: '9780486415871', genre: 'Classic', category: 'novel', description: 'A psychological portrait of guilt and redemption in 19th century Russia.', totalPages: 671, totalChapters: 52, coverImage: coverFromIsbn('9780486415871'), averageRating: 0, ratingsCount: 0 },
  { title: 'The Alchemist', author: 'Paulo Coelho', isbn: '9780062315007', genre: 'Fable', category: 'novel', description: "A shepherd's mystical journey to find his personal legend.", totalPages: 208, totalChapters: 2, coverImage: coverFromIsbn('9780062315007'), averageRating: 0, ratingsCount: 0 },
  { title: 'One Hundred Years of Solitude', author: 'Gabriel Garcia Marquez', isbn: '9780060883287', genre: 'Magical Realism', category: 'novel', description: 'Magical realist saga of the Buendia family across seven generations.', totalPages: 417, totalChapters: 20, coverImage: coverFromIsbn('9780060883287'), averageRating: 0, ratingsCount: 0 },
  { title: 'The Catcher in the Rye', author: 'J.D. Salinger', isbn: '9780316769174', genre: 'Classic', category: 'novel', description: "A teenager's rebellious journey through New York City over a few days.", totalPages: 277, totalChapters: 26, coverImage: coverFromIsbn('9780316769174'), averageRating: 0, ratingsCount: 0 },
  { title: 'Fahrenheit 451', author: 'Ray Bradbury', isbn: '9781451673319', genre: 'Dystopian', category: 'novel', description: 'A fireman in a future society where books are burned begins to question everything.', totalPages: 249, totalChapters: 3, coverImage: coverFromIsbn('9781451673319'), averageRating: 0, ratingsCount: 0 },
  { title: 'The Lord of the Rings', author: 'J.R.R. Tolkien', isbn: '9780544003415', genre: 'Fantasy', category: 'novel', description: 'The epic quest to destroy the One Ring and save Middle-earth.', totalPages: 1178, totalChapters: 62, coverImage: coverFromIsbn('9780544003415'), averageRating: 0, ratingsCount: 0 },
  { title: "Harry Potter and the Philosopher's Stone", author: 'J.K. Rowling', isbn: '9780439708180', genre: 'Fantasy', category: 'novel', description: 'A young boy discovers he is a wizard and enters a world of magic.', totalPages: 309, totalChapters: 17, coverImage: coverFromIsbn('9780439708180'), averageRating: 0, ratingsCount: 0 },
  { title: 'The Count of Monte Cristo', author: 'Alexandre Dumas', isbn: '9780140449266', genre: 'Classic', category: 'novel', description: 'A tale of betrayal, imprisonment, and elaborate revenge.', totalPages: 1276, totalChapters: 117, coverImage: coverFromIsbn('9780140449266'), averageRating: 0, ratingsCount: 0 },
  { title: 'Anna Karenina', author: 'Leo Tolstoy', isbn: '9780143035008', genre: 'Classic', category: 'novel', description: 'A tragic love story set against the backdrop of Russian high society.', totalPages: 864, totalChapters: 239, coverImage: coverFromIsbn('9780143035008'), averageRating: 0, ratingsCount: 0 },
  { title: 'Moby Dick', author: 'Herman Melville', isbn: '9781503280786', genre: 'Classic', category: 'novel', description: "Captain Ahab's obsessive hunt for the white whale.", totalPages: 635, totalChapters: 135, coverImage: coverFromIsbn('9781503280786'), averageRating: 0, ratingsCount: 0 },
  { title: 'The Brothers Karamazov', author: 'Fyodor Dostoevsky', isbn: '9780374528379', genre: 'Classic', category: 'novel', description: 'A philosophical novel about faith, doubt, and morality in a Russian family.', totalPages: 796, totalChapters: 75, coverImage: coverFromIsbn('9780374528379'), averageRating: 0, ratingsCount: 0 },
  { title: 'Sapiens', author: 'Yuval Noah Harari', isbn: '9780062316097', genre: 'History', category: 'novel', description: 'A brief history of humankind from stone age to the modern era.', totalPages: 443, totalChapters: 20, coverImage: coverFromIsbn('9780062316097'), averageRating: 0, ratingsCount: 0 },
  { title: 'The Name of the Wind', author: 'Patrick Rothfuss', isbn: '9780756404741', genre: 'Fantasy', category: 'novel', description: 'The legend of Kvothe, a notorious wizard, told in his own words.', totalPages: 662, totalChapters: 92, coverImage: coverFromIsbn('9780756404741'), averageRating: 0, ratingsCount: 0 },
  { title: 'Norwegian Wood', author: 'Haruki Murakami', isbn: '9780375704024', genre: 'Literary Fiction', category: 'novel', description: 'A nostalgic story of loss, love, and coming of age in 1960s Tokyo.', totalPages: 296, totalChapters: 11, coverImage: coverFromIsbn('9780375704024'), averageRating: 0, ratingsCount: 0 },

  // TECHNICAL (20)
  { title: 'Clean Code', author: 'Robert C. Martin', isbn: '9780132350884', genre: 'Software Engineering', category: 'technical', description: 'A handbook of agile software craftsmanship and clean coding practices.', totalPages: 464, totalChapters: 17, coverImage: coverFromIsbn('9780132350884'), averageRating: 0, ratingsCount: 0 },
  { title: 'Clean Architecture', author: 'Robert C. Martin', isbn: '9780134494166', genre: 'Software Architecture', category: 'technical', description: "A craftsman's guide to software structure and design principles.", totalPages: 432, totalChapters: 34, coverImage: coverFromIsbn('9780134494166'), averageRating: 0, ratingsCount: 0 },
  { title: 'Cracking the Coding Interview', author: 'Gayle Laakmann McDowell', isbn: '9780984782857', genre: 'Interview Prep', category: 'technical', description: '189 programming questions and solutions for technical interviews.', totalPages: 706, totalChapters: 17, coverImage: coverFromIsbn('9780984782857'), averageRating: 0, ratingsCount: 0 },
  { title: 'The Pragmatic Programmer', author: 'David Thomas', isbn: '9780135957059', genre: 'Software Engineering', category: 'technical', description: 'Timeless lessons on becoming a better software developer.', totalPages: 352, totalChapters: 53, coverImage: coverFromIsbn('9780135957059'), averageRating: 0, ratingsCount: 0 },
  { title: 'Design Patterns', author: 'Gang of Four', isbn: '9780201633610', genre: 'Software Design', category: 'technical', description: 'Elements of reusable object-oriented software design patterns.', totalPages: 395, totalChapters: 6, coverImage: coverFromIsbn('9780201633610'), averageRating: 0, ratingsCount: 0 },
  { title: "You Don't Know JS", author: 'Kyle Simpson', isbn: '9781491924464', genre: 'JavaScript', category: 'technical', description: 'A deep dive into the core mechanisms of JavaScript.', totalPages: 278, totalChapters: 6, coverImage: coverFromIsbn('9781491924464'), averageRating: 0, ratingsCount: 0 },
  { title: 'Introduction to Algorithms', author: 'CLRS', isbn: '9780262033848', genre: 'Algorithms', category: 'technical', description: 'The definitive reference for algorithms and data structures.', totalPages: 1312, totalChapters: 35, coverImage: coverFromIsbn('9780262033848'), averageRating: 0, ratingsCount: 0 },
  { title: 'The Mythical Man-Month', author: 'Frederick Brooks', isbn: '9780201835953', genre: 'Project Management', category: 'technical', description: 'Essays on software engineering and project management.', totalPages: 336, totalChapters: 19, coverImage: coverFromIsbn('9780201835953'), averageRating: 0, ratingsCount: 0 },
  { title: 'Structure and Interpretation of Computer Programs', author: 'Abelson', isbn: '9780262510875', genre: 'Computer Science', category: 'technical', description: 'A foundational text in computer science using Scheme.', totalPages: 657, totalChapters: 5, coverImage: coverFromIsbn('9780262510875'), averageRating: 0, ratingsCount: 0 },
  { title: 'Code Complete', author: 'Steve McConnell', isbn: '9780735619678', genre: 'Software Engineering', category: 'technical', description: 'A practical handbook of software construction techniques.', totalPages: 960, totalChapters: 35, coverImage: coverFromIsbn('9780735619678'), averageRating: 0, ratingsCount: 0 },
  { title: 'Refactoring', author: 'Martin Fowler', isbn: '9780134757599', genre: 'Software Engineering', category: 'technical', description: 'Improving the design of existing code through safe refactoring.', totalPages: 448, totalChapters: 12, coverImage: coverFromIsbn('9780134757599'), averageRating: 0, ratingsCount: 0 },
  { title: 'The Art of Computer Programming', author: 'Donald Knuth', isbn: '9780201896831', genre: 'Algorithms', category: 'technical', description: 'The classic multi-volume work on fundamental algorithms.', totalPages: 672, totalChapters: 12, coverImage: coverFromIsbn('9780201896831'), averageRating: 0, ratingsCount: 0 },
  { title: 'Eloquent JavaScript', author: 'Marijn Haverbeke', isbn: '9781593279509', genre: 'JavaScript', category: 'technical', description: 'A modern introduction to programming with JavaScript.', totalPages: 472, totalChapters: 21, coverImage: coverFromIsbn('9781593279509'), averageRating: 0, ratingsCount: 0 },
  { title: 'Deep Learning', author: 'Goodfellow, Bengio, Courville', isbn: '9780262035613', genre: 'Machine Learning', category: 'technical', description: 'The definitive textbook on deep learning theory and practice.', totalPages: 800, totalChapters: 20, coverImage: coverFromIsbn('9780262035613'), averageRating: 0, ratingsCount: 0 },
  { title: 'Designing Data-Intensive Applications', author: 'Martin Kleppmann', isbn: '9781449373320', genre: 'Distributed Systems', category: 'technical', description: 'The big ideas behind reliable, scalable, and maintainable systems.', totalPages: 616, totalChapters: 12, coverImage: coverFromIsbn('9781449373320'), averageRating: 0, ratingsCount: 0 },
  { title: 'The Linux Command Line', author: 'William Shotts', isbn: '9781593279523', genre: 'Linux', category: 'technical', description: 'A complete introduction to the Linux command line interface.', totalPages: 480, totalChapters: 36, coverImage: coverFromIsbn('9781593279523'), averageRating: 0, ratingsCount: 0 },
  { title: 'Computer Networks', author: 'Andrew Tanenbaum', isbn: '9780132126953', genre: 'Networking', category: 'technical', description: 'A comprehensive guide to modern computer networking.', totalPages: 960, totalChapters: 9, coverImage: coverFromIsbn('9780132126953'), averageRating: 0, ratingsCount: 0 },
  { title: 'Operating System Concepts', author: 'Silberschatz', isbn: '9781118063330', genre: 'Operating Systems', category: 'technical', description: 'The definitive textbook on operating systems, known as the Dinosaur Book.', totalPages: 976, totalChapters: 26, coverImage: coverFromIsbn('9781118063330'), averageRating: 0, ratingsCount: 0 },
  { title: 'Database System Concepts', author: 'Silberschatz', isbn: '9780073523323', genre: 'Databases', category: 'technical', description: 'Comprehensive coverage of database design and implementation.', totalPages: 1376, totalChapters: 32, coverImage: coverFromIsbn('9780073523323'), averageRating: 0, ratingsCount: 0 },
  { title: 'Artificial Intelligence: A Modern Approach', author: 'Russell', isbn: '9780136042594', genre: 'Artificial Intelligence', category: 'technical', description: 'The leading textbook in artificial intelligence used worldwide.', totalPages: 1132, totalChapters: 28, coverImage: coverFromIsbn('9780136042594'), averageRating: 0, ratingsCount: 0 }
];

const COVER_URL_REGEX = /^https:\/\/covers\.openlibrary\.org\/b\/isbn\/([0-9Xx]+)-L\.jpg$/;

const verifySeed = async () => {
  const seeded = await Book.find().sort({ title: 1 });
  let passCount = 0;
  let issueCount = 0;

  seeded.forEach((b) => {
    const cover = (b.coverImage || '').trim();
    const pages = b.totalPages;
    const chapters = b.totalChapters;

    const coverOk = Boolean(cover) && !cover.includes('undefined') && !cover.includes('null');
    const pagesOk = typeof pages === 'number' && pages > 0;
    const chaptersOk = typeof chapters === 'number' && chapters > 0;

    const isValidCoverUrl = COVER_URL_REGEX.test(cover);
    const coverStatus = coverOk && isValidCoverUrl ? 'OK' : coverOk ? 'INVALID' : 'MISSING';
    const pagesStatus = pagesOk ? pages : pages ? pages : 'MISSING';
    const chaptersStatus = chaptersOk ? chapters : chapters ? chapters : 'MISSING';

    const rowPass = coverOk && isValidCoverUrl && pagesOk && chaptersOk;
    if (rowPass) passCount += 1;
    else issueCount += 1;

    const symbol = rowPass ? '✅' : '❌';
    console.log(
      `${symbol} ${b.title} — Cover: ${coverStatus} | Pages: ${pagesStatus} | Chapters: ${chaptersStatus}`
    );

    if (coverOk && !isValidCoverUrl) {
      console.log(`⚠️  ${b.title} has invalid cover URL: ${cover}`);
    }
  });

  console.log(`✅ ${passCount}/${seeded.length} books passed verification`);
  if (issueCount > 0) {
    console.log(`❌ ${issueCount} books have missing data — fix manually`);
  }
};

const seed = async () => {
  try {
    await connectDB();
    await Book.deleteMany({});
    await Book.insertMany(books);
    const novelsCount = books.filter((b) => b.category === 'novel').length;
    const technicalCount = books.filter((b) => b.category === 'technical').length;
    console.log(
      `Seeded ${novelsCount} novels and ${technicalCount} technical books successfully`
    );
    await verifySeed();
  } catch (err) {
    console.error('Seeding error:', err.message);
  } finally {
    try {
      await mongoose.connection.close();
    } catch {
      // ignore
    }
  }
};

seed();

