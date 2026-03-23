export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export const quizData: Question[] = [
  {
    id: 1,
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Tech Modern Language",
      "Hyper Transfer Markup Language",
      "Home Tool Markup Language"
    ],
    correctAnswer: 0,
    explanation: "HTML stands for Hyper Text Markup Language. It is the standard markup language for creating web pages and web applications. Tim Berners-Lee created HTML in 1991 as a way to structure documents on the World Wide Web."
  },
  {
    id: 2,
    question: "Which CSS property is used to create space between an element's border and its content?",
    options: [
      "margin",
      "padding",
      "spacing",
      "border-gap"
    ],
    correctAnswer: 1,
    explanation: "The 'padding' property creates space between an element's content and its border. Unlike 'margin', which creates space outside the border, padding is the inner spacing. It can be set individually for each side using padding-top, padding-right, padding-bottom, and padding-left."
  },
  {
    id: 3,
    question: "What is the correct way to declare a JavaScript variable that cannot be reassigned?",
    options: [
      "var x = 10;",
      "let x = 10;",
      "const x = 10;",
      "fixed x = 10;"
    ],
    correctAnswer: 2,
    explanation: "The 'const' keyword declares a block-scoped variable that cannot be reassigned after initialization. While 'var' and 'let' allow reassignment, 'const' ensures the variable binding remains constant. Note that for objects and arrays, the contents can still be modified — only the reference is immutable."
  },
  {
    id: 4,
    question: "Which HTTP status code indicates a successful response?",
    options: [
      "404",
      "500",
      "301",
      "200"
    ],
    correctAnswer: 3,
    explanation: "HTTP status code 200 means 'OK' — the request was successful. Status 404 means 'Not Found', 500 means 'Internal Server Error', and 301 means 'Moved Permanently'. The 2xx range of status codes all indicate various forms of success."
  },
  {
    id: 5,
    question: "What does the 'box-sizing: border-box' CSS property do?",
    options: [
      "Adds a border around the box",
      "Includes padding and border in the element's total width and height",
      "Removes the element's border",
      "Creates a shadow around the box"
    ],
    correctAnswer: 1,
    explanation: "Setting 'box-sizing: border-box' makes the browser include padding and border in the element's specified width and height. Without it (the default 'content-box'), padding and border are added on top of the specified dimensions, often causing layout issues."
  },
  {
    id: 6,
    question: "Which JavaScript method is used to add an element to the end of an array?",
    options: [
      "array.append()",
      "array.push()",
      "array.add()",
      "array.insert()"
    ],
    correctAnswer: 1,
    explanation: "The push() method adds one or more elements to the end of an array and returns the new length. Other useful array methods include pop() (remove last), unshift() (add to beginning), and shift() (remove from beginning)."
  },
  {
    id: 7,
    question: "What is the purpose of the 'alt' attribute in an HTML <img> tag?",
    options: [
      "To set the image alignment",
      "To provide alternative text for screen readers and when the image fails to load",
      "To set an alternative image source",
      "To add a tooltip on hover"
    ],
    correctAnswer: 1,
    explanation: "The 'alt' attribute provides alternative text that describes the image. It's essential for accessibility — screen readers use it to describe images to visually impaired users. It also displays when the image fails to load. The 'title' attribute is what creates tooltips on hover."
  },
  {
    id: 8,
    question: "What does API stand for in web development?",
    options: [
      "Advanced Programming Interface",
      "Application Programming Interface",
      "Automated Protocol Integration",
      "Application Process Integration"
    ],
    correctAnswer: 1,
    explanation: "API stands for Application Programming Interface. It defines a set of rules and protocols that allow different software applications to communicate with each other. In web development, APIs commonly use REST or GraphQL patterns to exchange data between clients and servers."
  },
  {
    id: 9,
    question: "Which CSS layout system is best suited for creating two-dimensional grid layouts?",
    options: [
      "Flexbox",
      "CSS Grid",
      "Float",
      "Inline-block"
    ],
    correctAnswer: 1,
    explanation: "CSS Grid is designed specifically for two-dimensional layouts, handling both rows and columns simultaneously. While Flexbox excels at one-dimensional layouts (either a row or a column), CSS Grid gives you full control over both axes, making it ideal for complex page layouts."
  },
  {
    id: 10,
    question: "What is the Virtual DOM in React?",
    options: [
      "A direct copy of the browser's DOM stored in a database",
      "A lightweight JavaScript representation of the actual DOM that React uses to optimize updates",
      "A special HTML element only available in React",
      "A browser extension for debugging React apps"
    ],
    correctAnswer: 1,
    explanation: "The Virtual DOM is a lightweight JavaScript object that is a copy of the real DOM. When state changes occur, React creates a new Virtual DOM tree, compares it with the previous one (a process called 'diffing'), and then updates only the changed parts of the real DOM. This makes updates much more efficient."
  }
];
