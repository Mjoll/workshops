// ============================================
// TypeScript Basics — A Feature Tour
//
// Don't try to run this code directly with "node". It won't work since it
// contains enums that are supposed to be erased before execution
//
// ============================================

// --- 1. Basic Types ---
let age: number = 30;
let username: string = "Alice";
let isActive: boolean = true;
let nothing: null = null;
let notAssigned: undefined = undefined;

// --- 2. Arrays & Tuples ---
let scores: number[] = [90, 85, 77];
let names: Array<string> = ["Alice", "Bob", "Carol"];
let person: [string, number] = ["Alice", 30]; // tuple: fixed types & order

// --- 3. Array Expansion (Spread) & Destructuring ---
const firstThree = [1, 2, 3];
const combined = [...firstThree, 4, 5]; // spread: [1, 2, 3, 4, 5]

const [first, second, ...rest] = combined; // destructuring
console.log(first, second, rest); // 1 2 [3, 4, 5]

const settings = { theme: "dark", fontSize: 14, showSidebar: true };
const { theme, ...otherSettings } = settings; // object destructuring + spread

// --- 4. Template Literals ---
const greeting = `Hello, ${username}! You are ${age} years old.`;
console.log(greeting);

// --- 5. Union & Literal Types ---
type Status = "pending" | "active" | "completed";
let taskStatus: Status = "active";

let id: string | number = 42;
id = "abc123"; // also valid

// --- 6. Interfaces & Type Aliases ---
interface User {
  id: number;
  name: string;
  email?: string; // optional property
  readonly createdAt: Date; // cannot be reassigned after creation
}

type Point = {
  x: number;
  y: number;
};

const newUser: User = {
  id: 1,
  name: "Bob",
  createdAt: new Date(),
};

// --- 7. Functions with Typed Params & Return Types ---
function add(a: number, b: number): number {
  return a + b;
}

// Optional & default parameters
function multiply(a: number, b: number = 2, label?: string): number {
  const result = a * b;
  if (label) console.log(`${label}: ${result}`);
  return result;
}

// Arrow function with inferred return type
const square = (n: number) => n * n;

// --- 8. Enums ---
enum Direction {
  Up,
  Down,
  Left,
  Right,
}
const move: Direction = Direction.Up;

// --- 9. Classes ---
class Animal {
  protected name: string;
  private sound: string;

  constructor(name: string, sound: string) {
    this.name = name;
    this.sound = sound;
  }

  makeSound(): string {
    return `${this.name} says ${this.sound}`;
  }
}

class Dog extends Animal {
  constructor(name: string) {
    super(name, "Woof");
  }

  fetch(): string {
    return `${this.name} fetches the ball!`;
  }
}

// --- 10. Tagged unions ---
interface LiteralNumber {
  type: 'literal';
  value: number;
}
interface Fraction {
  type: 'fraction';
  num: number;
  den: number;
}
type MyNumber = LiteralNumber | Fraction;

function printValue(n: MyNumber) {
  const v = n.type === 'literal' ? n.value : (n.num / n.den);
  console.log(n);
}

// --- 11. Generic types ---

interface Ok<T> {
  type: 'ok';
  result: T;
}

interface Err {
  type: 'error';
  error: Error;
}

type Result<T> = Ok<T> | Err;

// --- 12. Type manipulations ---
interface A_B_MaybeC {
  a: number;
  b: string;
  c?: boolean;
}
type A_B_D = Pick<A_B_MaybeC, 'a' | 'b'> & { d: number };
type B_MaybeC = Omit<A_B_MaybeC, 'a'>;
type MaybeA_MaybeB_MaybeC = Partial<A_B_MaybeC>;
type ABC = Required<A_B_MaybeC>;
