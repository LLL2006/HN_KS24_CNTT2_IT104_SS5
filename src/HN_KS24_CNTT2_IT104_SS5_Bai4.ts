class Vehicle {
    public name: string;
    protected year: number;
    private company: string;
    readonly id: string;

    constructor(id: string, name: string, year: number, company: string) {
        this.id = id;
        this.name = name;
        this.year = year;
        this.company = company;
    }

    printInfo(): void {
        console.log(`Id: ${this.id}, Tên xe: ${this.name}, Năm sản xuất: ${this.year}, Hãng: ${this.company} `);
    }
}

const vehicle1 = new Vehicle("VC01", "Civic", 2020, "Honda");

vehicle1.printInfo();