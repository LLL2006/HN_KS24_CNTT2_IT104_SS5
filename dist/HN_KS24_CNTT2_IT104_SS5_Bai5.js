"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Rectangle {
    width;
    height;
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }
    getWidth() {
        return this.width;
    }
    setWidth(width) {
        this.width = width;
    }
    getHeight() {
        return this.height;
    }
    setHeight(height) {
        this.height = height;
    }
    getArea() {
        return this.width * this.height;
    }
    getPerimeter() {
        return 2 * (this.width + this.height);
    }
}
const myRectangle = new Rectangle(5, 10);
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
//# sourceMappingURL=HN_KS24_CNTT2_IT104_SS5_Bai5.js.map