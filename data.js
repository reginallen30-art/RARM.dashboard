// ============================================================
// data.js  –  All language content (lessons + quizzes)
// ============================================================

const LANGUAGES = [
  {
    id: "python", name: "Python", emoji: "🐍",
    desc: "Great for beginners",
    color: "#3776ab",
    heroFile: "hello_world.py",
    heroCode: `# Python Hello World
def greet(name):
    return f"Hello, {name}! 👋"

names = ["Alice", "Bob", "CodeLearn"]
for n in names:
    print(greet(n))

# Output:
# Hello, Alice! 👋
# Hello, Bob! 👋
# Hello, CodeLearn! 👋`,
  },
  {
    id: "javascript", name: "JavaScript", emoji: "🟨",
    desc: "Language of the web",
    color: "#f7df1e",
    heroFile: "app.js",
    heroCode: `// JavaScript Arrow Functions
const greet = name => \`Hello, \${name}! 🌐\`;

const names = ["Alice", "Bob", "CodeLearn"];
names.forEach(n => console.log(greet(n)));

// Async example
async function fetchData(url) {
  const res = await fetch(url);
  return res.json();
}`,
  },
  {
    id: "java", name: "Java", emoji: "☕",
    desc: "Object-oriented powerhouse",
    color: "#ed8b00",
    heroFile: "Main.java",
    heroCode: `// Java – Hello World
public class Main {
  public static void main(String[] args) {
    String[] names = {"Alice","Bob","CodeLearn"};
    for (String name : names) {
      System.out.println("Hello, " + name + "!");
    }
  }
}`,
  },
  {
    id: "cpp", name: "C++", emoji: "⚙️",
    desc: "Speed & system control",
    color: "#00599c",
    heroFile: "main.cpp",
    heroCode: `// C++ Hello World
#include <iostream>
#include <vector>
#include <string>
using namespace std;

int main() {
  vector<string> names = {"Alice","Bob","CodeLearn"};
  for (auto& n : names)
    cout << "Hello, " << n << "!" << endl;
  return 0;
}`,
  },
  {
    id: "csharp", name: "C#", emoji: "💎",
    desc: "Microsoft's elegant language",
    color: "#68217a",
    heroFile: "Program.cs",
    heroCode: `// C# Hello World
using System;

class Program {
  static void Main() {
    string[] names = {"Alice","Bob","CodeLearn"};
    foreach (var name in names)
      Console.WriteLine($"Hello, {name}!");
  }
}`,
  },
  {
    id: "html", name: "HTML", emoji: "🌐",
    desc: "Build web pages",
    color: "#e34c26",
    heroFile: "index.html",
    heroCode: `<!-- HTML Basics -->
<!DOCTYPE html>
<html lang="en">
<head>
  <title>My Page</title>
</head>
<body>
  <h1>Hello, CodeLearn! 👋</h1>
  <p>Welcome to <strong>HTML</strong>!</p>
  <ul>
    <li>Structure</li>
    <li>Semantic</li>
    <li>Accessible</li>
  </ul>
</body>
</html>`,
  },
  {
    id: "css", name: "CSS", emoji: "🎨",
    desc: "Style the web beautifully",
    color: "#264de4",
    heroFile: "styles.css",
    heroCode: `/* CSS Styling */
:root {
  --primary: #6c63ff;
  --bg: #0d0f1a;
}

body {
  font-family: 'Inter', sans-serif;
  background: var(--bg);
  color: white;
}

.button {
  background: var(--primary);
  border-radius: 50px;
  padding: .75rem 2rem;
  transition: transform .2s;
}
.button:hover { transform: scale(1.05); }`,
  },
  {
    id: "typescript", name: "TypeScript", emoji: "🔷",
    desc: "JavaScript with types",
    color: "#3178c6",
    heroFile: "app.ts",
    heroCode: `// TypeScript Interfaces & Types
interface User {
  id: number;
  name: string;
  email?: string;
}

function greet(user: User): string {
  return \`Hello, \${user.name}!\`;
}

const users: User[] = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob", email: "bob@ex.com" }
];
users.forEach(u => console.log(greet(u)));`,
  },
  {
    id: "rust", name: "Rust", emoji: "🦀",
    desc: "Safe systems programming",
    color: "#ce412b",
    heroFile: "main.rs",
    heroCode: `// Rust – Ownership & Safety
fn greet(name: &str) -> String {
    format!("Hello, {}! 🦀", name)
}

fn main() {
    let names = vec!["Alice", "Bob", "CodeLearn"];
    for name in &names {
        println!("{}", greet(name));
    }
}`,
  },
  {
    id: "go", name: "Go", emoji: "🐹",
    desc: "Built for simplicity & speed",
    color: "#00add8",
    heroFile: "main.go",
    heroCode: `// Go – Simple & Fast
package main

import "fmt"

func greet(name string) string {
	return fmt.Sprintf("Hello, %s! 🐹", name)
}

func main() {
	names := []string{"Alice", "Bob", "CodeLearn"}
	for _, n := range names {
		fmt.Println(greet(n))
	}
}`,
  },
];

