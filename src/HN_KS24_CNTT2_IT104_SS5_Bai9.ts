class Book {
  private id: number;
  private title: string;
  private author: string;
  private year: number;

  constructor(id: number, title: string, author: string, year: number) {
    this.id = id;
    this.title = title;
    this.author = author;
    this.year = year;
  }

  public getId(): number {
    return this.id;
  }

  public getInfo(): string {
    return `ID: ${this.id}, Title: "${this.title}", Author: ${this.author}, Year: ${this.year}`;
  }

  public updateInfo(newTitle: string, newAuthor: string, newYear: number): void {
    this.title = newTitle;
    this.author = newAuthor;
    this.year = newYear;
  }
}

class Library {
  private books: Book[] = [];

  public addBook(book: Book): void {
    this.books.push(book);
  }

  public viewBooks(): void {
    if (this.books.length === 0) {
      console.log(" Thư viện hiện chưa có sách.");
      return;
    }
    console.log(" Danh sách sách trong thư viện:");
    this.books.forEach((book, index) => {
      console.log(`${index + 1}. ${book.getInfo()}`);
    });
  }

  public deleteBookById(id: number): void {
    const index = this.books.findIndex(book => book.getId() === id);
    if (index !== -1) {
      this.books.splice(index, 1);
      console.log(` Đã xóa sách có ID ${id}`);
    } else {
      console.log(` Không tìm thấy sách có ID ${id} để xóa`);
    }
  }

  public updateBookById(id: number, newTitle: string, newAuthor: string, newYear: number): void {
    const book = this.books.find(book => book.getId() === id);
    if (book) {
      book.updateInfo(newTitle, newAuthor, newYear);
      console.log(`Đã cập nhật sách có ID ${id}`);
    } else {
      console.log(` Không tìm thấy sách có ID ${id} để cập nhật`);
    }
  }

  public searchBooksByTitle(keyword: string): void {
    const lower = keyword.toLowerCase();
    const found = this.books.filter(book => book.getInfo().toLowerCase().includes(lower));
    if (found.length > 0) {
      console.log(`Tìm thấy ${found.length} sách phù hợp với từ khóa "${keyword}":`);
      found.forEach((book, index) => {
        console.log(`${index + 1}. ${book.getInfo()}`);
      });
    } else {
      console.log(` Không tìm thấy sách nào với từ khóa "${keyword}".`);
    }
  }
}

const b1 = new Book(1, "Lập trình JavaScript", "Nguyễn Văn A", 2021);
const b2 = new Book(2, "Lập trình TypeScript", "Nguyễn Văn B", 2022);
const b3 = new Book(3, "Cấu trúc dữ liệu", "Trần Văn C", 2020);

const lib = new Library();
lib.addBook(b1);
lib.addBook(b2);
lib.addBook(b3);

console.log("Danh sách ban đầu:");
lib.viewBooks();

console.log("\n Cập nhật sách có ID 2:");
lib.updateBookById(2, "TypeScript nâng cao", "Nguyễn Văn B", 2024);
lib.viewBooks();

console.log("\n Xóa sách có ID 1:");
lib.deleteBookById(1);
lib.viewBooks();
