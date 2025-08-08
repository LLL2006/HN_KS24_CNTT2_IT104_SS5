"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Student {
    id;
    age;
    email;
    constructor(id, age, email) {
        this.id = id;
        this.age = age;
        this.email = email;
    }
    printInfo() {
        console.log(`ID: ${this.id}, Tuổi: ${this.age}, Email: ${this.email} `);
    }
}
const students = [];
students.push(new Student(1, 20, "A@gmail.com"));
students.push(new Student(2, 25, "B@gmail.com"));
students.push(new Student(3, 23, "C@gmail.com"));
for (const student of students) {
    student.printInfo();
}
//# sourceMappingURL=HN_KS24_CNTT2_IT104_SS5_Bai2.js.map