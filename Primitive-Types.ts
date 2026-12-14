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
  name: string;
  salary: number;
}

let user: User = {
  name: "Girish",
  salary: 6000
}









