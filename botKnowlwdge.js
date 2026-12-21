
const bot = [
  // ================= HTML =================
  {
    topic: "HTML",
    keywords: ["html", "what is html", "html meaning", "html full form"],
    questions: ["What is HTML?", "HTML kya hai?"],
    answer: "HTML stands for HyperText Markup Language. It is used to create the structure of web pages."
  },
  {
    topic: "HTML",
    keywords: ["tag", "html tag", "tags"],
    questions: ["What are HTML tags?"],
    answer: "HTML tags are keywords written inside angle brackets, such as <h1>, <p>, and <div>. They define elements on a webpage."
  },
  {
    topic: "HTML",
    keywords: ["element", "html element"],
    questions: ["What is an HTML element?"],
    answer: "An HTML element usually consists of an opening tag, content, and a closing tag. Example: <p>Hello</p>."
  },
  {
    topic: "HTML",
    keywords: ["doctype", "doctype html"],
    questions: ["Why do we use DOCTYPE?"],
    answer: "DOCTYPE tells the browser that the document uses HTML5. It is written as <!DOCTYPE html>."
  },
  {
    topic: "HTML",
    keywords: ["heading", "h1", "h2", "h3", "h4", "h5", "h6"],
    questions: ["What are heading tags?"],
    answer: "HTML provides six heading tags, from <h1> to <h6>. H1 is the highest-level heading and H6 is the lowest."
  },
  {
    topic: "HTML",
    keywords: ["paragraph", "p tag"],
    questions: ["How to create a paragraph?"],
    answer: "The <p> tag is used to create a paragraph in HTML."
  },
  {
    topic: "HTML",
    keywords: ["anchor", "link", "a tag", "hyperlink"],
    questions: ["How to create a link in HTML?"],
    answer: "Use the <a> tag with the href attribute. Example: <a href='https://example.com'>Visit</a>."
  },
  {
    topic: "HTML",
    keywords: ["image", "img", "src", "alt"],
    questions: ["How to add an image?"],
    answer: "Use the <img> tag with the src attribute. The alt attribute provides alternative text for the image."
  },
  {
    topic: "HTML",
    keywords: ["list", "ul", "ol", "li"],
    questions: ["What are HTML lists?"],
    answer: "HTML has ordered lists (<ol>) and unordered lists (<ul>). The <li> tag defines each list item."
  },
  {
    topic: "HTML",
    keywords: ["table", "tr", "td", "th"],
    questions: ["How to create a table?"],
    answer: "Use <table> for the table, <tr> for rows, <th> for header cells, and <td> for data cells."
  },
  {
    topic: "HTML",
    keywords: ["form", "html form"],
    questions: ["What is an HTML form?"],
    answer: "An HTML form collects user input. It can contain input fields, labels, buttons, checkboxes and more."
  },
  {
    topic: "HTML",
    keywords: ["input", "input types", "text input"],
    questions: ["What is the input tag?"],
    answer: "The <input> tag creates an input field. Common types include text, email, password, number and checkbox."
  },
  {
    topic: "HTML",
    keywords: ["button", "button tag"],
    questions: ["How to create a button?"],
    answer: "Use the <button> tag to create a clickable button in HTML."
  },
  {
    topic: "HTML",
    keywords: ["semantic", "semantic html"],
    questions: ["What is semantic HTML?"],
    answer: "Semantic HTML uses meaningful tags such as <header>, <nav>, <main>, <section>, and <footer> to describe page structure."
  },
  {
    topic: "HTML",
    keywords: ["div", "div tag"],
    questions: ["What is a div?"],
    answer: "The <div> tag is a block-level container used to group HTML elements."
  },
  {
    topic: "HTML",
    keywords: ["span", "span tag"],
    questions: ["What is span?"],
    answer: "The <span> tag is an inline container used to group or style small portions of text."
  },
  {
    topic: "HTML",
    keywords: ["id", "id attribute"],
    questions: ["What is the id attribute?"],
    answer: "The id attribute gives an element a unique identifier within a page."
  },
  {
    topic: "HTML",
    keywords: ["class", "class attribute"],
    questions: ["What is the class attribute?"],
    answer: "The class attribute assigns one or more class names to elements so they can be selected and styled."
  },
  {
    topic: "HTML",
    keywords: ["audio", "audio tag"],
    questions: ["How to add audio in HTML?"],
    answer: "Use the <audio> tag with the controls attribute to add an audio player."
  },
  {
    topic: "HTML",
    keywords: ["video", "video tag"],
    questions: ["How to add video in HTML?"],
    answer: "Use the <video> tag with a source file and the controls attribute to display a video player."
  },
  {
    topic: "HTML",
    keywords: ["iframe", "embed website"],
    questions: ["What is iframe?"],
    answer: "The <iframe> tag embeds another webpage or external content inside the current webpage."
  },

  // ================= CSS =================
  {
    topic: "CSS",
    keywords: ["css", "what is css", "css full form"],
    questions: ["What is CSS?"],
    answer: "CSS stands for Cascading Style Sheets. It is used to style HTML elements, including colors, layouts, fonts and spacing."
  },
  {
    topic: "CSS",
    keywords: ["selector", "css selector"],
    questions: ["What is a CSS selector?"],
    answer: "A CSS selector targets HTML elements for styling. Examples include element selectors, class selectors and ID selectors."
  },
  {
    topic: "CSS",
    keywords: ["color", "text color"],
    questions: ["How to change text color?"],
    answer: "Use the color property. Example: p { color: blue; }."
  },
  {
    topic: "CSS",
    keywords: ["background", "background color"],
    questions: ["How to change background color?"],
    answer: "Use the background-color property. Example: body { background-color: lightblue; }."
  },
  {
    topic: "CSS",
    keywords: ["margin", "outer spacing"],
    questions: ["What is margin?"],
    answer: "Margin is the space outside an element's border. It creates distance between elements."
  },
  {
    topic: "CSS",
    keywords: ["padding", "inner spacing"],
    questions: ["What is padding?"],
    answer: "Padding is the space between an element's content and its border."
  },
  {
    topic: "CSS",
    keywords: ["box model", "css box model"],
    questions: ["Explain CSS box model."],
    answer: "The CSS box model consists of content, padding, border and margin."
  },
  {
    topic: "CSS",
    keywords: ["flexbox", "display flex", "flex"],
    questions: ["What is Flexbox?"],
    answer: "Flexbox is a CSS layout system used to arrange elements in a row or column and align them easily."
  },
  {
    topic: "CSS",
    keywords: ["grid", "css grid", "display grid"],
    questions: ["What is CSS Grid?"],
    answer: "CSS Grid is a two-dimensional layout system that arranges elements into rows and columns."
  },
  {
    topic: "CSS",
    keywords: ["position", "relative", "absolute", "fixed", "sticky"],
    questions: ["What are CSS position values?"],
    answer: "CSS position values include static, relative, absolute, fixed and sticky. They control how an element is positioned."
  },
  {
    topic: "CSS",
    keywords: ["display", "block", "inline", "inline block"],
    questions: ["What is the display property?"],
    answer: "The display property controls how an element behaves in layout. Common values are block, inline, inline-block, flex and grid."
  },
  {
    topic: "CSS",
    keywords: ["hover", "pseudo class"],
    questions: ["What is hover in CSS?"],
    answer: "The :hover pseudo-class applies styles when the pointer is over an element."
  },
  {
    topic: "CSS",
    keywords: ["media query", "responsive", "responsive design"],
    questions: ["What is a media query?"],
    answer: "Media queries apply CSS based on screen or device conditions. They help create responsive websites."
  },
  {
    topic: "CSS",
    keywords: ["animation", "keyframes"],
    questions: ["What is CSS animation?"],
    answer: "CSS animations allow elements to change styles over time using @keyframes and animation properties."
  },
  {
    topic: "CSS",
    keywords: ["transition", "smooth effect"],
    questions: ["What is transition in CSS?"],
    answer: "The transition property makes changes in CSS properties happen smoothly over a specified duration."
  },
  {
    topic: "CSS",
    keywords: ["transform", "rotate", "scale", "translate"],
    questions: ["What is transform?"],
    answer: "The transform property changes an element's appearance or position using functions such as rotate(), scale() and translate()."
  },
  {
    topic: "CSS",
    keywords: ["z index", "z-index", "stacking"],
    questions: ["What is z-index?"],
    answer: "The z-index property controls the stacking order of positioned elements. A higher value generally appears in front."
  },
  {
    topic: "CSS",
    keywords: ["font size", "font family", "typography"],
    questions: ["How to change font in CSS?"],
    answer: "Use font-family to select a font and font-size to control its size."
  },
  {
    topic: "CSS",
    keywords: ["border", "border radius"],
    questions: ["What is border-radius?"],
    answer: "The border-radius property rounds the corners of an element."
  },
  {
    topic: "CSS",
    keywords: ["visibility", "opacity", "hidden"],
    questions: ["Difference between visibility and opacity?"],
    answer: "Visibility controls whether an element is visible, while opacity controls its transparency. Both can leave the element's layout space intact."
  },

  // ================= JAVASCRIPT =================
  {
    topic: "JavaScript",
    keywords: ["javascript", "js", "what is javascript"],
    questions: ["What is JavaScript?"],
    answer: "JavaScript is a programming language used to add interactivity and dynamic behavior to websites."
  },
  {
    topic: "JavaScript",
    keywords: ["variable", "var", "let", "const"],
    questions: ["What are variables in JavaScript?"],
    answer: "Variables store data. JavaScript provides var, let and const to declare variables."
  },
  {
    topic: "JavaScript",
    keywords: ["data types", "datatype", "types"],
    questions: ["What are JavaScript data types?"],
    answer: "JavaScript data types include string, number, boolean, undefined, null, bigint, symbol and object."
  },
  {
    topic: "JavaScript",
    keywords: ["function", "functions"],
    questions: ["What is a function?"],
    answer: "A function is a reusable block of code designed to perform a particular task."
  },
  {
    topic: "JavaScript",
    keywords: ["arrow function", "arrow"],
    questions: ["What is an arrow function?"],
    answer: "An arrow function is a shorter way to write a function using the => syntax."
  },
  {
    topic: "JavaScript",
    keywords: ["array", "arrays"],
    questions: ["What is an array?"],
    answer: "An array stores multiple values in a single variable. Example: const fruits = ['Apple', 'Mango'];."
  },
  {
    topic: "JavaScript",
    keywords: ["object", "objects"],
    questions: ["What is an object?"],
    answer: "An object stores data as key-value pairs. Example: const user = { name: 'Riya', age: 20 };."
  },
  {
    topic: "JavaScript",
    keywords: ["loop", "for loop", "while loop"],
    questions: ["What are loops?"],
    answer: "Loops repeat a block of code. JavaScript supports for, while, do...while and other iteration methods."
  },
  {
    topic: "JavaScript",
    keywords: ["dom", "document object model"],
    questions: ["What is DOM?"],
    answer: "DOM stands for Document Object Model. It represents an HTML document as a tree of objects that JavaScript can access and modify."
  },
  {
    topic: "JavaScript",
    keywords: ["event", "events", "onclick"],
    questions: ["What are events in JavaScript?"],
    answer: "Events are actions or occurrences such as clicks, key presses and form submissions that JavaScript can respond to."
  },
  {
    topic: "JavaScript",
    keywords: ["addeventlistener", "event listener"],
    questions: ["What is addEventListener?"],
    answer: "addEventListener() attaches an event handler to an element. Example: button.addEventListener('click', handleClick)."
  },
  {
    topic: "JavaScript",
    keywords: ["promise", "promises"],
    questions: ["What is a Promise?"],
    answer: "A Promise represents the eventual result of an asynchronous operation. Its states are pending, fulfilled and rejected."
  },
  {
    topic: "JavaScript",
    keywords: ["async", "await", "async await"],
    questions: ["What is async and await?"],
    answer: "async and await make working with Promises easier. An async function returns a Promise, and await pauses within it until a Promise settles."
  },
  {
    topic: "JavaScript",
    keywords: ["callback", "callback function"],
    questions: ["What is a callback function?"],
    answer: "A callback is a function passed to another function to be called later."
  },
  {
    topic: "JavaScript",
    keywords: ["map", "array map"],
    questions: ["What is map() in JavaScript?"],
    answer: "map() creates a new array by applying a callback function to every element of an existing array."
  },
  {
    topic: "JavaScript",
    keywords: ["filter", "array filter"],
    questions: ["What is filter()?"],
    answer: "filter() creates a new array containing elements that pass a specified condition."
  },
  {
    topic: "JavaScript",
    keywords: ["reduce", "array reduce"],
    questions: ["What is reduce()?"],
    answer: "reduce() processes array elements and combines them into a single accumulated result."
  },
  {
    topic: "JavaScript",
    keywords: ["localstorage", "local storage"],
    questions: ["What is localStorage?"],
    answer: "localStorage stores key-value data in the browser. Its data normally remains available after the browser is closed."
  },
  {
    topic: "JavaScript",
    keywords: ["json", "parse", "stringify"],
    questions: ["What is JSON?"],
    answer: "JSON stands for JavaScript Object Notation. JSON.parse() converts JSON text into a JavaScript value, while JSON.stringify() converts a value into JSON text."
  },
  {
    topic: "JavaScript",
    keywords: ["hoisting", "javascript hoisting"],
    questions: ["What is hoisting?"],
    answer: "Hoisting is JavaScript's behavior of processing declarations before code execution. The behavior differs for var, let, const and function declarations."
  },

  // ================= REACT =================
  {
    topic: "React",
    keywords: ["react", "react js", "what is react"],
    questions: ["What is React?"],
    answer: "React is a JavaScript library used to build user interfaces with reusable components."
  },
  {
    topic: "React",
    keywords: ["component", "components"],
    questions: ["What are React components?"],
    answer: "Components are reusable and independent pieces of a React user interface. They are commonly written as JavaScript functions."
  },
  {
    topic: "React",
    keywords: ["jsx"],
    questions: ["What is JSX?"],
    answer: "JSX is a syntax extension that lets developers write HTML-like markup inside JavaScript."
  },
  {
    topic: "React",
    keywords: ["props", "properties"],
    questions: ["What are props in React?"],
    answer: "Props are read-only values passed from a parent component to a child component."
  },
  {
    topic: "React",
    keywords: ["state", "component state"],
    questions: ["What is state in React?"],
    answer: "State is data managed by a component. Updating state can cause React to render the component again."
  },
  {
    topic: "React",
    keywords: ["usestate", "use state"],
    questions: ["What is useState?"],
    answer: "useState is a React Hook that lets a function component store and update state."
  },
  {
    topic: "React",
    keywords: ["useeffect", "use effect"],
    questions: ["What is useEffect?"],
    answer: "useEffect is a React Hook used to synchronize a component with external systems, such as subscriptions or browser APIs."
  },
  {
    topic: "React",
    keywords: ["hooks", "react hooks"],
    questions: ["What are React Hooks?"],
    answer: "Hooks are functions that let function components use React features such as state and effects."
  },
  {
    topic: "React",
    keywords: ["virtual dom", "virtual document object model"],
    questions: ["What is Virtual DOM?"],
    answer: "Virtual DOM is a commonly used term for React's in-memory representation of UI. React uses its rendering process to update the actual DOM."
  },
  {
    topic: "React",
    keywords: ["conditional rendering", "condition"],
    questions: ["What is conditional rendering?"],
    answer: "Conditional rendering means displaying different UI elements based on conditions, using JavaScript expressions such as if or the ternary operator."
  },
  {
    topic: "React",
    keywords: ["list rendering", "map in react", "render list"],
    questions: ["How to render a list in React?"],
    answer: "Use the JavaScript map() method to render a list of elements. Give each item a unique key."
  },
  {
    topic: "React",
    keywords: ["key", "keys in react"],
    questions: ["Why are keys used in React?"],
    answer: "Keys help React identify which list items have changed, been added or removed."
  },
  {
    topic: "React",
    keywords: ["useref", "use ref"],
    questions: ["What is useRef?"],
    answer: "useRef is a React Hook that stores a mutable value between renders without causing a re-render when it changes."
  },
  {
    topic: "React",
    keywords: ["usememo", "use memo"],
    questions: ["What is useMemo?"],
    answer: "useMemo caches the result of a calculation between renders while its dependencies remain unchanged."
  },
  {
    topic: "React",
    keywords: ["usecallback", "use callback"],
    questions: ["What is useCallback?"],
    answer: "useCallback caches a function definition between renders while its dependencies remain unchanged."
  },
  {
    topic: "React",
    keywords: ["fragment", "react fragment"],
    questions: ["What is a React Fragment?"],
    answer: "A Fragment groups multiple elements without adding an extra DOM element. It can be written as <>...</>."
  },
  {
    topic: "React",
    keywords: ["router", "react router", "routing"],
    questions: ["What is React Router?"],
    answer: "React Router is a library commonly used to manage navigation and routes in React applications."
  },
  {
    topic: "React",
    keywords: ["controlled component", "controlled input"],
    questions: ["What is a controlled component?"],
    answer: "A controlled form input gets its value from React state and updates that state through an event handler."
  },
  {
    topic: "React",
    keywords: ["uncontrolled component", "uncontrolled input"],
    questions: ["What is an uncontrolled component?"],
    answer: "An uncontrolled input stores its current value in the DOM rather than being controlled by React state. A ref can be used to read it."
  },
  {
    topic: "React",
    keywords: ["lifecycle", "component lifecycle"],
    questions: ["What is component lifecycle?"],
    answer: "Component lifecycle describes stages such as mounting, updating and unmounting. Function components commonly use Hooks to handle related work."
  }
];

export default bot;
