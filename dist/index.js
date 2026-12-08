"use strict";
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
let x = 5;
let y = { name: "ali" };
let z = [20, 30]; // => z: Array<number> 
let h = function () {
    return 5;
};
function myFun() {
    return 3;
}
let m = 5;
m = "ali";
let i = "ahmed";
i = 5.323;
if (typeof i == "number") {
    i.toFixed(2);
}
let j = [10, ""]; // tuple
let v = 10; // union
v = "";
let g = "A"; // it equals just one of them
let user1 = {
    id: 1,
    firstName: "mohamed",
    lastName: "ali",
    age: 26
};
let user = {
    name: "ali",
    age: 22,
    salary: 200
};
/*
class
object
constructor
Accessor Specifier or Accessor Modifier [public , private, protected]
Encapsulation


*/
class Student {
    // Properties
    name = "";
    age = 0;
    constructor(name) {
        this.name = name;
    }
    // Methods
    printName() {
        return this.name;
    }
    getAge() {
        return this.age;
    }
    setAge(age) {
        if (age >= 18) {
            this.age = age;
        }
        else {
            console.log("error");
        }
    }
}
let s1 = new Student("ali");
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
//# sourceMappingURL=index.js.map