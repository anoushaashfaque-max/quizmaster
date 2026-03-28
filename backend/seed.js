const mongoose = require("mongoose");
const Quiz = require("./models/Quiz");
const Question = require("./models/Question");
const dotenv = require("dotenv");

dotenv.config();

// 10 Subjects with 10 MCQs each
const quizzesData = [
  { title: "HTML5 Mastery", category: "Web Development", difficulty: "Easy", timeLimit: 10, description: "Test your HTML5 knowledge" },
  { title: "CSS3 Fundamentals", category: "Web Development", difficulty: "Easy", timeLimit: 10, description: "Master CSS3 concepts" },
  { title: "JavaScript Core", category: "Programming", difficulty: "Medium", timeLimit: 12, description: "Essential JavaScript concepts" },
  { title: "React.js Essentials", category: "Frontend", difficulty: "Medium", timeLimit: 15, description: "React hooks, state, components" },
  { title: "Node.js Basics", category: "Backend", difficulty: "Medium", timeLimit: 12, description: "Node.js runtime and APIs" },
  { title: "MongoDB Interview", category: "Database", difficulty: "Medium", timeLimit: 10, description: "MongoDB queries and concepts" },
  { title: "SQL Fundamentals", category: "Database", difficulty: "Easy", timeLimit: 10, description: "SQL queries and joins" },
  { title: "Git & GitHub", category: "DevOps", difficulty: "Easy", timeLimit: 8, description: "Version control commands" },
  { title: "Data Structures", category: "DSA", difficulty: "Hard", timeLimit: 20, description: "Arrays, trees, graphs, algorithms" },
  { title: "System Design", category: "Architecture", difficulty: "Hard", timeLimit: 15, description: "Scalability and architecture" }
];

