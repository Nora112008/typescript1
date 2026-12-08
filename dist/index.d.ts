declare let x: number;
declare let y: {
    name: string;
};
declare let z: number[];
declare let h: () => number;
declare function myFun(): number;
declare let m: any;
declare let i: unknown;
declare let j: [number, string];
declare let v: string | number;
declare let g: "A" | "B" | "C";
type User = {
    readonly id: number;
    firstName: string;
    lastName: string;
    age: number;
    userName?: string;
};
declare let user1: User;
type person = {
    name: string;
    age: number;
};
type employee = {
    salary: number;
};
type test = person & employee;
declare let user: test;
interface IUser {
    name: string;
}
declare class Student {
    private name;
    private age;
    constructor(name: string);
    printName(): string;
    getAge(): number;
    setAge(age: number): void;
}
declare let s1: Student;
//# sourceMappingURL=index.d.ts.map