// ============================================================
// LESSONS per language
// ============================================================
const LESSONS = {
  python: [
    {
      title: "Introduction to Python",
      icon: "🐍",
      body: `<p>Python is a high-level, interpreted programming language known for its clean, readable syntax. Created by <strong>Guido van Rossum</strong> in 1991, it is used in web development, data science, AI, automation, and more.</p>
<p><strong>Why Python?</strong></p>
<ul>
  <li>Easy to read and write</li>
  <li>Huge standard library</li>
  <li>Cross-platform</li>
  <li>Massive community & packages</li>
</ul>`,
      code: `# Your first Python program
print("Hello, World!")

# Variables are dynamically typed
name = "CodeLearn"
year = 2024
print(f"Welcome to {name} in {year}!")`,
      explained: [
        "<code>#</code> starts a single-line comment — Python ignores everything after it.",
        "<code>print()</code> outputs text or values to the console.",
        "<code>name = \"CodeLearn\"</code> creates a string variable without needing a type keyword.",
        "<code>f\"...{name}...\"</code> is an <strong>f-string</strong> that embeds variables directly inside text."
      ],
      table: {
        title: "Python Syntax Basics",
        headers: ["Concept", "Syntax", "Purpose"],
        rows: [
          ["<code>Comment</code>", "<code># note</code>", "Explain code for humans"],
          ["<code>Output</code>", "<code>print(x)</code>", "Display value on screen"],
          ["<code>Indentation</code>", "<code>4 spaces</code>", "Defines code blocks (instead of <code>{}</code>)"]
        ]
      },
      tip: "Python uses <strong>indentation (spaces)</strong> instead of curly braces <code>{}</code> to define blocks. Always indent consistently with 4 spaces!"
    },
    {
      title: "Variables & Data Types",
      icon: "📦",
      body: `<p>Python has several built-in data types. Variables don't need a type declaration — Python infers it automatically.</p>
<ul>
  <li><strong>int</strong> – whole numbers</li>
  <li><strong>float</strong> – decimal numbers</li>
  <li><strong>str</strong> – text strings</li>
  <li><strong>bool</strong> – True / False</li>
  <li><strong>list, tuple, dict, set</strong> – collections</li>
</ul>`,
      code: `x = 42            # int
pi = 3.14159      # float
name = "Python"   # str
is_cool = True    # bool

# Check the type
print(type(x))    # <class 'int'>
print(type(name)) # <class 'str'>

# F-strings for formatting
print(f"{name} is awesome: {is_cool}")`,
      explained: [
        "<code>x = 42</code> stores an integer (<code>int</code>) in memory.",
        "<code>pi = 3.14159</code> stores a floating-point decimal (<code>float</code>).",
        "<code>is_cool = True</code> is a boolean — notice the capital <code>T</code> in <code>True</code> and <code>F</code> in <code>False</code>.",
        "<code>type(x)</code> inspects and returns the exact data type of any variable."
      ],
      table: {
        title: "Built-in Data Types",
        headers: ["Type", "Example", "Mutable?"],
        rows: [
          ["<code>int</code>", "<code>42, -7</code>", "No"],
          ["<code>float</code>", "<code>3.14</code>", "No"],
          ["<code>str</code>", "<code>\"hello\"</code>", "No"],
          ["<code>list</code>", "<code>[1, 2, 3]</code>", "Yes"],
          ["<code>dict</code>", "<code>{\"a\": 1}</code>", "Yes"]
        ]
      },
      tip: "Use <code>int(\"42\")</code> or <code>str(42)</code> to convert between types (called <strong>type casting</strong>)."
    },
    {
      title: "Control Flow",
      icon: "🔀",
      body: `<p>Control flow lets your program make decisions with <code>if / elif / else</code> and repeat tasks with <code>for</code> and <code>while</code> loops.</p>`,
      code: `# If / elif / else
score = 85
if score >= 90:
    grade = "A"
elif score >= 75:
    grade = "B"
else:
    grade = "C"
print(f"Grade: {grade}")

# For loop
for i in range(1, 6):
    print(f"Count: {i}")

# While loop
count = 0
while count < 3:
    print(f"While: {count}")
    count += 1`
    },
    {
      title: "Functions",
      icon: "⚡",
      body: `<p>Functions let you group reusable code. Use <code>def</code> to define a function. Python supports default arguments, keyword arguments, and *args / **kwargs.</p>`,
      code: `# Basic function
def add(a, b):
    return a + b

print(add(3, 5))   # 8

# Default arguments
def greet(name, greeting="Hello"):
    return f"{greeting}, {name}!"

print(greet("Alice"))         # Hello, Alice!
print(greet("Bob", "Hi"))     # Hi, Bob!

# Lambda (anonymous function)
square = lambda x: x ** 2
print(square(9))   # 81`
    },
    {
      title: "Lists & Dictionaries",
      icon: "📋",
      body: `<p><strong>Lists</strong> are ordered, mutable sequences. <strong>Dictionaries</strong> store key-value pairs. Both are core to Python programming.</p>`,
      code: `# Lists
fruits = ["apple", "banana", "cherry"]
fruits.append("mango")
print(fruits[0])          # apple
print(fruits[-1])         # mango
print(len(fruits))        # 4

# List comprehension
squares = [x**2 for x in range(1, 6)]
print(squares)  # [1, 4, 9, 16, 25]

# Dictionaries
person = {"name": "Alice", "age": 25}
person["city"] = "NYC"
print(person["name"])     # Alice
for k, v in person.items():
    print(f"{k}: {v}")`
    },
    {
      title: "Classes & OOP",
      icon: "🏗️",
      body: `<p>Python supports Object-Oriented Programming (OOP). A <code>class</code> is a blueprint for creating objects with attributes (data) and methods (functions).</p>
<ul>
  <li><code>__init__</code> is the constructor that runs when an object is created</li>
  <li><code>self</code> refers to the current instance</li>
  <li>Subclasses can inherit and override parent methods</li>
</ul>`,
      code: `class Animal:
    def __init__(self, name):
        self.name = name

    def speak(self):
        return f"{self.name} makes a sound."

class Dog(Animal):
    def speak(self):
        return f"{self.name} says Woof!"

pet = Dog("Rex")
print(pet.speak())  # Rex says Woof!`
    },
    {
      title: "Error Handling & Files",
      icon: "🛡️",
      body: `<p>Use <code>try / except / finally</code> to gracefully handle runtime errors without crashing your program. Use the <code>with</code> statement to safely open and auto-close files.</p>`,
      code: `# Error handling
try:
    num = int("abc")
except ValueError as e:
    print(f"Invalid number: {e}")
finally:
    print("Cleanup complete.")

# Reading & writing files safely
with open("notes.txt", "w") as f:
    f.write("Hello, Python!")

with open("notes.txt", "r") as f:
    content = f.read()
    print(content)`
    },
  ],

  javascript: [
    {
      title: "Introduction to JavaScript",
      icon: "🟨",
      body: `<p>JavaScript is the programming language of the web. It runs in every browser and can also run on the server with <strong>Node.js</strong>. It's the only language that runs natively in browsers.</p>
<ul>
  <li>Dynamic & loosely typed</li>
  <li>Event-driven programming</li>
  <li>Runs everywhere (browser, server, mobile)</li>
  <li>Huge ecosystem (npm)</li>
</ul>`,
      code: `// Your first JavaScript
console.log("Hello, World!");

// Variables
let name = "CodeLearn";
const year = 2024;
var legacy = "avoid var";

console.log(\`Welcome to \${name}!\`);`,
      explained: [
        "<code>console.log()</code> prints messages to the browser DevTools console or terminal.",
        "<code>let</code> creates a variable whose value can be reassigned later.",
        "<code>const</code> creates a constant reference that cannot be reassigned.",
        "Backticks (<code>`...`</code>) create <strong>template literals</strong> allowing <code>${variable}</code> interpolation."
      ],
      table: {
        title: "var vs let vs const",
        headers: ["Keyword", "Scope", "Reassignable?", "Recommended?"],
        rows: [
          ["<code>const</code>", "Block", "No", "✅ Default choice"],
          ["<code>let</code>", "Block", "Yes", "✅ When value changes"],
          ["<code>var</code>", "Function", "Yes", "❌ Avoid in modern JS"]
        ]
      },
      tip: "Always default to <code>const</code>, and only switch to <code>let</code> when you know the variable needs to be reassigned."
    },
    {
      title: "Variables & Types",
      icon: "📦",
      body: `<p>JavaScript has dynamic typing. Use <code>const</code> for values that won't change, <code>let</code> for block-scoped variables.</p>`,
      code: `const num = 42;
let text = "JavaScript";
let isDynamic = true;

// typeof operator
console.log(typeof num);       // number
console.log(typeof text);      // string
console.log(typeof isDynamic); // boolean

// Null vs Undefined
let undef;
let empty = null;
console.log(undef);  // undefined
console.log(empty);  // null`
    },
    {
      title: "Functions & Arrow Functions",
      icon: "⚡",
      body: `<p>JavaScript supports traditional function declarations, function expressions, and modern arrow functions. Arrow functions also handle <code>this</code> differently.</p>`,
      code: `// Traditional function
function add(a, b) {
  return a + b;
}

// Arrow function
const multiply = (a, b) => a * b;

// Higher-order functions
const nums = [1, 2, 3, 4, 5];
const doubled = nums.map(n => n * 2);
const evens   = nums.filter(n => n % 2 === 0);
const sum     = nums.reduce((acc, n) => acc + n, 0);

console.log(doubled); // [2, 4, 6, 8, 10]
console.log(evens);   // [2, 4]
console.log(sum);     // 15`
    },
    {
      title: "Arrays & Objects",
      icon: "📋",
      body: `<p>Arrays are ordered lists. Objects are key-value pairs (like dictionaries). Both are extremely common in JavaScript.</p>`,
      code: `// Arrays
const fruits = ["apple", "banana", "cherry"];
fruits.push("mango");
console.log(fruits.length); // 4

// Destructuring
const [first, second, ...rest] = fruits;
console.log(first);  // apple
console.log(rest);   // ["cherry", "mango"]

// Objects
const person = { name: "Alice", age: 25 };
const { name, age } = person; // destructure
console.log(name, age);       // Alice 25

// Spread operator
const updated = { ...person, city: "NYC" };
console.log(updated);`
    },
    {
      title: "Promises & Async/Await",
      icon: "⏳",
      body: `<p>JavaScript is asynchronous. Promises represent a future value. <code>async/await</code> makes working with promises look synchronous.</p>`,
      code: `// Promise
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Async/Await
async function fetchUser(id) {
  await delay(100); // simulate network request
  return { id, name: "Alice" };
}

// Using async function
async function main() {
  const user = await fetchUser(1);
  console.log(\`User: \${user.name}\`);
}
main();`
    },
    {
      title: "DOM & Events",
      icon: "🖱️",
      body: `<p>In the browser, JavaScript interacts with HTML using the <strong>DOM (Document Object Model)</strong>. You can select elements, change their text/styles, and listen for user events like clicks and keystrokes.</p>`,
      code: `// Select an element
const btn = document.querySelector("#myBtn");
const title = document.getElementById("title");

// Update content & style
title.textContent = "Updated Title!";
title.style.color = "#38d9a9";

// Listen for a click event
btn.addEventListener("click", () => {
  console.log("Button clicked!");
  btn.classList.toggle("active");
});`
    },
    {
      title: "Error Handling & Modules",
      icon: "🛡️",
      body: `<p>Wrap risky code (like JSON parsing or network requests) in <code>try / catch</code>. Use ES Modules (<code>export</code> and <code>import</code>) to organize code across multiple files.</p>`,
      code: `// Error handling
try {
  const data = JSON.parse('{"name": "Alice"}');
  console.log(data.name);
} catch (err) {
  console.error("Failed to parse JSON:", err.message);
}

// ES Modules (math.js)
export const add = (a, b) => a + b;
export default function multiply(a, b) { return a * b; }

// Importing (app.js)
// import multiply, { add } from './math.js';`
    },
  ],

  java: [
    {
      title: "Introduction to Java",
      icon: "☕",
      body: `<p>Java is a class-based, object-oriented language designed with the principle <em>"write once, run anywhere."</em> It runs on the JVM (Java Virtual Machine).</p>
<ul>
  <li>Strongly typed</li>
  <li>Object-oriented</li>
  <li>Platform independent (JVM)</li>
  <li>Widely used in enterprise, Android</li>
</ul>`,
      code: `// Java Hello World
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
        
        // Variables
        String name = "CodeLearn";
        int year = 2024;
        System.out.println("Welcome to " + name + " in " + year);
    }
}`,
      explained: [
        "Every Java application must have a <code>class</code> matching the filename (<code>Main.java</code>).",
        "<code>public static void main(String[] args)</code> is the entry point where the JVM starts running your code.",
        "<code>System.out.println()</code> prints a line of text to the console.",
        "Every statement in Java must end with a semicolon <code>;</code>."
      ],
      tip: "Java is <strong>case-sensitive</strong> — <code>Main</code> and <code>main</code> are completely different identifiers!"
    },
    {
      title: "Variables & Data Types",
      icon: "📦",
      body: `<p>Java is statically typed — every variable must have a declared type. Primitive types include <code>int, double, char, boolean</code>. Reference types include <code>String</code>, arrays, and objects.</p>`,
      code: `public class Types {
    public static void main(String[] args) {
        int age = 25;
        double price = 9.99;
        char grade = 'A';
        boolean isActive = true;
        String name = "Alice";
        
        // Print types
        System.out.println("Name: " + name);
        System.out.println("Age: " + age);
        System.out.printf("Price: %.2f%n", price);
    }
}`
    },
    {
      title: "Object-Oriented Programming",
      icon: "🏗️",
      body: `<p>Java is built around OOP. Classes are blueprints for objects. The four pillars are: <strong>Encapsulation, Inheritance, Polymorphism, Abstraction</strong>.</p>`,
      code: `// Class with constructor & methods
public class Animal {
    private String name;
    private String sound;
    
    public Animal(String name, String sound) {
        this.name = name;
        this.sound = sound;
    }
    
    public void speak() {
        System.out.println(name + " says " + sound);
    }
}

// Subclass (Inheritance)
public class Dog extends Animal {
    public Dog(String name) {
        super(name, "Woof!");
    }
    
    public void fetch() {
        System.out.println("Fetching ball!");
    }
}`
    },
    {
      title: "Arrays & Collections",
      icon: "📋",
      body: `<p>Java has fixed-size arrays and the <strong>Collections Framework</strong> for dynamic data: ArrayList, HashMap, HashSet, etc.</p>`,
      code: `import java.util.ArrayList;
import java.util.HashMap;

public class Collections {
    public static void main(String[] args) {
        // ArrayList
        ArrayList<String> list = new ArrayList<>();
        list.add("Apple");
        list.add("Banana");
        list.add("Cherry");
        
        for (String fruit : list) {
            System.out.println(fruit);
        }
        
        // HashMap
        HashMap<String, Integer> scores = new HashMap<>();
        scores.put("Alice", 95);
        scores.put("Bob", 88);
        System.out.println("Alice: " + scores.get("Alice"));
    }
}`
    },
    {
      title: "Interfaces & Exceptions",
      icon: "🛡️",
      body: `<p>An <strong>interface</strong> defines a contract of methods a class must implement. Use <code>try / catch / finally</code> to handle exceptions cleanly.</p>`,
      code: `interface Playable {
    void play();
}

class Guitar implements Playable {
    public void play() {
        System.out.println("Strumming guitar 🎸");
    }
}

public class Main {
    public static void main(String[] args) {
        try {
            int result = 10 / 0;
        } catch (ArithmeticException e) {
            System.out.println("Cannot divide by zero!");
        } finally {
            System.out.println("Done.");
        }
    }
}`
    },
  ],

  html: [
    {
      title: "Introduction to HTML",
      icon: "🌐",
      body: `<p>HTML (HyperText Markup Language) is the standard markup language for creating web pages. It describes the <strong>structure</strong> of a web page using elements (tags).</p>`,
      code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My First Page</title>
</head>
<body>
  <h1>Hello, World!</h1>
  <p>This is my first HTML page.</p>
</body>
</html>`,
      explained: [
        "The <code>&lt;!DOCTYPE html&gt;</code> declaration defines that this document is an HTML5 document.",
        "The <code>&lt;html&gt;</code> element is the root element of an HTML page.",
        "The <code>&lt;head&gt;</code> element contains meta information about the page (not shown on the page itself).",
        "The <code>&lt;title&gt;</code> element specifies a title for the HTML page (shown in the browser tab).",
        "The <code>&lt;body&gt;</code> element defines the document's body — everything visible on the page.",
        "The <code>&lt;h1&gt;</code> element defines a large heading, and <code>&lt;p&gt;</code> defines a paragraph."
      ],
      table: {
        title: "Anatomy of an HTML Element",
        headers: ["Start tag", "Element content", "End tag"],
        rows: [
          ["<code>&lt;h1&gt;</code>", "My First Heading", "<code>&lt;/h1&gt;</code>"],
          ["<code>&lt;p&gt;</code>", "My first paragraph.", "<code>&lt;/p&gt;</code>"],
          ["<code>&lt;br&gt;</code>", "<em>none (void element)</em>", "<em>none</em>"]
        ]
      },
      tip: "Some HTML elements (like <code>&lt;br&gt;</code>, <code>&lt;img&gt;</code>, and <code>&lt;input&gt;</code>) are <strong>void elements</strong> and do not have an end tag."
    },
    {
      title: "Text & Headings",
      icon: "📝",
      body: `<p>HTML has six levels of headings (<code>h1</code>–<code>h6</code>) and many text formatting tags like <code>p, strong, em, span, br, hr</code>.</p>`,
      code: `<h1>Main Heading (h1)</h1>
<h2>Sub Heading (h2)</h2>
<h3>Section (h3)</h3>

<p>This is a <strong>bold</strong> word and an <em>italic</em> word.</p>
<p>Visit <a href="https://google.com">Google</a></p>

<!-- This is a comment -->
<hr>
<p>Text with a <br> line break.</p>`
    },
    {
      title: "Lists & Links",
      icon: "🔗",
      body: `<p>HTML supports <strong>ordered</strong> (<code>ol</code>) and <strong>unordered</strong> (<code>ul</code>) lists, and hyperlinks with the <code>a</code> tag.</p>`,
      code: `<!-- Unordered List -->
<ul>
  <li>HTML</li>
  <li>CSS</li>
  <li>JavaScript</li>
</ul>

<!-- Ordered List -->
<ol>
  <li>Learn HTML</li>
  <li>Style with CSS</li>
  <li>Add Interactivity</li>
</ol>

<!-- Links -->
<a href="https://example.com" target="_blank">Open Link</a>
<a href="#section">Jump to Section</a>`
    },
    {
      title: "Forms & Inputs",
      icon: "📋",
      body: `<p>HTML forms collect user input. Common input types include text, email, password, number, radio, checkbox, and submit.</p>`,
      code: `<form action="/submit" method="POST">
  <label for="name">Name:</label>
  <input type="text" id="name" name="name" required>
  
  <label for="email">Email:</label>
  <input type="email" id="email" name="email">
  
  <label>Skill Level:</label>
  <input type="radio" name="level" value="beginner"> Beginner
  <input type="radio" name="level" value="pro"> Pro
  
  <label>
    <input type="checkbox" name="agree"> I agree
  </label>
  
  <button type="submit">Submit</button>
</form>`
    },
    {
      title: "Semantic HTML5",
      icon: "🧱",
      body: `<p>Semantic tags describe the <strong>meaning</strong> of content to browsers, search engines, and screen readers instead of using generic <code>&lt;div&gt;</code> tags everywhere.</p>
<ul>
  <li><code>&lt;header&gt;</code> &amp; <code>&lt;nav&gt;</code> – top bar and navigation</li>
  <li><code>&lt;main&gt;</code>, <code>&lt;section&gt;</code>, <code>&lt;article&gt;</code> – primary content</li>
  <li><code>&lt;aside&gt;</code> &amp; <code>&lt;footer&gt;</code> – sidebars and bottom info</li>
</ul>`,
      code: `<header>
  <nav>
    <a href="/">Home</a>
    <a href="/blog">Blog</a>
  </nav>
</header>

<main>
  <article>
    <h1>Understanding Semantic HTML</h1>
    <p>Clean structure improves accessibility and SEO.</p>
  </article>
</main>

<footer>
  <p>&copy; 2024 CodeLearn</p>
</footer>`
    },
  ],

  css: [
    {
      title: "Introduction to CSS",
      icon: "🎨",
      body: `<p>CSS (Cascading Style Sheets) controls the <strong>visual presentation</strong> of HTML. It lets you control colors, fonts, layout, spacing, and animations.</p>
<p>CSS can be applied inline, inside a <code>&lt;style&gt;</code> tag, or in an external <code>.css</code> file.</p>`,
      code: `/* External stylesheet */
body {
  font-family: Arial, sans-serif;
  background-color: #f0f0f0;
  color: #333;
  margin: 0;
  padding: 0;
}

h1 {
  color: #6c63ff;
  text-align: center;
}

p {
  font-size: 16px;
  line-height: 1.6;
}`,
      explained: [
        "<code>body { ... }</code> is a <strong>selector</strong> that targets the entire visible page.",
        "<code>font-family</code> sets a fallback list of fonts in case the first one isn't installed.",
        "<code>color</code> sets the text color, while <code>background-color</code> sets the background.",
        "<code>line-height: 1.6</code> adds comfortable vertical spacing between lines of text."
      ],
      table: {
        title: "Ways to Add CSS",
        headers: ["Method", "Where", "Best For"],
        rows: [
          ["External", "<code>&lt;link rel=\"stylesheet\"&gt;</code>", "✅ Real projects (reusable)"],
          ["Internal", "<code>&lt;style&gt;</code> in <code>&lt;head&gt;</code>", "Single-page styles"],
          ["Inline", "<code>style=\"...\"</code> attribute", "Quick overrides only"]
        ]
      },
      tip: "Keep your styles in an external <code>.css</code> file so you can style multiple HTML pages from one place!"
    },
    {
      title: "Selectors & Specificity",
      icon: "🎯",
      body: `<p>CSS selectors target HTML elements. Specificity determines which rule wins when multiple rules conflict. Order: inline > id > class > element.</p>`,
      code: `/* Element selector */
p { color: gray; }

/* Class selector */
.highlight { color: yellow; background: black; }

/* ID selector */
#header { font-size: 2rem; }

/* Descendant selector */
nav a { text-decoration: none; }

/* Pseudo-classes */
a:hover { color: red; }
li:nth-child(odd) { background: #eee; }

/* Attribute selector */
input[type="text"] { border: 2px solid blue; }`
    },
    {
      title: "Box Model & Layout",
      icon: "📐",
      body: `<p>Every HTML element is a box. The box model consists of: <strong>content → padding → border → margin</strong>.</p>`,
      code: `.box {
  width: 200px;
  height: 100px;
  padding: 20px;        /* inside spacing */
  border: 2px solid #6c63ff;
  margin: 16px auto;    /* outside spacing */
  box-sizing: border-box; /* include padding in width */
  border-radius: 12px;
}

/* Flexbox layout */
.container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}

/* Grid layout */
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}`
    },
    {
      title: "Colors & Gradients",
      icon: "🌈",
      body: `<p>CSS supports named colors, hex codes, RGB, HSL, and linear/radial gradients.</p>`,
      code: `.color-examples {
  /* Named colors */
  color: coral;
  
  /* Hex */
  background-color: #6c63ff;
  
  /* RGB */
  border-color: rgb(72, 207, 173);
  
  /* HSL */
  box-shadow: 0 4px 20px hsl(250, 100%, 50%, .3);
}

/* Gradients */
.gradient-bg {
  background: linear-gradient(135deg, #6c63ff, #48cfad);
}

.radial-bg {
  background: radial-gradient(circle at center, #6c63ff, #0d0f1a);
}`
    },
    {
      title: "Transitions & Responsive Design",
      icon: "📱",
      body: `<p>Use <strong>transitions</strong> and <code>@keyframes</code> for smooth animations, and <strong>media queries</strong> (<code>@media</code>) to adapt layouts for mobile and tablet screens.</p>`,
      code: `/* Smooth hover transition */
.card {
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}
.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 30px rgba(0,0,0,0.3);
}

/* Responsive breakpoint */
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}

@media (max-width: 768px) {
  .grid {
    grid-template-columns: 1fr;
  }
}`
    },
  ],

  typescript: [
    {
      title: "Introduction to TypeScript",
      icon: "🔷",
      body: `<p>TypeScript is a <strong>superset of JavaScript</strong> that adds static typing. TypeScript compiles to plain JavaScript and helps catch errors at compile time.</p>`,
      code: `// TypeScript adds types to JavaScript
const name: string = "CodeLearn";
const year: number = 2024;
const isActive: boolean = true;

// Type inference (TS figures it out)
let count = 0; // inferred as number
count = "hello"; // ❌ Error: Type 'string' is not assignable

console.log(\`\${name} - \${year}\`);`,
      explained: [
        "<code>: string</code>, <code>: number</code>, and <code>: boolean</code> are <strong>type annotations</strong>.",
        "Even without an annotation, TypeScript infers <code>let count = 0</code> as <code>number</code>.",
        "Assigning <code>\"hello\"</code> to a <code>number</code> variable triggers an immediate compile-time error before the code ever runs!"
      ],
      tip: "TypeScript types are erased when compiled to JavaScript — you get full safety during development with zero runtime overhead."
    },
    {
      title: "Interfaces & Types",
      icon: "📋",
      body: `<p>Interfaces define the shape of an object. Types are similar but more flexible — they can represent unions, primitives, and more.</p>`,
      code: `// Interface
interface User {
  id: number;
  name: string;
  email?: string;  // optional
}

// Type alias
type Status = "active" | "inactive" | "pending";

// Using them
const user: User = { id: 1, name: "Alice" };
const status: Status = "active";

// Generic interface
interface ApiResponse<T> {
  data: T;
  error?: string;
}

const response: ApiResponse<User> = { data: user };`
    },
    {
      title: "Functions with Types",
      icon: "⚡",
      body: `<p>TypeScript allows you to type function parameters and return values, making your code self-documenting and safer.</p>`,
      code: `// Typed function
function add(a: number, b: number): number {
  return a + b;
}

// Arrow with return type
const greet = (name: string): string => \`Hello, \${name}!\`;

// Generics in functions
function firstItem<T>(arr: T[]): T | undefined {
  return arr[0];
}

const first = firstItem([1, 2, 3]);     // number
const word  = firstItem(["a", "b"]);   // string`
    },
    {
      title: "Enums & Type Narrowing",
      icon: "🔍",
      body: `<p><strong>Type narrowing</strong> lets TypeScript figure out a more specific type inside <code>if</code> checks using <code>typeof</code>, <code>in</code>, or discriminated unions.</p>`,
      code: `// Discriminated union
type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; side: number };

function area(shape: Shape): number {
  if (shape.kind === "circle") {
    return Math.PI * shape.radius ** 2;
  }
  return shape.side ** 2;
}

// Utility types
interface User { id: number; name: string; email: string; }
type UserPreview = Pick<User, "id" | "name">;
type PartialUser = Partial<User>;`
    },
  ],

  rust: [
    {
      title: "Introduction to Rust",
      icon: "🦀",
      body: `<p>Rust is a systems programming language focused on <strong>safety, speed, and concurrency</strong>. It prevents memory bugs at compile time through its unique ownership system.</p>`,
      code: `// Rust Hello World
fn main() {
    println!("Hello, World! 🦀");
    
    // Variables are immutable by default
    let x = 5;
    let mut y = 10;  // mutable
    y += x;
    
    println!("x = {}, y = {}", x, y);
}`,
      explained: [
        "<code>fn main()</code> defines the main entry function of every Rust program.",
        "<code>println!()</code> has a <code>!</code> because it is a <strong>macro</strong>, not a regular function.",
        "Variables in Rust are <strong>immutable</strong> by default (<code>let x = 5</code>).",
        "Adding <code>mut</code> (<code>let mut y = 10</code>) explicitly allows the variable to be changed."
      ],
      tip: "Keeping variables immutable by default prevents accidental bugs and makes concurrent code much safer."
    },
    {
      title: "Ownership & Borrowing",
      icon: "🔐",
      body: `<p>Rust's ownership system ensures memory safety without a garbage collector. Each value has one owner, and data can be <em>borrowed</em> (referenced) immutably or mutably.</p>`,
      code: `fn main() {
    // Ownership
    let s1 = String::from("hello");
    let s2 = s1; // s1 is MOVED to s2
    // println!("{}", s1); // ❌ s1 is invalid now
    println!("{}", s2);    // ✅
    
    // Borrowing (references)
    let s3 = String::from("world");
    let len = calculate_len(&s3); // borrow
    println!("{} has {} chars", s3, len); // s3 still valid!
}

fn calculate_len(s: &String) -> usize {
    s.len()
}`
    },
    {
      title: "Structs, Enums & Pattern Matching",
      icon: "🧩",
      body: `<p>Rust uses <code>struct</code> for custom data types and <code>enum</code> with <code>match</code> for exhaustive pattern matching. <code>Option&lt;T&gt;</code> and <code>Result&lt;T, E&gt;</code> replace null and exceptions.</p>`,
      code: `struct User {
    name: String,
    active: bool,
}

enum Status {
    Online,
    Offline,
}

fn check_status(s: Status) {
    match s {
        Status::Online  => println!("User is online 🟢"),
        Status::Offline => println!("User is offline ⚫"),
    }
}

fn main() {
    let u = User { name: String::from("Alice"), active: true };
    println!("User: {}", u.name);
    check_status(Status::Online);
}`
    },
  ],

  go: [
    {
      title: "Introduction to Go",
      icon: "🐹",
      body: `<p>Go (Golang) is a statically typed, compiled language created at Google. It's known for its simplicity, fast compilation, and excellent support for concurrency via <strong>goroutines</strong>.</p>`,
      code: `// Go Hello World
package main

import "fmt"

func main() {
    fmt.Println("Hello, World! 🐹")
    
    // Variables
    name := "CodeLearn"   // short declaration
    var year int = 2024
    
    fmt.Printf("Welcome to %s in %d!\\n", name, year)
}`,
      explained: [
        "<code>package main</code> tells Go this file compiles into an executable program.",
        "<code>import \"fmt\"</code> brings in Go's formatting and printing package.",
        "<code>:=</code> is Go's short variable declaration — it declares and infers the type in one step.",
        "<code>%s</code> and <code>%d</code> are format verbs for strings and integers."
      ],
      tip: "Go has no unused variable tolerance — if you declare a variable or import a package and don't use it, Go won't compile!"
    },
    {
      title: "Functions & Multiple Return Values",
      icon: "⚡",
      body: `<p>Go functions can return multiple values — a common pattern for returning a result and an error.</p>`,
      code: `package main

import (
    "errors"
    "fmt"
)

func divide(a, b float64) (float64, error) {
    if b == 0 {
        return 0, errors.New("division by zero")
    }
    return a / b, nil
}

func main() {
    result, err := divide(10, 3)
    if err != nil {
        fmt.Println("Error:", err)
    } else {
        fmt.Printf("Result: %.2f\\n", result)
    }
}`
    },
    {
      title: "Structs, Slices & Goroutines",
      icon: "🚀",
      body: `<p>Go uses <strong>structs</strong> instead of classes, <strong>slices</strong> for dynamic arrays, and <strong>goroutines</strong> (<code>go fn()</code>) for lightweight concurrency.</p>`,
      code: `package main

import (
    "fmt"
    "time"
)

type User struct {
    Name string
    Age  int
}

func sayHello(name string) {
    fmt.Println("Hello from goroutine,", name)
}

func main() {
    u := User{Name: "Alice", Age: 25}
    go sayHello(u.Name) // runs concurrently
    time.Sleep(50 * time.Millisecond)
}`
    },
  ],

  csharp: [
    {
      title: "Introduction to C#",
      icon: "💎",
      body: `<p>C# (C-Sharp) is a modern, object-oriented language by Microsoft. It runs on the <strong>.NET</strong> platform and is widely used for desktop apps, games (Unity), web apps (ASP.NET), and more.</p>`,
      code: `// C# Hello World
using System;

class Program {
    static void Main(string[] args) {
        Console.WriteLine("Hello, World! 💎");
        
        // Variables
        string name = "CodeLearn";
        int year = 2024;
        Console.WriteLine($"Welcome to {name} in {year}!");
    }
}`,
      explained: [
        "<code>using System;</code> imports the core .NET namespace containing <code>Console</code>.",
        "<code>static void Main</code> is the program's starting point.",
        "<code>$\"...{name}...\"</code> is C# string interpolation — clean and readable."
      ],
      tip: "In modern C# (.NET 6+), you can even write <strong>top-level statements</strong> without boilerplate <code>class Program</code>!"
    },
    {
      title: "Classes & OOP",
      icon: "🏗️",
      body: `<p>C# is fully object-oriented. Classes, inheritance, interfaces, and properties are first-class citizens.</p>`,
      code: `using System;

class Animal {
    public string Name { get; set; }
    
    public Animal(string name) {
        Name = name;
    }
    
    public virtual void Speak() {
        Console.WriteLine($"{Name} makes a sound.");
    }
}

class Dog : Animal {
    public Dog(string name) : base(name) {}
    
    public override void Speak() {
        Console.WriteLine($"{Name} barks: Woof!");
    }
}

// Usage
var dog = new Dog("Rex");
dog.Speak(); // Rex barks: Woof!`
    },
    {
      title: "LINQ & Async/Await",
      icon: "⚡",
      body: `<p><strong>LINQ</strong> lets you query collections cleanly in C#, while <code>async</code> and <code>await</code> make asynchronous I/O easy to read.</p>`,
      code: `using System;
using System.Linq;
using System.Collections.Generic;
using System.Threading.Tasks;

class Demo {
    static async Task Main() {
        var numbers = new List<int> { 1, 2, 3, 4, 5, 6 };
        var evens = numbers.Where(n => n % 2 == 0).Select(n => n * 10);

        foreach (var n in evens) Console.WriteLine(n); // 20, 40, 60

        await Task.Delay(100);
        Console.WriteLine("Async work complete!");
    }
}`
    },
  ],

  cpp: [
    {
      title: "Introduction to C++",
      icon: "⚙️",
      body: `<p>C++ is a general-purpose, compiled language that extends C with object-oriented, generic, and functional programming features. It's used in game engines, OS, embedded systems, and high-performance applications.</p>`,
      code: `// C++ Hello World
#include <iostream>
#include <string>
using namespace std;

int main() {
    cout << "Hello, World! ⚙️" << endl;
    
    string name = "CodeLearn";
    int year = 2024;
    cout << "Welcome to " << name << " in " << year << endl;
    
    return 0;
}`,
      explained: [
        "<code>#include &lt;iostream&gt;</code> includes the standard input/output stream library.",
        "<code>cout &lt;&lt; ... &lt;&lt; endl</code> sends text to the console and adds a newline.",
        "<code>return 0;</code> tells the operating system the program finished without errors."
      ],
      tip: "In larger C++ projects, prefer <code>std::cout</code> over <code>using namespace std;</code> to avoid name collisions."
    },
    {
      title: "Classes & Objects",
      icon: "🏗️",
      body: `<p>C++ supports OOP. Classes bundle data (attributes) and behavior (methods). Access modifiers: <code>public</code>, <code>private</code>, <code>protected</code>.</p>`,
      code: `#include <iostream>
#include <string>
using namespace std;

class Rectangle {
private:
    double width, height;

public:
    Rectangle(double w, double h) : width(w), height(h) {}
    
    double area() { return width * height; }
    double perimeter() { return 2 * (width + height); }
    
    void display() {
        cout << "Area: " << area() << endl;
        cout << "Perimeter: " << perimeter() << endl;
    }
};

int main() {
    Rectangle rect(5.0, 3.0);
    rect.display();
    return 0;
}`,
      explained: [
        "<code>private:</code> hides <code>width</code> and <code>height</code> so outside code cannot modify them directly (encapsulation).",
        "<code>Rectangle(double w, double h) : width(w), height(h) {}</code> is a constructor with an <strong>initializer list</strong>.",
        "<code>area()</code> and <code>perimeter()</code> are public methods that compute values from the object's state."
      ],
      tip: "Prefer <strong>initializer lists</strong> in C++ constructors — they initialize members directly instead of assigning after default construction."
    },
    {
      title: "Pointers, References & STL",
      icon: "🧠",
      body: `<p>C++ gives you direct memory control with <strong>pointers</strong> (<code>*</code>) and <strong>references</strong> (<code>&amp;</code>). Modern C++ prefers smart pointers and the <strong>STL</strong> (<code>vector</code>, <code>map</code>, <code>algorithm</code>).</p>`,
      code: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int x = 10;
    int* ptr = &x;   // pointer stores address of x
    *ptr = 20;       // modifies x via pointer
    cout << "x = " << x << endl;

    vector<int> nums = {5, 2, 8, 1};
    sort(nums.begin(), nums.end());
    for (int n : nums) cout << n << " "; // 1 2 5 8
    return 0;
}`,
      explained: [
        "<code>&amp;x</code> gets the memory address of <code>x</code>; <code>int* ptr</code> stores that address.",
        "<code>*ptr = 20</code> dereferences the pointer to change the value stored at that address.",
        "<code>std::vector&lt;int&gt;</code> is a dynamic array that grows automatically.",
        "<code>std::sort(nums.begin(), nums.end())</code> sorts the vector in-place in <code>O(n log n)</code> time."
      ],
      tip: "In modern C++, use <code>std::unique_ptr</code> or references (<code>const T&amp;</code>) instead of raw owning pointers to avoid memory leaks."
    },
  ],
};

// ============================================================
// QUIZZES per language
// ============================================================
const QUIZZES = {
  python: [
    { q: "Which keyword is used to define a function in Python?", opts: ["func", "def", "function", "lambda"], ans: 1 },
    { q: "What is the output of print(type(42))?", opts: ["<class 'str'>", "<class 'float'>", "<class 'int'>", "int"], ans: 2 },
    { q: "How do you start a comment in Python?", opts: ["//", "<!--", "#", "/*"], ans: 2 },
    { q: "Which of these is a valid Python f-string?", opts: ['f"Hello {name}"', '"Hello" + name', 'f Hello {name}', '$(name)'], ans: 0 },
    { q: "What does len([1, 2, 3, 4]) return?", opts: ["3", "4", "5", "Error"], ans: 1 },
    { q: "Which loop is used to iterate over a list in Python?", opts: ["for", "foreach", "loop", "repeat"], ans: 0 },
    { q: "What keyword creates a list comprehension?", opts: ["for in []", "list()", "[... for ...]", "map()"], ans: 2 },
    { q: "Which method is the constructor in a Python class?", opts: ["__start__", "__init__", "constructor", "__new__"], ans: 1 },
    { q: "Which statement safely handles runtime errors in Python?", opts: ["try / catch", "try / except", "handle / error", "catch / finally"], ans: 1 },
  ],

  javascript: [
    { q: "Which keyword declares a block-scoped variable in JavaScript?", opts: ["var", "let", "set", "define"], ans: 1 },
    { q: "What is the output of typeof null?", opts: ["null", "undefined", "object", "boolean"], ans: 2 },
    { q: "How do you write an arrow function?", opts: ["function =>", "const f = x => x", "def f(x): x", "fun f(x) => x"], ans: 1 },
    { q: "What method adds an item to the end of an array?", opts: ["push()", "add()", "append()", "insert()"], ans: 0 },
    { q: "Which keyword is used to handle rejected Promises?", opts: ["catch", "fail", "except", "error"], ans: 0 },
    { q: "What does === check?", opts: ["Value only", "Type only", "Value and type", "Reference"], ans: 2 },
    { q: "Which array method returns a new array?", opts: ["forEach()", "map()", "find()", "every()"], ans: 1 },
    { q: "Which method attaches an event handler to a DOM element?", opts: ["onEvent()", "addEventListener()", "listen()", "attachEvent()"], ans: 1 },
  ],

  java: [
    { q: "What is the entry point of a Java program?", opts: ["start()", "main()", "run()", "init()"], ans: 1 },
    { q: "Which keyword defines a class in Java?", opts: ["class", "Class", "object", "type"], ans: 0 },
    { q: "What is JVM?", opts: ["Java Visual Machine", "Java Virtual Machine", "Java Variable Method", "Just Valid Method"], ans: 1 },
    { q: "How do you print output in Java?", opts: ["print()", "echo()", "System.out.println()", "console.log()"], ans: 2 },
    { q: "Which data type stores decimal numbers in Java?", opts: ["int", "char", "double", "String"], ans: 2 },
    { q: "Which keyword is used to implement an interface in Java?", opts: ["extends", "implements", "inherits", "uses"], ans: 1 },
  ],

  html: [
    { q: "What does HTML stand for?", opts: ["HyperText Markup Language", "High Transfer Markup Language", "HyperText Making Language", "HTML Text Modeling Language"], ans: 0 },
    { q: "Which tag creates the largest heading?", opts: ["<h6>", "<h1>", "<head>", "<title>"], ans: 1 },
    { q: "Which tag is used for creating a hyperlink?", opts: ["<link>", "<href>", "<a>", "<url>"], ans: 2 },
    { q: "What attribute specifies a hyperlink destination?", opts: ["src", "href", "link", "url"], ans: 1 },
    { q: "Which tag creates an unordered list?", opts: ["<ol>", "<li>", "<ul>", "<list>"], ans: 2 },
    { q: "Where is the <title> tag placed?", opts: ["<body>", "<footer>", "<head>", "<html>"], ans: 2 },
    { q: "Which semantic tag represents the main content of a page?", opts: ["<div id='main'>", "<main>", "<center>", "<body-content>"], ans: 1 },
  ],

  css: [
    { q: "What does CSS stand for?", opts: ["Computer Style Sheets", "Cascading Style Sheets", "Creative Style Sheets", "Colorful Style Sheets"], ans: 1 },
    { q: "Which property changes the text color?", opts: ["font-color", "text-color", "color", "foreground-color"], ans: 2 },
    { q: "How do you select an element with class 'box'?", opts: ["#box", ".box", "box", "*box"], ans: 1 },
    { q: "Which display value enables flexbox?", opts: ["block", "inline", "flex", "grid"], ans: 2 },
    { q: "What property adds space inside an element's border?", opts: ["margin", "spacing", "padding", "gap"], ans: 2 },
    { q: "How do you add a gradient background?", opts: ["background: gradient()", "background: linear-gradient()", "gradient: linear()", "color: gradient()"], ans: 1 },
    { q: "Which rule is used for responsive screen sizes in CSS?", opts: ["@responsive", "@media", "@screen", "@viewport"], ans: 1 },
  ],

  typescript: [
    { q: "TypeScript is a superset of which language?", opts: ["Java", "Python", "JavaScript", "C#"], ans: 2 },
    { q: "How do you declare an optional property in an interface?", opts: ["prop!", "prop?", "optional prop", "prop | undefined"], ans: 1 },
    { q: "What symbol is used for union types?", opts: ["&", "|", "?", "!"], ans: 1 },
    { q: "What does <T> represent in TypeScript?", opts: ["Template", "Type error", "Generic type parameter", "Tuple"], ans: 2 },
    { q: "TypeScript compiles to:", opts: ["Machine code", "Java bytecode", "JavaScript", "WebAssembly"], ans: 2 },
    { q: "Which utility type makes all properties of T optional?", opts: ["Optional<T>", "Partial<T>", "Nullable<T>", "Pick<T>"], ans: 1 },
  ],

  rust: [
    { q: "What is Rust's key safety feature?", opts: ["Garbage collection", "Ownership system", "Reference counting", "Memory pools"], ans: 1 },
    { q: "How do you declare a mutable variable in Rust?", opts: ["var x", "let mut x", "mut let x", "mutable x"], ans: 1 },
    { q: "What macro prints output in Rust?", opts: ["print()", "console.log()", "println!()", "echo!()"], ans: 2 },
    { q: "What does & mean in Rust?", opts: ["Pointer", "Reference (borrow)", "Address-of", "Mutable access"], ans: 1 },
    { q: "Which keyword is used for exhaustive pattern matching in Rust?", opts: ["switch", "case", "match", "select"], ans: 2 },
  ],

  go: [
    { q: "Go was created by:", opts: ["Microsoft", "Facebook", "Google", "Apple"], ans: 2 },
    { q: "What is Go's concurrency primitive?", opts: ["Thread", "Promise", "Goroutine", "Fiber"], ans: 2 },
    { q: "How do you declare a variable in Go using short syntax?", opts: ["let x = 5", "var x := 5", "x := 5", "const x = 5"], ans: 2 },
    { q: "What is the entry point function in Go?", opts: ["Start()", "Main()", "main()", "run()"], ans: 2 },
    { q: "Which keyword launches a function as a goroutine?", opts: ["async", "spawn", "go", "run"], ans: 2 },
  ],

  csharp: [
    { q: "C# was developed by:", opts: ["Oracle", "Google", "Microsoft", "Apple"], ans: 2 },
    { q: "Which platform does C# primarily run on?", opts: ["JVM", ".NET", "Node.js", "V8"], ans: 1 },
    { q: "What keyword defines a class property with a getter/setter?", opts: ["property", "get/set", "{ get; set; }", "prop"], ans: 2 },
    { q: "How do you interpolate a string in C#?", opts: ['$"Hello {name}"', '"Hello" + name', '`Hello ${name}`', 'f"Hello {name}"'], ans: 0 },
    { q: "What library lets you query collections cleanly in C#?", opts: ["LINQ", "JQuery", "Stream", "QueryX"], ans: 0 },
  ],

  cpp: [
    { q: "What is the entry point function in C++?", opts: ["start()", "begin()", "main()", "run()"], ans: 2 },
    { q: "Which header provides cout?", opts: ["<stdio.h>", "<iostream>", "<string>", "<output>"], ans: 1 },
    { q: "What is a pointer in C++?", opts: ["A variable that holds a type", "A variable that stores a memory address", "A reference to another variable", "A constant value"], ans: 1 },
    { q: "How do you access a class member through a pointer?", opts: [".", "->", "::", "=>"], ans: 1 },
    { q: "Which STL container represents a dynamic array in C++?", opts: ["array", "list", "vector", "map"], ans: 2 },
  ],
};

// Playground default code
const PLAYGROUND_DEFAULTS = {
  python: `# Python Playground
def fibonacci(n):
    a, b = 0, 1
    result = []
    for _ in range(n):
        result.append(a)
        a, b = b, a + b
    return result

nums = fibonacci(10)
print("Fibonacci:", nums)
print("Sum:", sum(nums))

# List comprehension
evens = [x for x in nums if x % 2 == 0]
print("Even numbers:", evens)`,

  javascript: `// JavaScript Playground
function fibonacci(n) {
  let [a, b] = [0, 1];
  const result = [];
  for (let i = 0; i < n; i++) {
    result.push(a);
    [a, b] = [b, a + b];
  }
  return result;
}

const nums = fibonacci(10);
console.log("Fibonacci:", nums.join(", "));
console.log("Sum:", nums.reduce((a, b) => a + b, 0));

const evens = nums.filter(n => n % 2 === 0);
console.log("Evens:", evens.join(", "));`,

  html: `<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; padding: 20px; background: #0d0f1a; color: white; }
    h1 { color: #6c63ff; }
    .card { background: #1a1f38; border-radius: 12px; padding: 20px; margin: 10px 0; }
  </style>
</head>
<body>
  <h1>🌐 Hello from HTML!</h1>
  <div class="card">
    <h2>Welcome to CodeLearn</h2>
    <p>Edit this HTML and click <strong>Run</strong> to preview.</p>
  </div>
  <ul>
    <li>HTML structures content</li>
    <li>CSS adds style</li>
    <li>JavaScript adds behavior</li>
  </ul>
</body>
</html>`,

  css: `<!DOCTYPE html>
<html>
<head>
<style>
  /* CSS Playground - Edit the styles! */
  body {
    font-family: 'Inter', sans-serif;
    background: #0d0f1a;
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    margin: 0;
  }

  .card {
    background: linear-gradient(135deg, #6c63ff, #48cfad);
    padding: 3px;
    border-radius: 16px;
    box-shadow: 0 20px 60px rgba(108,99,255,0.4);
  }

  .card-inner {
    background: #12152b;
    border-radius: 14px;
    padding: 2rem 2.5rem;
    color: white;
    text-align: center;
  }

  h1 { font-size: 2rem; margin-bottom: .5rem; }
  p  { color: #8892b0; }

  .btn {
    display: inline-block;
    margin-top: 1.2rem;
    background: #6c63ff;
    color: white;
    padding: .6rem 1.6rem;
    border-radius: 50px;
    font-weight: 700;
    cursor: pointer;
    transition: transform .2s;
  }
  .btn:hover { transform: scale(1.05); }
</style>
</head>
<body>
  <div class="card">
    <div class="card-inner">
      <h1>🎨 CSS Magic</h1>
      <p>Edit the styles and click Run!</p>
      <div class="btn">Learn More</div>
    </div>
  </div>
</body>
</html>`,

  java: `// Java simulation (runs in browser)
// Note: Actual compilation requires a Java compiler
public class Main {
    static int fibonacci(int n) {
        if (n <= 1) return n;
        return fibonacci(n - 1) + fibonacci(n - 2);
    }
    
    public static void main(String[] args) {
        System.out.println("Fibonacci sequence:");
        for (int i = 0; i < 10; i++) {
            System.out.print(fibonacci(i) + " ");
        }
        System.out.println();
        System.out.println("Done!");
    }
}`,

  cpp: `// C++ simulation (runs in browser)
// Note: Actual compilation requires a C++ compiler
#include <iostream>
#include <vector>
using namespace std;

vector<int> fibonacci(int n) {
    vector<int> result;
    int a = 0, b = 1;
    for (int i = 0; i < n; i++) {
        result.push_back(a);
        int temp = a + b;
        a = b;
        b = temp;
    }
    return result;
}

int main() {
    auto nums = fibonacci(10);
    cout << "Fibonacci: ";
    for (int n : nums) cout << n << " ";
    cout << endl;
    return 0;
}`,
};

