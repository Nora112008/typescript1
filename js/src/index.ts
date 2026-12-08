/*
Datatypes 

* Primitive - Value Typed
number
string
boolean
undefined
null

* Non-Primitive - reference typed
object
function
array


TypeScript :
void
any
unKnown
Array<number>
tuple
union
alias
interface

*/

let x: number = 5;

let y: {name: string} = {name: "ali"};

let z: number[] = [20, 30]; // => z: Array<number> 

let h: () => number = function(){
    return 5;
} 

function myFun() : number{
    return 3;
}

let m: any = 5;
m = "ali";

let i: unknown = "ahmed";

i = 5.323;
if(typeof i == "number"){
    i.toFixed(2);
}

let j: [number, string] = [10, ""] // tuple

let v: string | number = 10; // union
v = "";

let g: "A" | "B" | "C" = "A"; // it equals just one of them

type User = {
    readonly id: number, // if you give it value you cannot change it
    firstName: string,
    lastName: string,
    age: number,
    userName? : string // it may come or may not come so it's ok 
};

let user1 : User = {
    id: 1,
    firstName: "mohamed",
    lastName: "ali",
    age: 26
}

type person = {
    name: string,
    age: number
}

type employee = {
    salary: number
}

type test = person & employee;

let user: test = {
    name: "ali",
    age: 22,
    salary: 200
}

interface IUser {
    name: string,
}
/*
class
object
constructor
Accessor Specifier or Accessor Modifier [public , private, protected]
Encapsulation


*/


class Student {
    // Properties
    private name: string = "";
    private age: number = 0;

    public constructor(name: string){
        this.name = name;
    }
    
    
    // Methods
    public printName(){
        return this.name
    }
    public getAge():number{
        return this.age
    }

    public setAge(age: number):void{
        if(age >= 18){
            this.age = age;
        }else{
            console.log("error");
        }
    }
}

let s1: Student = new Student("ali");
s1.setAge(20);

console.log(s1.getAge());
console.log(s1.printName());
/*
class Student {
    // Properties
    public name: string = "";
    public age: number = 0;
    public gender: string = "";


    //Methods
    public constructor(name: string, age: number, gender: string){
        this.name = name;
        this.age = age;
        this.gender= gender;
    }
    public study(): void{
        console.log("Studying");
    }
}

let s1: Student = new Student("ahmed", 30,"male");

let s2: Student = new Student("ali", 20,"male");
*/
