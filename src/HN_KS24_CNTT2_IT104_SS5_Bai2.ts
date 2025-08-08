class Student {
    id: number;
    age: number;
    email: string;

    constructor(id: number, age: number, email: string) {
        this.id = id;
        this.age = age;
        this.email = email;
    }

    printInfo(): void {
        console.log(`ID: ${this.id}, Tuổi: ${this.age}, Email: ${this.email} `);
    }
}

const students: Student[] = [];

students.push(new Student(1, 20, "A@gmail.com"));
students.push(new Student(2, 25, "B@gmail.com"));
students.push(new Student(3, 23, "C@gmail.com"));

for(const student of students) {
    student.printInfo();
}