class Employee {
    public name: string;
    protected company: string;
    private phone: string;

    constructor(name: string, company: string, phone: string) {
        this.name = name;
        this.company = company;
        this.phone = phone;   
    }

    public printInfo(): void {
        console.log(`Tên: ${this.name}`);
        console.log(`Hãng: ${this.company} `);
        console.log(`SĐT: ${this.phone}`);
    }
}

const emp1 = new Employee("A" , "RK", "1234567890");
emp1.printInfo();