require('dotenv').config();

const connectDB = require('../config/db');
const Book = require('../models/Book');

const books = [
  {
    title: 'Clean Code',
    author: 'Robert C. Martin',
    coverImage:
      'https://images-na.ssl-images-amazon.com/images/I/41xShlnTZTL._SX374_BO1,204,203,200_.jpg',
    description: 'A Handbook of Agile Software Craftsmanship.',
    summary:
      'Clean Code explores the practices and principles that lead to readable, maintainable, and flexible software.\n' +
      'Through a series of case studies and refactorings, Robert C. Martin shows how seemingly working code can be improved.\n' +
      'The book emphasizes naming, functions, error handling, and testing as core building blocks of quality.\n' +
      'It challenges developers to treat code as a craft, with discipline and care taken at every step.',
    category: 'technical',
    totalPages: 464,
    totalChapters: 17
  },
  {
    title: 'The Pragmatic Programmer',
    author: 'Andrew Hunt, David Thomas',
    coverImage:
      'https://images-na.ssl-images-amazon.com/images/I/41as+WafrFL._SX380_BO1,204,203,200_.jpg',
    description: 'Your journey to mastery, 20th Anniversary Edition.',
    summary:
      'The Pragmatic Programmer is a guide to thinking and working like a professional developer.\n' +
      'It covers topics from architectural thinking to debugging, automation, and personal career growth.\n' +
      'The authors present timeless tips, short lessons, and memorable analogies to shape everyday decisions.\n' +
      'The result is a toolkit of habits and practices that help engineers write better software and stay adaptable.',
    category: 'technical',
    totalPages: 352,
    totalChapters: 13
  },
  {
    title: 'Eloquent JavaScript',
    author: 'Marijn Haverbeke',
    coverImage: 'https://eloquentjavascript.net/img/cover.jpg',
    description: 'A Modern Introduction to Programming.',
    summary:
      'Eloquent JavaScript introduces the JavaScript language through rich, hands-on examples and exercises.\n' +
      'It teaches fundamental programming concepts like functions, data structures, and higher-order functions.\n' +
      'Later chapters explore the browser, asynchronous programming, and building real-world projects.\n' +
      'The tone is conversational yet precise, encouraging experimentation and deep understanding.',
    category: 'technical',
    totalPages: 472,
    totalChapters: 21
  },
  {
    title: 'You Don’t Know JS Yet',
    author: 'Kyle Simpson',
    coverImage:
      'https://images-na.ssl-images-amazon.com/images/I/51bRhyVTVGL._SX331_BO1,204,203,200_.jpg',
    description:
      'A deep dive into the core mechanisms of the JavaScript language.',
    summary:
      'You Don’t Know JS Yet is a series devoted to mastering how JavaScript actually works under the hood.\n' +
      'Rather than focusing on frameworks, it explains scopes, closures, coercion, and the type system in detail.\n' +
      'Each chapter peels back another layer of abstraction, revealing the design decisions of the language.\n' +
      'Readers come away with a mental model that makes debugging and reasoning about code far easier.',
    category: 'technical',
    totalPages: 350,
    totalChapters: 10
  },
  {
    title: 'Design Patterns: Elements of Reusable Object-Oriented Software',
    author: 'Erich Gamma, Richard Helm, Ralph Johnson, John Vlissides',
    coverImage:
      'https://images-na.ssl-images-amazon.com/images/I/51kuc0iWo5L._SX342_SY445_QL70_ML2_.jpg',
    description: 'Classic book cataloging common software design patterns.',
    summary:
      'Design Patterns catalogs proven solutions to recurring problems in object-oriented software design.\n' +
      'It introduces patterns such as Singleton, Observer, and Factory, explaining where and how to apply them.\n' +
      'Each pattern includes motivations, structure diagrams, and trade-offs to consider.\n' +
      'The book encourages developers to think in terms of reusable abstractions instead of ad‑hoc structures.',
    category: 'technical',
    totalPages: 395,
    totalChapters: 16
  },
  {
    title: 'Refactoring: Improving the Design of Existing Code',
    author: 'Martin Fowler',
    coverImage:
      'https://images-na.ssl-images-amazon.com/images/I/41uPjEenkFL._SX396_BO1,204,203,200_.jpg',
    description: 'Techniques for refactoring and improving codebases.',
    summary:
      'Refactoring focuses on safely changing existing code to improve its structure without altering behavior.\n' +
      'It presents a vocabulary of refactorings, each with mechanics, motivations, and examples.\n' +
      'The book demonstrates how incremental changes, guided by tests, can tame even complex legacy systems.\n' +
      'It promotes a culture where continuous improvement is part of everyday development.',
    category: 'technical',
    totalPages: 448,
    totalChapters: 11
  },
  {
    title: 'Introduction to Algorithms',
    author: 'Thomas H. Cormen et al.',
    coverImage:
      'https://images-na.ssl-images-amazon.com/images/I/41SN13hZ5CL._SX396_BO1,204,203,200_.jpg',
    description: 'Comprehensive textbook on algorithms.',
    summary:
      'Introduction to Algorithms is a foundational textbook covering algorithms and data structures in depth.\n' +
      'It combines rigorous mathematical analysis with readable explanations and pseudocode.\n' +
      'Topics range from sorting and graph algorithms to dynamic programming and NP‑completeness.\n' +
      'It serves as both a course text and a long‑term reference for practitioners.',
    category: 'technical',
    totalPages: 1312,
    totalChapters: 35
  },
  {
    title: 'Cracking the Coding Interview',
    author: 'Gayle Laakmann McDowell',
    coverImage:
      'https://images-na.ssl-images-amazon.com/images/I/41-sN-mzwKL._SX348_BO1,204,203,200_.jpg',
    description: '189 programming questions and solutions.',
    summary:
      'Cracking the Coding Interview prepares developers for technical interviews at top companies.\n' +
      'It includes data structure and algorithm problems with detailed, step‑by‑step solutions.\n' +
      'Beyond coding, it offers advice on interview strategy, resumes, and communication.\n' +
      'The book helps candidates build confidence through practice and structured thinking.',
    category: 'technical',
    totalPages: 706,
    totalChapters: 17
  },
  {
    title: 'The Clean Coder',
    author: 'Robert C. Martin',
    coverImage:
      'https://images-na.ssl-images-amazon.com/images/I/41-sN-mzwKL._SX380_BO1,204,203,200_.jpg',
    description: 'A Code of Conduct for Professional Programmers.',
    summary:
      'The Clean Coder explores the ethics and professional expectations of being a software developer.\n' +
      'It covers topics like saying no, managing commitments, testing, and working with teammates.\n' +
      'Through stories and guidance, Robert C. Martin portrays professionalism as a daily discipline.\n' +
      'It encourages engineers to take responsibility for quality, time, and communication.',
    category: 'technical',
    totalPages: 256,
    totalChapters: 14
  },
  {
    title: 'Domain-Driven Design',
    author: 'Eric Evans',
    coverImage:
      'https://images-na.ssl-images-amazon.com/images/I/41xShlnTZTL._SX374_BO1,204,203,200_.jpg',
    description: 'Tackling complexity in the heart of software.',
    summary:
      'Domain‑Driven Design presents a way to handle complex software by focusing on the core domain.\n' +
      'It introduces concepts like bounded contexts, ubiquitous language, and aggregates.\n' +
      'The book shows how close collaboration between developers and domain experts shapes better models.\n' +
      'Its ideas influence modern architectures, from microservices to rich domain layers.',
    category: 'technical',
    totalPages: 560,
    totalChapters: 16
  },
  {
    title: 'Harry Potter and the Sorcerer\'s Stone',
    author: 'J.K. Rowling',
    coverImage:
      'https://images-na.ssl-images-amazon.com/images/I/51UoqRAxwEL._SX331_BO1,204,203,200_.jpg',
    description: 'The first book in the Harry Potter series.',
    summary:
      "Harry Potter and the Sorcerer’s Stone introduces a young boy who discovers he is a wizard.\n" +
      'Swept away to Hogwarts School of Witchcraft and Wizardry, he finds friendship and belonging.\n' +
      'Mystery surrounds a hidden stone with incredible power and the dark wizard who seeks it.\n' +
      'The story blends wonder, humor, and danger as Harry confronts his past and his destiny.',
    category: 'novel',
    totalPages: 320,
    totalChapters: 17
  },
  {
    title: 'Harry Potter and the Chamber of Secrets',
    author: 'J.K. Rowling',
    coverImage:
      'https://images-na.ssl-images-amazon.com/images/I/51kzUZ6iuDL._SX331_BO1,204,203,200_.jpg',
    description: 'The second book in the Harry Potter series.',
    summary:
      'In Harry Potter and the Chamber of Secrets, mysterious attacks leave students at Hogwarts petrified.\n' +
      'Rumors of a hidden chamber and an ancient monster create fear throughout the school.\n' +
      'Harry, Ron, and Hermione investigate clues from ghosts, spiders, and enchanted diaries.\n' +
      'The story deepens the lore of Hogwarts while exploring prejudice and courage.',
    category: 'novel',
    totalPages: 341,
    totalChapters: 18
  },
  {
    title: 'Harry Potter and the Prisoner of Azkaban',
    author: 'J.K. Rowling',
    coverImage:
      'https://images-na.ssl-images-amazon.com/images/I/51Dfqo6jR5L._SX331_BO1,204,203,200_.jpg',
    description: 'The third book in the Harry Potter series.',
    summary:
      'Harry Potter and the Prisoner of Azkaban revolves around the escape of Sirius Black from Azkaban.\n' +
      'Dementors guard Hogwarts while whispers suggest Black is hunting Harry.\n' +
      'Time‑turners, Patronus charms, and shocking revelations reshape Harry’s understanding of his family.\n' +
      'The book balances darker themes with humor and rich character development.',
    category: 'novel',
    totalPages: 435,
    totalChapters: 22
  },
  {
    title: 'The Alchemist',
    author: 'Paulo Coelho',
    coverImage:
      'https://images-na.ssl-images-amazon.com/images/I/51Z0nLAfLmL._SX329_BO1,204,203,200_.jpg',
    description: 'A fable about following your dream.',
    summary:
      'The Alchemist follows Santiago, a shepherd who dreams of finding treasure by the Egyptian pyramids.\n' +
      'Along the way he meets a king, a crystal merchant, an alchemist, and the desert itself as a teacher.\n' +
      'The story weaves spiritual lessons about listening to one’s heart and recognizing omens.\n' +
      'It invites readers to consider what personal legends they might be called to pursue.',
    category: 'novel',
    totalPages: 208,
    totalChapters: 10
  },
  {
    title: 'The Hobbit',
    author: 'J.R.R. Tolkien',
    coverImage:
      'https://images-na.ssl-images-amazon.com/images/I/41aQPTCmeVL._SX331_BO1,204,203,200_.jpg',
    description:
      'A fantasy novel and prelude to The Lord of the Rings.',
    summary:
      'The Hobbit tells the story of Bilbo Baggins, a reluctant adventurer drawn into a quest with dwarves.\n' +
      'They journey to reclaim the Lonely Mountain and its treasure from the dragon Smaug.\n' +
      'Bilbo’s encounters with trolls, elves, and a mysterious ring transform him from timid to brave.\n' +
      'The tale is charming, humorous, and sets the stage for epic events to come.',
    category: 'novel',
    totalPages: 320,
    totalChapters: 19
  },
  {
    title: 'The Lord of the Rings: The Fellowship of the Ring',
    author: 'J.R.R. Tolkien',
    coverImage:
      'https://images-na.ssl-images-amazon.com/images/I/51Qvs9i5a%2BL._SX331_BO1,204,203,200_.jpg',
    description: 'First volume of The Lord of the Rings.',
    summary:
      'The Fellowship of the Ring begins the epic quest to destroy the One Ring.\n' +
      'Frodo Baggins inherits the ring and must leave the Shire to keep it from Sauron.\n' +
      'A diverse fellowship of men, elves, dwarves, and hobbits forms to aid him.\n' +
      'The journey explores friendship, sacrifice, and the heavy cost of power.',
    category: 'novel',
    totalPages: 480,
    totalChapters: 22
  },
  {
    title: '1984',
    author: 'George Orwell',
    coverImage:
      'https://images-na.ssl-images-amazon.com/images/I/41IXWZ8EMTL._SX324_BO1,204,203,200_.jpg',
    description:
      'Dystopian social science fiction novel and cautionary tale.',
    summary:
      '1984 portrays a totalitarian society where Big Brother watches every move.\n' +
      'Winston Smith works at the Ministry of Truth, rewriting history to fit the Party’s narrative.\n' +
      'As he begins to question the system, he risks love, sanity, and life itself.\n' +
      'The novel explores surveillance, propaganda, and the fragility of freedom.',
    category: 'novel',
    totalPages: 328,
    totalChapters: 24
  },
  {
    title: 'Brave New World',
    author: 'Aldous Huxley',
    coverImage:
      'https://images-na.ssl-images-amazon.com/images/I/41E2E1vDLyL._SX324_BO1,204,203,200_.jpg',
    description:
      'Science fiction novel set in a futuristic World State.',
    summary:
      'Brave New World imagines a future where human beings are engineered and conditioned for stability.\n' +
      'Pleasure, distraction, and rigid social roles keep citizens compliant and content.\n' +
      'When outsiders challenge this world, tensions arise between individuality and control.\n' +
      'The book raises questions about happiness, freedom, and what makes us truly human.',
    category: 'novel',
    totalPages: 288,
    totalChapters: 18
  },
  {
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    coverImage:
      'https://images-na.ssl-images-amazon.com/images/I/51IXWZ8EMTL._SX307_BO1,204,203,200_.jpg',
    description: 'Novel about racial injustice in the Deep South.',
    summary:
      'To Kill a Mockingbird is told through the eyes of Scout Finch in a small Southern town.\n' +
      'Her father, Atticus, defends a Black man unjustly accused of a serious crime.\n' +
      'The story weaves childhood adventures with a powerful critique of prejudice and injustice.\n' +
      'It highlights empathy, moral courage, and the loss of innocence.',
    category: 'novel',
    totalPages: 336,
    totalChapters: 31
  },
  {
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    coverImage:
      'https://images-na.ssl-images-amazon.com/images/I/41M9bZkK9vL._SX320_BO1,204,203,200_.jpg',
    description:
      'Novel set in the Jazz Age that tells the story of Jay Gatsby.',
    summary:
      'The Great Gatsby follows Nick Carraway as he becomes entangled in the world of Jay Gatsby.\n' +
      'Lavish parties, forbidden love, and whispered rumors surround Gatsby’s mysterious past.\n' +
      'Beneath the glamour lies a critique of the American Dream and hollow wealth.\n' +
      'The prose is lyrical, capturing both beauty and disillusionment.',
    category: 'novel',
    totalPages: 180,
    totalChapters: 9
  },
  {
    title: 'Deep Work',
    author: 'Cal Newport',
    coverImage:
      'https://images-na.ssl-images-amazon.com/images/I/41gYUpiFZ1L._SX329_BO1,204,203,200_.jpg',
    description: 'Rules for focused success in a distracted world.',
    summary:
      'Deep Work argues that the ability to focus without distraction is a rare and valuable skill.\n' +
      'Cal Newport explains how deep work leads to higher quality output and personal satisfaction.\n' +
      'He contrasts it with shallow work and offers practical strategies for cultivating focus.\n' +
      'The book is part manifesto, part manual for thriving in a noisy world.',
    category: 'technical',
    totalPages: 304,
    totalChapters: 14
  },
  {
    title: 'Soft Skills: The software developer’s life manual',
    author: 'John Sonmez',
    coverImage:
      'https://images-na.ssl-images-amazon.com/images/I/41LIuorvGkL._SX396_BO1,204,203,200_.jpg',
    description:
      'Guide to a well-rounded, productive life as a developer.',
    summary:
      'Soft Skills is a life manual for software developers that goes beyond code.\n' +
      'It covers career strategy, personal branding, finances, fitness, and relationships.\n' +
      'The short, practical chapters encourage incremental improvements across many areas of life.\n' +
      'It treats developers as whole people, not just coders.',
    category: 'technical',
    totalPages: 504,
    totalChapters: 71
  },
  {
    title: 'Working Effectively with Legacy Code',
    author: 'Michael Feathers',
    coverImage:
      'https://images-na.ssl-images-amazon.com/images/I/51Jhs5cTg-L._SX396_BO1,204,203,200_.jpg',
    description:
      'Strategies for safely and effectively changing legacy code.',
    summary:
      'Working Effectively with Legacy Code tackles the challenge of changing systems with little or no tests.\n' +
      'It introduces techniques for safely inserting seams, characterizing behavior, and adding tests.\n' +
      'The book is highly practical, with patterns organized around real‑world problems.\n' +
      'It empowers developers to improve legacy systems instead of fearing them.',
    category: 'technical',
    totalPages: 456,
    totalChapters: 18
  },
  {
    title: 'The Phoenix Project',
    author: 'Gene Kim, Kevin Behr, George Spafford',
    coverImage:
      'https://images-na.ssl-images-amazon.com/images/I/51UoqRAxwEL._SX331_BO1,204,203,200_.jpg',
    description:
      'A novel about IT, DevOps, and helping your business win.',
    summary:
      'The Phoenix Project is a novel that follows Bill Palmer, an IT manager at a struggling company.\n' +
      'Facing constant outages and chaos, he is tasked with saving a critical project.\n' +
      'Guided by an enigmatic mentor, Bill learns principles of DevOps and lean thinking.\n' +
      'The story shows how improving flow and collaboration can transform both IT and the business.',
    category: 'novel',
    totalPages: 432,
    totalChapters: 31
  },
  {
    title: 'The Mythical Man-Month',
    author: 'Frederick P. Brooks Jr.',
    coverImage:
      'https://images-na.ssl-images-amazon.com/images/I/41ZgVQh0b5L._SX342_SY445_QL70_ML2_.jpg',
    description: 'Essays on software engineering.',
    summary:
      'The Mythical Man‑Month collects essays about the realities of large software projects.\n' +
      'Fred Brooks examines schedule slips, communication overhead, and the fallacy of adding manpower.\n' +
      'The famous law that bearing a late software project makes it later still is explored in depth.\n' +
      'Many insights remain strikingly relevant to modern development teams.',
    category: 'technical',
    totalPages: 322,
    totalChapters: 20
  }
];

const seed = async () => {
  try {
    await connectDB();
    await Book.deleteMany({});
    await Book.insertMany(books);
    console.log('Seeded books successfully');
    process.exit(0);
  } catch (err) {
    console.error('Seeding error:', err.message);
    process.exit(1);
  }
};

seed();

