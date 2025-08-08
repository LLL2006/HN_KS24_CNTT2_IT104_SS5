class Book {
  private id: number;
  private title: string;
  private author: string;

  constructor(id: number, title: string, author: string) {
    this.id = id;
    this.title = title;
    this.author = author;
  }

  public getId(): number {
    return this.id;
  }

  public updateInfo(title: string, author: string): void {
    this.title = title;
    this.author = author;
  }

  public getInfo(): string {
    return `ID: ${this.id}, Title: "${this.title}", Author: ${this.author}`;
  }
}

class Library {
  private books: Book[] = [];

  public addBook(book: Book): void {
    this.books.push(book);
  }

  public viewBooks(): void {
    if (this.books.length === 0) {
      console.log("Thư viện hiện chưa có sách.");
    } else {
      console.log("Danh sách sách trong thư viện:");
      this.books.forEach((book, index) => {
        console.log(`${index + 1}. ${book.getInfo()}`);
      });
    }
  }

  public updateBookById(id: number, newTitle: string, newAuthor: string): void {
    const book = this.books.find(b => b.getId() === id);
    if (book) {
      book.updateInfo(newTitle, newAuthor);
      console.log(`Đã cập nhật sách ID ${id}`);
    } else {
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
