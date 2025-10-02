import type { FAQItem } from '../types/faq';

export const faqData: FAQItem[] = [
  {
    id: 1,
    question: "What is React?",
    answer: "React is a JavaScript library for building user interfaces, particularly single-page applications. It's maintained by Facebook and a community of individual developers and companies. React allows developers to create reusable UI components and manage the state of their applications efficiently.",
    category: "General"
  },
  {
    id: 2,
    question: "How do I install React?",
    answer: "You can install React using npm or yarn. The easiest way is to use Create React App: 'npx create-react-app my-app' or use Vite for a faster setup: 'npm create vite@latest my-app -- --template react'. After installation, navigate to your project folder and run 'npm start' or 'npm run dev'.",
    category: "Getting Started"
  },
  {
    id: 3,
    question: "What are React Hooks?",
    answer: "React Hooks are functions that let you use state and other React features in functional components. The most common hooks are useState (for managing state), useEffect (for side effects), useContext (for context), and useRef (for references). Hooks were introduced in React 16.8 and have become the standard way to write React components.",
    category: "Advanced"
  },
  {
    id: 4,
    question: "What is the difference between props and state?",
    answer: "Props (properties) are read-only data passed from parent to child components, while state is mutable data managed within a component. Props flow down the component tree and cannot be modified by the receiving component. State, on the other hand, can be changed using setState or the useState hook, and when it changes, the component re-renders.",
    category: "General"
  },
  {
    id: 5,
    question: "How do I handle forms in React?",
    answer: "Forms in React can be handled using controlled components, where form data is handled by React state. You create input elements with value props tied to state and onChange handlers to update that state. Alternatively, you can use uncontrolled components with refs, or form libraries like Formik or React Hook Form for more complex scenarios.",
    category: "Getting Started"
  },
  {
    id: 6,
    question: "What is JSX?",
    answer: "JSX (JavaScript XML) is a syntax extension for JavaScript that looks similar to HTML. It allows you to write HTML-like code in your JavaScript files. JSX makes it easier to write and understand React components. Under the hood, JSX is transformed into regular JavaScript function calls (React.createElement).",
    category: "General"
  },
  {
    id: 7,
    question: "How do I optimize React performance?",
    answer: "React performance can be optimized using several techniques: use React.memo to prevent unnecessary re-renders, implement useMemo and useCallback hooks to memoize values and functions, use lazy loading with React.lazy and Suspense, virtualize long lists, avoid inline function definitions in render, and use the React DevTools Profiler to identify bottlenecks.",
    category: "Advanced"
  },
  {
    id: 8,
    question: "What is the Virtual DOM?",
    answer: "The Virtual DOM is a lightweight copy of the actual DOM kept in memory. React uses it to improve performance by minimizing direct DOM manipulation. When state changes, React creates a new Virtual DOM tree, compares it with the previous one (diffing), calculates the minimal set of changes needed, and then updates only those parts of the real DOM.",
    category: "Advanced"
  },
  {
    id: 9,
    question: "How do I make API calls in React?",
    answer: "API calls in React are typically made using the fetch API or libraries like Axios. The best practice is to make API calls inside the useEffect hook for functional components. You can also use custom hooks to encapsulate API logic, or state management libraries like React Query or SWR for more advanced data fetching and caching capabilities.",
    category: "Getting Started"
  },
  {
    id: 10,
    question: "What are React keys and why are they important?",
    answer: "Keys are special string attributes you need to include when creating lists of elements in React. They help React identify which items have changed, been added, or removed. Keys should be stable, unique among siblings, and not change between renders. Using array indices as keys is discouraged when the list can be reordered.",
    category: "General"
  }
];
