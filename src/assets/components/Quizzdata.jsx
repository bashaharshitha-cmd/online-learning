// quizzes.js
// Each course has 3 quizzes with 3 questions each
export const quizzes = {
  1: [
    {
      id: 1,
      title: "React Basics Quiz",
      questions: [
        { q: "What is a component?", a: "Reusable UI building block", options: ["Function", "Reusable UI building block", "Variable"] },
        { q: "JSX stands for?", a: "JavaScript XML", options: ["JavaScript XML", "JavaScript eXtended", "JS Export"] },
        { q: "Which hook is used for state?", a: "useState", options: ["useEffect", "useState", "useContext"] },
      ],
    },
    {
      id: 2,
      title: "Props & State Quiz",
      questions: [
        { q: "Props are?", a: "Read-only data", options: ["Read-only data", "Mutable data", "Global data"] },
        { q: "State is managed where?", a: "Inside component", options: ["Inside component", "In HTML", "In CSS"] },
        { q: "How to update state?", a: "setState or useState setter", options: ["setState or useState setter", "Direct assignment", "None"] },
      ],
    },
    {
      id: 3,
      title: "Hooks Quiz",
      questions: [
        { q: "useEffect is used for?", a: "Side effects", options: ["Rendering", "Side effects", "Styling"] },
        { q: "Can hooks be used in class components?", a: "No", options: ["Yes", "No", "Sometimes"] },
        { q: "useContext provides?", a: "Global state", options: ["CSS classes", "Global state", "Local variables"] },
      ],
    },
  ],
  2: [
    {
      id: 1,
      title: "Advanced React Patterns",
      questions: [
        { q: "What is context used for?", a: "Global state sharing", options: ["Global state sharing", "CSS", "Routing"] },
        { q: "Reducers are for?", a: "Complex state logic", options: ["Complex state logic", "Styling", "Routing"] },
        { q: "Memoization hook is?", a: "useMemo", options: ["useCallback", "useMemo", "useState"] },
      ],
    },
    {
      id: 2,
      title: "Performance Quiz",
      questions: [
        { q: "Lazy loading is?", a: "Load components on demand", options: ["Load components on demand", "Load all at once", "CSS trick"] },
        { q: "React.memo is?", a: "Optimize component re-render", options: ["Optimize component re-render", "State hook", "Styling hook"] },
        { q: "Key prop helps with?", a: "Efficient DOM updates", options: ["Efficient DOM updates", "CSS", "Routing"] },
      ],
    },
    {
      id: 3,
      title: "Advanced Hooks Quiz",
      questions: [
        { q: "Custom hooks start with?", a: "use", options: ["custom", "use", "hook"] },
        { q: "useReducer returns?", a: "[state, dispatch]", options: ["state only", "[state, dispatch]", "function"] },
        { q: "useCallback helps with?", a: "Memoizing functions", options: ["Styling", "Memoizing functions", "State update"] },
      ],
    },
  ],
  3: [
    {
      id: 1,
      title: "JavaScript Basics",
      questions: [
        { q: "JS stands for?", a: "JavaScript", options: ["JavaSource", "JavaScript", "JSON"] },
        { q: "Which type is dynamic?", a: "var", options: ["var", "const", "class"] },
        { q: "Array method to add?", a: "push", options: ["push", "pop", "shift"] },
      ],
    },
    {
      id: 2,
      title: "ES6 Features",
      questions: [
        { q: "Arrow function syntax?", a: "() => {}", options: ["=> {}", "() => {}", "function() {}"] },
        { q: "Template literals use?", a: "Backticks `", options: ["Quotes ''", "Backticks `", "Parentheses ()"] },
        { q: "Spread operator symbol?", a: "...", options: ["...", "**", "++"] },
      ],
    },
    {
      id: 3,
      title: "DOM & Events",
      questions: [
        { q: "Event listener method?", a: "addEventListener", options: ["addEventListener", "onEvent", "listenEvent"] },
        { q: "Change inner text?", a: "element.innerText", options: ["element.innerText", "element.value", "element.text"] },
        { q: "Select element by id?", a: "getElementById", options: ["querySelectorAll", "getElementById", "getElementsByClassName"] },
      ],
    },
  ],
  4: [
    {
      id: 1,
      title: "CSS Basics",
      questions: [
        { q: "What does CSS stand for?", a: "Cascading Style Sheets", options: ["Cascading Style Sheets", "Creative Style System", "Computer Style Sheets"] },
        { q: "Flexbox property for main axis?", a: "justify-content", options: ["align-items", "justify-content", "flex-direction"] },
        { q: "Grid container display?", a: "grid", options: ["flex", "grid", "block"] },
      ],
    },
    {
      id: 2,
      title: "Tailwind Basics",
      questions: [
        { q: "Tailwind is?", a: "Utility-first CSS framework", options: ["Utility-first CSS framework", "JavaScript library", "CSS preprocessor"] },
        { q: "Class for padding?", a: "p-4", options: ["p-4", "pad-4", "pt-4"] },
        { q: "Text color class?", a: "text-blue-500", options: ["text-blue-500", "text-color-blue", "blue-text"] },
      ],
    },
    {
      id: 3,
      title: "Responsive Design",
      questions: [
        { q: "Media query uses?", a: "@media", options: ["@media", "media-query", "mq"] },
        { q: "Mobile-first approach?", a: "Yes", options: ["Yes", "No", "Sometimes"] },
        { q: "Viewport meta tag?", a: "controls responsiveness", options: ["controls responsiveness", "adds JS", "sets font size"] },
      ],
    },
  ],
  5: [
    {
      id: 1,
      title: "Node.js Basics",
      questions: [
        { q: "Node.js is?", a: "Server-side JS runtime", options: ["Server-side JS runtime", "Frontend framework", "Database"] },
        { q: "Module system?", a: "CommonJS", options: ["CommonJS", "ES6 Modules", "AMD"] },
        { q: "NPM stands for?", a: "Node Package Manager", options: ["Node Package Manager", "Node Project Manager", "New Package Manager"] },
      ],
    },
    {
      id: 2,
      title: "Express Framework",
      questions: [
        { q: "Express is for?", a: "Server routing", options: ["Server routing", "Frontend UI", "Database ORM"] },
        { q: "Middleware used where?", a: "Between request and response", options: ["Frontend only", "Between request and response", "Database"] },
        { q: "Route method for GET?", a: "app.get()", options: ["app.get()", "app.post()", "app.route()"] },
      ],
    },
    {
      id: 3,
      title: "API Basics",
      questions: [
        { q: "REST stands for?", a: "Representational State Transfer", options: ["Remote State Transfer", "Representational State Transfer", "RESTful JS"] },
        { q: "JSON format?", a: "Text-based data format", options: ["Binary data", "Text-based data format", "XML only"] },
        { q: "HTTP status 200 means?", a: "Success", options: ["Error", "Success", "Redirect"] },
      ],
    },
  ],
  6: [
    {
      id: 1,
      title: "Fullstack Basics",
      questions: [
        { q: "Frontend + Backend?", a: "Fullstack", options: ["Frontend", "Backend", "Fullstack"] },
        { q: "Database for backend?", a: "MongoDB or SQL", options: ["MongoDB or SQL", "Only SQL", "No database"] },
        { q: "API connects?", a: "Frontend and backend", options: ["Frontend only", "Backend only", "Frontend and backend"] },
      ],
    },
    {
      id: 2,
      title: "Authentication Quiz",
      questions: [
        { q: "JWT stands for?", a: "JSON Web Token", options: ["Java Web Token", "JSON Web Token", "JavaScript Web Token"] },
        { q: "Password hashing?", a: "Encrypt password securely", options: ["Store plain text", "Encrypt password securely", "Skip encryption"] },
        { q: "Middleware used for?", a: "Handle requests", options: ["Handle requests", "CSS styling", "Frontend logic"] },
      ],
    },
    {
      id: 3,
      title: "Deployment Quiz",
      questions: [
        { q: "Vercel is for?", a: "Deploy frontend apps", options: ["Deploy frontend apps", "Deploy backend apps", "Database"] },
        { q: "PM2 is used for?", a: "Run Node apps", options: ["Run Node apps", "Style Node apps", "Deploy DB"] },
        { q: "Environment variables?", a: "Secure app config", options: ["Secure app config", "Ignore", "CSS configs"] },
      ],
    },
  ],
  7: [
    {
      id: 1,
      title: "Python Basics",
      questions: [
        { q: "Python is?", a: "Programming language", options: ["Programming language", "Database", "Framework"] },
        { q: "Print function?", a: "print()", options: ["console.log()", "print()", "echo()"] },
        { q: "Variable assignment?", a: "=", options: ["==", "=", ":="] },
      ],
    },
    {
      id: 2,
      title: "Django vs Flask",
      questions: [
        { q: "Django is?", a: "Fullstack framework", options: ["Frontend library", "Fullstack framework", "Database"] },
        { q: "Flask is?", a: "Micro framework", options: ["Frontend library", "Micro framework", "Fullstack framework"] },
        { q: "ORM in Django?", a: "Yes", options: ["Yes", "No", "Optional"] },
      ],
    },
    {
      id: 3,
      title: "Python Web Quiz",
      questions: [
        { q: "Template engine in Flask?", a: "Jinja2", options: ["Jinja2", "Handlebars", "EJS"] },
        { q: "URL routing?", a: "Flask route decorator", options: ["HTML link", "JS router", "Flask route decorator"] },
        { q: "Form handling?", a: "Flask-WTF or Django forms", options: ["HTML only", "JS only", "Flask-WTF or Django forms"] },
      ],
    },
  ],
  8: [
    {
      id: 1,
      title: "TypeScript Basics",
      questions: [
        { q: "TS is a superset of?", a: "JavaScript", options: ["JavaScript", "Python", "C#"] },
        { q: "Static typing helps?", a: "Catch errors", options: ["Catch errors", "Ignore errors", "Runtime only"] },
        { q: "Interfaces define?", a: "Shape of object", options: ["Shape of object", "Function only", "CSS"] },
      ],
    },
    {
      id: 2,
      title: "TypeScript with React",
      questions: [
        { q: "Props typing?", a: "interface or type", options: ["interface or type", "any", "var"] },
        { q: "State typing?", a: "useState<Type>()", options: ["useState<Type>()", "useState()", "var"] },
        { q: "Optional props?", a: "?", options: ["?", "!", "*"] },
      ],
    },
    {
      id: 3,
      title: "Advanced TS Quiz",
      questions: [
        { q: "Generics used for?", a: "Reusable types", options: ["Reusable types", "CSS", "JSX"] },
        { q: "Enums define?", a: "Set of named constants", options: ["Set of named constants", "Array", "Object"] },
        { q: "TS with Node.js?", a: "Yes", options: ["Yes", "No", "Sometimes"] },
      ],
    },
  ],
  9: [
    {
      id: 1,
      title: "Next.js Basics",
      questions: [
        { q: "Next.js is for?", a: "SSR & SSG React apps", options: ["SSR & SSG React apps", "CSS framework", "Backend only"] },
        { q: "Pages folder?", a: "Routing", options: ["Routing", "Components", "Utils"] },
        { q: "API routes?", a: "Backend endpoints", options: ["Frontend only", "Backend endpoints", "Styling"] },
      ],
    },
    {
      id: 2,
      title: "Next.js Performance",
      questions: [
        { q: "Image component?", a: "Optimized images", options: ["Optimized images", "HTML img", "CSS"] },
        { q: "Static generation?", a: "getStaticProps", options: ["getStaticProps", "useEffect", "SSR only"] },
        { q: "Server-side props?", a: "getServerSideProps", options: ["getServerSideProps", "useEffect", "useState"] },
      ],
    },
    {
      id: 3,
      title: "Next.js Deployment",
      questions: [
        { q: "Vercel is?", a: "Deployment platform", options: ["Deployment platform", "Database", "Hosting service"] },
        { q: "Environment vars?", a: "Secret keys", options: ["Secret keys", "CSS variables", "JS variables"] },
        { q: "Dynamic routes?", a: "[id].js", options: ["index.js", "[id].js", "app.js"] },
      ],
    },
  ],
  10: [
    {
      id: 1,
      title: "React Native Basics",
      questions: [
        { q: "React Native is for?", a: "Mobile apps", options: ["Web apps", "Mobile apps", "Desktop apps"] },
        { q: "Expo helps with?", a: "Quick setup & build", options: ["Styling", "Quick setup & build", "Database"] },
        { q: "Component for text?", a: "Text", options: ["Text", "View", "Button"] },
      ],
    },
    {
      id: 2,
      title: "Navigation Quiz",
      questions: [
        { q: "React Navigation?", a: "Routing library", options: ["Routing library", "CSS library", "State library"] },
        { q: "Stack navigator?", a: "Screen stack", options: ["Screen stack", "Component stack", "Function stack"] },
        { q: "Tab navigator?", a: "Bottom tabs", options: ["Bottom tabs", "Top tabs", "Left tabs"] },
      ],
    },
    {
      id: 3,
      title: "State & API Quiz",
      questions: [
        { q: "Local state hook?", a: "useState", options: ["useState", "useEffect", "useReducer"] },
        { q: "Fetch API data?", a: "fetch()", options: ["axios()", "fetch()", "XMLHttpRequest"] },
        { q: "Async function?", a: "async/await", options: ["async/await", "Promises only", "Callbacks"] },
      ],
    },
  ],
};
