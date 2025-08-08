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

  public searchBooksByTitle(title: string): void {
    const keyword = title.toLowerCase();
    const foundBooks = this.books.filter(book =>
      book.getInfo().toLowerCase().includes(keyword)
    );

    if (foundBooks.length > 0) {
      console.log(`🔍 Tìm thấy ${foundBooks.length} sách phù hợp với từ khóa "${title}":`);
      foundBooks.forEach((book, index) => {
        console.log(`${index + 1}. ${book.getInfo()}`);
      });
    } else {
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
