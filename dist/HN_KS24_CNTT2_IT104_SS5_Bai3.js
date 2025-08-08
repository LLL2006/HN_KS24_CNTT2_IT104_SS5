"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Employee {
    name;
    company;
    phone;
    constructor(name, company, phone) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
    printInfo() {
        console.log(`Tên: ${this.name}`);
        console.log(`Hãng: ${this.company} `);
        console.log(`SĐT: ${this.phone}`);
    }
}
const emp1 = new Employee("A", "RK", "1234567890");
emp1.printInfo();
//# sourceMappingURL=HN_KS24_CNTT2_IT104_SS5_Bai3.js.map