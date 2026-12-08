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
//# sourceMappingURL=index.js.map