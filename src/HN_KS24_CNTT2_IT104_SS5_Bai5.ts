class Rectangle {
    private width: number;
    private height: number;

    constructor(width: number, height: number) {
        this.width = width;
        this.height = height;
    }

    public getWidth(): number {
        return this.width;
    }

    public setWidth(width: number): void {
        this.width = width;
    }

    public getHeight(): number {
        return this.height;
    }

    public setHeight(height: number): void {
        this.height = height;
    }

    public getArea(): number {
        return this.width * this.height;
    }

    public getPerimeter(): number {
        return 2 * (this.width + this.height);
    }
}

const myRectangle = new Rectangle(5,10);

console.log("Chiều rộng:", myRectangle.getWidth());
console.log("Chiều dài:", myRectangle.getHeight());
console.log("Chu vi:", myRectangle.getPerimeter());
console.log("Diện tích:", myRectangle.getArea());

myRectangle.setWidth(7);
myRectangle.setHeight(12);

console.log("\n--- Sau khi cập nhật ---");
console.log("Chiều rộng:", myRectangle.getWidth());
console.log("Chiều dài:", myRectangle.getHeight());
console.log("Chu vi:", myRectangle.getPerimeter());
console.log("Diện tích:", myRectangle.getArea());