// HTML5 Questions (10)
const htmlQuestions = [
  { question: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyper Transfer Markup Language", "Home Tool Markup Language"], correctAnswer: 0, explanation: "HTML stands for Hyper Text Markup Language" },
  { question: "Which tag is used for the main heading?", options: ["<h1>", "<head>", "<heading>", "<header>"], correctAnswer: 0, explanation: "<h1> is the main heading tag" },
  { question: "What does <br> tag do?", options: ["Line break", "Bold text", "Big text", "Break page"], correctAnswer: 0, explanation: "<br> creates a line break" },
  { question: "Which attribute is used for links?", options: ["href", "src", "link", "url"], correctAnswer: 0, explanation: "href attribute specifies the link URL" },
  { question: "What is the correct doctype for HTML5?", options: ["<!DOCTYPE html>", "<!DOCTYPE HTML5>", "<!DOCTYPE>", "<!DOCTYPE html PUBLIC>"], correctAnswer: 0, explanation: "<!DOCTYPE html> is the HTML5 doctype" },
  { question: "Which tag creates a paragraph?", options: ["<p>", "<para>", "<pg>", "<paragraph>"], correctAnswer: 0, explanation: "<p> tag defines a paragraph" },
  { question: "What is the correct way to add an image?", options: ["<img src='image.jpg'>", "<image src='image.jpg'>", "<img href='image.jpg'>", "<pic src='image.jpg'>"], correctAnswer: 0, explanation: "Use <img> tag with src attribute" },
  { question: "Which tag creates an unordered list?", options: ["<ul>", "<ol>", "<li>", "<list>"], correctAnswer: 0, explanation: "<ul> creates unordered list" },
  { question: "What does CSS stand for?", options: ["Cascading Style Sheets", "Computer Style Sheets", "Creative Style Sheets", "Colorful Style Sheets"], correctAnswer: 0, explanation: "CSS stands for Cascading Style Sheets" },
  { question: "Which tag is used for JavaScript?", options: ["<script>", "<js>", "<javascript>", "<code>"], correctAnswer: 0, explanation: "<script> tag embeds JavaScript" }
];

// CSS3 Questions (10)
const cssQuestions = [
  { question: "What does CSS stand for?", options: ["Cascading Style Sheets", "Computer Style Sheets", "Creative Style Sheets", "Colorful Style Sheets"], correctAnswer: 0, explanation: "CSS stands for Cascading Style Sheets" },
  { question: "Which property changes text color?", options: ["color", "text-color", "font-color", "foreground"], correctAnswer: 0, explanation: "color property changes text color" },
  { question: "How to select an element with id 'header'?", options: ["#header", ".header", "header", "*header"], correctAnswer: 0, explanation: "#header selects by ID" },
  { question: "How to select elements with class 'box'?", options: [".box", "#box", "box", "*box"], correctAnswer: 0, explanation: ".box selects by class" },
  { question: "Which property creates flexbox?", options: ["display: flex", "display: block", "display: grid", "flex: true"], correctAnswer: 0, explanation: "display: flex creates flex container" },
  { question: "What is the default position value?", options: ["static", "relative", "absolute", "fixed"], correctAnswer: 0, explanation: "static is default position" },
  { question: "Which property adds shadow to text?", options: ["text-shadow", "shadow", "box-shadow", "font-shadow"], correctAnswer: 0, explanation: "text-shadow adds shadow to text" },
  { question: "What does 'margin: auto' do?", options: ["Center horizontally", "Center vertically", "Add automatic margin", "No effect"], correctAnswer: 0, explanation: "margin: auto centers block elements horizontally" },
  { question: "Which unit is relative to viewport width?", options: ["vw", "vh", "%", "em"], correctAnswer: 0, explanation: "vw is viewport width unit" },
  { question: "What does 'z-index' control?", options: ["Stack order", "Opacity", "Position", "Size"], correctAnswer: 0, explanation: "z-index controls stacking order" }
];

// JavaScript Questions (10)
const jsQuestions = [
  { question: "What is the correct way to declare a variable?", options: ["let x;", "variable x;", "v x;", "declare x;"], correctAnswer: 0, explanation: "let, const, var are used" },
  { question: "Which is not a JS data type?", options: ["integer", "string", "boolean", "undefined"], correctAnswer: 0, explanation: "integer is not a JS type (number is)" },
  { question: "What does '===' operator do?", options: ["Strict equality", "Assignment", "Comparison", "Logical AND"], correctAnswer: 0, explanation: "=== checks value and type" },
  { question: "How to write a function?", options: ["function myFunc() {}", "def myFunc()", "func myFunc()", "create myFunc()"], correctAnswer: 0, explanation: "function keyword is used" },
  { question: "What is an array?", options: ["List of items", "Single value", "Function", "Object"], correctAnswer: 0, explanation: "Array stores multiple values" },
  { question: "How to add an item to array?", options: ["push()", "add()", "append()", "insert()"], correctAnswer: 0, explanation: "push() adds to end" },
  { question: "What does 'map()' return?", options: ["New array", "Modified array", "Original array", "Boolean"], correctAnswer: 0, explanation: "map() returns a new array" },
  { question: "What is a promise?", options: ["Async operation", "Sync operation", "Function", "Variable"], correctAnswer: 0, explanation: "Promise handles async operations" },
  { question: "How to handle errors?", options: ["try/catch", "if/else", "switch", "loop"], correctAnswer: 0, explanation: "try/catch handles errors" },
  { question: "What is the DOM?", options: ["Document Object Model", "Data Object Model", "Document Oriented Model", "Digital Object Model"], correctAnswer: 0, explanation: "DOM is Document Object Model" }
];

// React Questions (10)
const reactQuestions = [
  { question: "What is React?", options: ["JavaScript library", "Framework", "Database", "Language"], correctAnswer: 0, explanation: "React is a JS library for UI" },
  { question: "What is JSX?", options: ["JavaScript XML", "Java Syntax", "JSON XML", "JS Extension"], correctAnswer: 0, explanation: "JSX is JavaScript XML syntax" },
  { question: "Which hook manages state?", options: ["useState", "useEffect", "useContext", "useReducer"], correctAnswer: 0, explanation: "useState manages state" },
  { question: "What does useEffect do?", options: ["Side effects", "State updates", "Rendering", "Events"], correctAnswer: 0, explanation: "useEffect handles side effects" },
  { question: "What is a component?", options: ["Reusable UI piece", "Function", "Class", "Module"], correctAnswer: 0, explanation: "Component is reusable UI" },
  { question: "What are props?", options: ["Read-only data", "State", "Variables", "Functions"], correctAnswer: 0, explanation: "Props are read-only" },
  { question: "What is virtual DOM?", options: ["Lightweight copy", "Real DOM", "Browser DOM", "Shadow DOM"], correctAnswer: 0, explanation: "Virtual DOM is lightweight copy" },
  { question: "How to pass data to component?", options: ["Props", "State", "Context", "Redux"], correctAnswer: 0, explanation: "Props pass data" },
  { question: "What is the key prop?", options: ["Unique identifier", "Style", "Class", "ID"], correctAnswer: 0, explanation: "Key helps React identify items" },
  { question: "What is Redux?", options: ["State management", "Routing", "Styling", "Testing"], correctAnswer: 0, explanation: "Redux manages global state" }
];

// Node.js Questions (10)
const nodeQuestions = [
  { question: "What is Node.js?", options: ["JavaScript runtime", "Framework", "Database", "Language"], correctAnswer: 0, explanation: "Node.js runs JS on server" },
  { question: "Which module creates server?", options: ["http", "fs", "path", "os"], correctAnswer: 0, explanation: "http module creates server" },
  { question: "What does npm stand for?", options: ["Node Package Manager", "New Project Manager", "Node Project Module", "Network Package Manager"], correctAnswer: 0, explanation: "npm is Node Package Manager" },
  { question: "How to read a file?", options: ["fs.readFile()", "file.read()", "read.file()", "fs.read()"], correctAnswer: 0, explanation: "fs.readFile() reads files" },
  { question: "What is Express?", options: ["Web framework", "Database", "ORM", "Template engine"], correctAnswer: 0, explanation: "Express is web framework" },
  { question: "What is middleware?", options: ["Request handler", "Database", "Route", "Controller"], correctAnswer: 0, explanation: "Middleware handles requests" },
  { question: "What is process.env?", options: ["Environment variables", "Process ID", "Memory", "CPU"], correctAnswer: 0, explanation: "process.env stores environment variables" },
  { question: "What is callback hell?", options: ["Nested callbacks", "Error handling", "Async/await", "Promises"], correctAnswer: 0, explanation: "Nested callbacks cause callback hell" },
  { question: "What is event loop?", options: ["Handles async ops", "Event handler", "Loop", "Iterator"], correctAnswer: 0, explanation: "Event loop handles async operations" },
  { question: "What is clustering?", options: ["Multiple processes", "Single thread", "Database", "Cache"], correctAnswer: 0, explanation: "Clustering uses multiple processes" }
];

// MongoDB Questions (10)
const mongoQuestions = [
  { question: "What is MongoDB?", options: ["NoSQL database", "SQL database", "Graph database", "Key-value store"], correctAnswer: 0, explanation: "MongoDB is NoSQL database" },
  { question: "What is a document?", options: ["JSON-like object", "Table row", "Column", "Index"], correctAnswer: 0, explanation: "Document is JSON-like object" },
  { question: "What is a collection?", options: ["Group of documents", "Database", "Table", "Index"], correctAnswer: 0, explanation: "Collection groups documents" },
  { question: "What is _id?", options: ["Primary key", "Foreign key", "Index", "Unique field"], correctAnswer: 0, explanation: "_id is primary key" },
  { question: "How to find documents?", options: ["find()", "select()", "get()", "search()"], correctAnswer: 0, explanation: "find() retrieves documents" },
  { question: "What is aggregation?", options: ["Data processing", "Indexing", "Querying", "Updating"], correctAnswer: 0, explanation: "Aggregation processes data" },
  { question: "What is indexing?", options: ["Improves query speed", "Stores data", "Deletes data", "Updates data"], correctAnswer: 0, explanation: "Indexes improve query performance" },
  { question: "What is sharding?", options: ["Horizontal scaling", "Vertical scaling", "Backup", "Replication"], correctAnswer: 0, explanation: "Sharding distributes data" },
  { question: "What is replica set?", options: ["Data replication", "Backup", "Index", "Query"], correctAnswer: 0, explanation: "Replica set copies data" },
  { question: "What is Mongoose?", options: ["ODM library", "Database", "Query language", "Driver"], correctAnswer: 0, explanation: "Mongoose is ODM for MongoDB" }
];

// SQL Questions (10)
const sqlQuestions = [
  { question: "What does SQL stand for?", options: ["Structured Query Language", "Standard Query Language", "Simple Query Language", "System Query Language"], correctAnswer: 0, explanation: "SQL is Structured Query Language" },
  { question: "Which command retrieves data?", options: ["SELECT", "GET", "FETCH", "RETRIEVE"], correctAnswer: 0, explanation: "SELECT retrieves data" },
  { question: "What is a primary key?", options: ["Unique identifier", "Foreign key", "Index", "Constraint"], correctAnswer: 0, explanation: "Primary key uniquely identifies rows" },
  { question: "What is a foreign key?", options: ["References another table", "Primary key", "Unique key", "Index"], correctAnswer: 0, explanation: "Foreign key links tables" },
  { question: "What does JOIN do?", options: ["Combine tables", "Split tables", "Delete tables", "Update tables"], correctAnswer: 0, explanation: "JOIN combines tables" },
  { question: "What is INNER JOIN?", options: ["Matching rows", "All rows", "Left rows", "Right rows"], correctAnswer: 0, explanation: "INNER JOIN returns matching rows" },
  { question: "What is GROUP BY?", options: ["Groups rows", "Sorts rows", "Filters rows", "Limits rows"], correctAnswer: 0, explanation: "GROUP BY groups rows" },
  { question: "What is HAVING?", options: ["Filters groups", "Filters rows", "Sorts groups", "Limits groups"], correctAnswer: 0, explanation: "HAVING filters groups" },
  { question: "What is normalization?", options: ["Reduce redundancy", "Increase speed", "Add indexes", "Create tables"], correctAnswer: 0, explanation: "Normalization reduces data redundancy" },
  { question: "What is ACID?", options: ["Transaction properties", "Database types", "Query types", "Index types"], correctAnswer: 0, explanation: "ACID ensures transaction reliability" }
];

// Git Questions (10)
const gitQuestions = [
  { question: "What is Git?", options: ["Version control", "Database", "Framework", "Language"], correctAnswer: 0, explanation: "Git is version control system" },
  { question: "What is a repository?", options: ["Project storage", "File", "Folder", "Branch"], correctAnswer: 0, explanation: "Repository stores project files" },
  { question: "What does 'git commit' do?", options: ["Save changes", "Push changes", "Pull changes", "Merge changes"], correctAnswer: 0, explanation: "Commit saves changes locally" },
  { question: "What does 'git push' do?", options: ["Upload to remote", "Download from remote", "Save locally", "Create branch"], correctAnswer: 0, explanation: "Push uploads to remote" },
  { question: "What does 'git pull' do?", options: ["Download and merge", "Upload", "Commit", "Branch"], correctAnswer: 0, explanation: "Pull downloads and merges" },
  { question: "What is a branch?", options: ["Parallel development", "Main code", "Tag", "Commit"], correctAnswer: 0, explanation: "Branch allows parallel development" },
  { question: "What does 'git merge' do?", options: ["Combine branches", "Delete branch", "Create branch", "Switch branch"], correctAnswer: 0, explanation: "Merge combines branches" },
  { question: "What is GitHub?", options: ["Hosting service", "Git client", "Database", "Framework"], correctAnswer: 0, explanation: "GitHub hosts Git repositories" },
  { question: "What is a pull request?", options: ["Propose changes", "Push changes", "Pull changes", "Merge changes"], correctAnswer: 0, explanation: "PR proposes code changes" },
  { question: "What does 'git clone' do?", options: ["Copy repository", "Create repository", "Delete repository", "Update repository"], correctAnswer: 0, explanation: "Clone copies a repository" }
];

// Data Structures Questions (10)
const dsaQuestions = [
  { question: "What is an array?", options: ["Contiguous memory", "Linked memory", "Tree structure", "Graph structure"], correctAnswer: 0, explanation: "Array uses contiguous memory" },
  { question: "What is a linked list?", options: ["Nodes connected", "Contiguous memory", "Tree", "Stack"], correctAnswer: 0, explanation: "Linked list has connected nodes" },
  { question: "What is a stack?", options: ["LIFO", "FIFO", "Queue", "Array"], correctAnswer: 0, explanation: "Stack is Last-In-First-Out" },
  { question: "What is a queue?", options: ["FIFO", "LIFO", "Stack", "Tree"], correctAnswer: 0, explanation: "Queue is First-In-First-Out" },
  { question: "What is a tree?", options: ["Hierarchical structure", "Linear structure", "Graph", "Array"], correctAnswer: 0, explanation: "Tree is hierarchical" },
  { question: "What is a binary tree?", options: ["Two children max", "Three children", "One child", "No children"], correctAnswer: 0, explanation: "Binary tree has max 2 children" },
  { question: "What is a graph?", options: ["Nodes and edges", "Nodes only", "Edges only", "Tree"], correctAnswer: 0, explanation: "Graph has nodes and edges" },
  { question: "What is Big O notation?", options: ["Time complexity", "Space complexity", "Code quality", "Performance"], correctAnswer: 0, explanation: "Big O measures time complexity" },
  { question: "What is bubble sort?", options: ["O(n²) sort", "O(n log n) sort", "O(n) sort", "O(log n) sort"], correctAnswer: 0, explanation: "Bubble sort is O(n²)" },
  { question: "What is recursion?", options: ["Function calls itself", "Loop", "Iteration", "Condition"], correctAnswer: 0, explanation: "Recursion calls itself" }
];

// System Design Questions (10)
const systemDesignQuestions = [
  { question: "What is scalability?", options: ["Handle growth", "Speed", "Security", "Reliability"], correctAnswer: 0, explanation: "Scalability handles increased load" },
  { question: "What is load balancing?", options: ["Distribute traffic", "Store data", "Cache data", "Process data"], correctAnswer: 0, explanation: "Load balancing distributes traffic" },
  { question: "What is caching?", options: ["Store frequently used data", "Store all data", "Backup data", "Archive data"], correctAnswer: 0, explanation: "Cache stores frequently accessed data" },
  { question: "What is CDN?", options: ["Content delivery network", "Database", "Cache", "Server"], correctAnswer: 0, explanation: "CDN delivers content globally" },
  { question: "What is microservices?", options: ["Small services", "Monolith", "Database", "Cache"], correctAnswer: 0, explanation: "Microservices are small independent services" },
  { question: "What is CAP theorem?", options: ["Consistency, Availability, Partition tolerance", "Cache, API, Protocol", "Code, Architecture, Performance", "Cloud, API, Platform"], correctAnswer: 0, explanation: "CAP theorem: choose two of three" },
  { question: "What is sharding?", options: ["Horizontal partitioning", "Vertical partitioning", "Replication", "Indexing"], correctAnswer: 0, explanation: "Sharding splits data horizontally" },
  { question: "What is a message queue?", options: ["Async communication", "Sync communication", "Database", "Cache"], correctAnswer: 0, explanation: "Message queue enables async communication" },
  { question: "What is a database index?", options: ["Improves query speed", "Stores data", "Backs up data", "Encrypts data"], correctAnswer: 0, explanation: "Index improves query performance" },
  { question: "What is API gateway?", options: ["Single entry point", "Database", "Cache", "Load balancer"], correctAnswer: 0, explanation: "API gateway is single entry point" }
];

const allQuestions = [
  htmlQuestions, cssQuestions, jsQuestions, reactQuestions, nodeQuestions,
  mongoQuestions, sqlQuestions, gitQuestions, dsaQuestions, systemDesignQuestions
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    await Quiz.deleteMany({});
    await Question.deleteMany({});

    for (let i = 0; i < quizzesData.length; i++) {
      const quizData = quizzesData[i];
      const quiz = await Quiz.create(quizData);
      
      const questions = allQuestions[i];
      const createdQuestions = await Question.insertMany(
        questions.map(q => ({
          ...q,
          quiz: quiz._id
        }))
      );
      
      quiz.questions = createdQuestions.map(q => q._id);
      quiz.totalQuestions = createdQuestions.length;
      await quiz.save();
      
      console.log(`✅ ${quiz.title} added with ${createdQuestions.length} questions`);
    }

    console.log("\n🎉 Database seeded successfully with 10 subjects and 100 questions!");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
};

seedDatabase();