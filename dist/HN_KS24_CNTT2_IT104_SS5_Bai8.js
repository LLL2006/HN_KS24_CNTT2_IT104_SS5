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
    searchBooksByTitle(title) {
        const keyword = title.toLowerCase();
        const foundBooks = this.books.filter(book => book.getInfo().toLowerCase().includes(keyword));
        if (foundBooks.length > 0) {
            console.log(`🔍 Tìm thấy ${foundBooks.length} sách phù hợp với từ khóa "${title}":`);
            foundBooks.forEach((book, index) => {
                console.log(`${index + 1}. ${book.getInfo()}`);
            });
        }
        else {
            console.log(`Không tìm thấy sách nào với từ khóa "${title}".`);
        }
    }
}
const b1 = new Book(1, "Lập trình TypeScript", "Nguyễn Văn A");
const b2 = new Book(2, "Lập trình Java", "Nguyễn Văn B");
const b3 = new Book(3, "Cấu trúc dữ liệu", "Trần Văn C");
const b4 = new Book(4, "JavaScript cơ bản", "Phạm Thị D");
const b5 = new Book(5, "Thuật toán", "Lê Văn E");
const lib = new Library();
lib.addBook(b1);
lib.addBook(b2);
lib.addBook(b3);
lib.addBook(b4);
lib.addBook(b5);
console.log("\nTìm kiếm từ khóa 'lập trình':");
lib.searchBooksByTitle("lập trình");
console.log("\nTìm kiếm từ khóa 'python':");
lib.searchBooksByTitle("python");
//# sourceMappingURL=HN_KS24_CNTT2_IT104_SS5_Bai8.js.map