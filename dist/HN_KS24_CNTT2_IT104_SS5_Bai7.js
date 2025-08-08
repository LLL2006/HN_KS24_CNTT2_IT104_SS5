"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Book {
    id;
    title;
    author;
    constructor(id, title, author) {
        this.id = id;
        this.title = title;
        this.author = author;
    }
    getId() {
        return this.id;
    }
    updateInfo(title, author) {
        this.title = title;
        this.author = author;
    }
    getInfo() {
        return `ID: ${this.id}, Title: "${this.title}", Author: ${this.author}`;
    }
}
class Library {
    books = [];
    addBook(book) {
        this.books.push(book);
    }
    viewBooks() {
        if (this.books.length === 0) {
            console.log("Thư viện hiện chưa có sách.");
        }
        else {
            console.log("Danh sách sách trong thư viện:");
            this.books.forEach((book, index) => {
                console.log(`${index + 1}. ${book.getInfo()}`);
            });
        }
    }
    updateBookById(id, newTitle, newAuthor) {
        const book = this.books.find(b => b.getId() === id);
        if (book) {
            book.updateInfo(newTitle, newAuthor);
            console.log(`Đã cập nhật sách ID ${id}`);
        }
        else {
            console.log(`Không tìm thấy sách có ID ${id}`);
        }
    }
}
const book1 = new Book(1, "Lập trình TypeScript", "Nguyễn Văn A");
const book2 = new Book(2, "Học JavaScript", "Trần Thị B");
const book3 = new Book(3, "Cơ sở dữ liệu", "Lê Văn C");
const book4 = new Book(4, "Thuật toán nâng cao", "Phạm Thị D");
const book5 = new Book(5, "Cấu trúc dữ liệu", "Đỗ Văn E");
const myLibrary = new Library();
myLibrary.addBook(book1);
myLibrary.addBook(book2);
myLibrary.addBook(book3);
myLibrary.addBook(book4);
myLibrary.addBook(book5);
console.log("Trước khi cập nhật:");
myLibrary.viewBooks();
myLibrary.updateBookById(3, "Cơ sở dữ liệu nâng cao", "Lê Văn Cập Nhật");
console.log("\nSau khi cập nhật:");
myLibrary.viewBooks();
//# sourceMappingURL=HN_KS24_CNTT2_IT104_SS5_Bai7.js.map