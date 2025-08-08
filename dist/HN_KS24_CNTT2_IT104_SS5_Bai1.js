"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Vehicle {
    name;
    year;
    company;
    constructor(name, year, company) {
        this.name = name;
        this.year = year;
        this.company = company;
    }
    printInfo() {
        console.log(`Tên xe: ${this.name}, Năm sản xuất: ${this.year}, Hãng: ${this.company} `);
    }
}
const vehicle1 = new Vehicle("Civic", 2020, "Honda");
const vehicle2 = new Vehicle("Camry", 2021, "Toyota");
vehicle1.printInfo();
vehicle2.printInfo();
//# sourceMappingURL=HN_KS24_CNTT2_IT104_SS5_Bai1.js.map