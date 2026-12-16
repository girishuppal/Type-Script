let name: string = "Girish";
let age: number = 33;
let isMVP: boolean = true;

// Array
let numbers: number[] = [1,4,6];
let surnames: string[] = ["Uppal", "Smith"];

let employee:[string,number] = ["Girish", 36];

enum Roles {
  Admin,
  Member,
  Contributor
}

let secRole: Roles = Roles.Admin;


let x: any = 10;
x = true;
x = "Girish";

let y: unknown;
y = false
y = 12;



let nullType: null = null;
let undefinedType: undefined = undefined;

// Rest parameters
function add(...numbers: number[]): number{
  return numbers.reduce((total,n) => total+n, 0);
}

// Arrow Functions
const add = (a:number , b:number): number => a+b;

// Option 1
let user: { name: string, salary: number } = {
  name: "Girish",
  salary: 5000
};

// or Use Interface

interface User{
  readonly id: number
  name: string;
  salary: number;
  email?: string

  checkMVP(url: string): string
}

let user: User = {
  id: 5,
  name: "Girish",
  salary: 6000
}


// Interfaces can be extended by types cannot

interface Animal{
  name: string;
}

interface Dog extends Animal{
  breed: string
}

// Union Types (OR)
type status = "New" | "Opened" | "Assigned" | 0 | 1 |5

// Intersection Types (AND)
interface Colorful{
  color: string
}

interface Circle{
radius: number;
}

type ColorfulCircle = Colorful & Circle

// String literal types
let direction: "east" | "west" | "north" | "south"
direction = "west";

// Numeric literal types
let ranking: 1 | 2 | 3

// Type assertions

let x: unknown = "Hello World";
let xLength: number = (x as string).length 
// or
let xLength: number = (<string> x).length 


// Type guards

// Class

class Emp{
  private name: string;
  protected age: number;
  public email: string;
}

class Manager extends Emp{

}


// Generics

function identity<MyType>(arg: MyType): MyType {
  return arg;
}

let output1 = identity<string>("Hello");
let output2 = identity<number>(200);

interface ToDo{
  title: string;
  description: string;
  completed: Boolean;
  createdAt: Date;
  assignedTo: string;
}


type PartialToDo = Partial<ToDo>;
type RequiredToDo = Required<ToDo>;
type ReadonlyToDo = Readonly<ToDo>;
type ToDoPreview = Pick<ToDo, "title" | "completed">;
type ToDoWithoutDate = Omit<ToDo, "createdAt">;


// record

type PageInfo = {
  title: string;
  url: string
}

type Pages = "home" | "about" | "contact";

type Merged = Record<Pages, PageInfo>;


// ReturnType

function createUser(){
  return {
    id: 1,
    name: "Girish",
    email: "girish@girish.com"
  };
}

type UserType = ReturnType<typeof createUser>;

enum Direction{
  Up = 1;
  Down,
  Left,
  Right
}

let dir: Direction = Direction.Right;






















