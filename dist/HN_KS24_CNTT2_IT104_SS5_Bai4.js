"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Vehicle {
    name;
    year;
    company;
    id;
    constructor(id, name, year, company) {
        this.id = id;
        this.name = name;
        this.year = year;
        this.company = company;
    }
    printInfo() {
        console.log(`Id: ${this.id}, Tên xe: ${this.name}, Năm sản xuất: ${this.year}, Hãng: ${this.company} `);
    }
}
const vehicle1 = new Vehicle("VC01", "Civic", 2020, "Honda");
vehicle1.printInfo();
//# sourceMappingURL=HN_KS24_CNTT2_IT104_SS5_Bai4.js.map