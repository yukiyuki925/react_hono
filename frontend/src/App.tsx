import { use, useState, useTransition } from "react";
import { BookManager } from "./domain/book";
import type { BookManagerJson } from "./domain/book";

async function fetchBookManage() {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  const response = await fetch("http://localhost:8080/books");
  const data = (await response.json()) as BookManagerJson[];
  return data.map((book) => new BookManager(book.id, book.name, book.status));
}

const fetchManageBookPromise = fetchBookManage();

function App() {
  const initialBooks = use(fetchManageBookPromise);
  const [books, setBooks] = useState<BookManager[]>(initialBooks);
  const [bookName, setBookName] = useState("");
  const [isPending, startTransition] = useTransition();

  const handleAddBook = () => {
    startTransition(async () => {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      const response = await fetch("http://localhost:8080/books", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: bookName }),
      });
      const data = (await response.json()) as BookManagerJson;
      setBooks((prev) => [
        ...prev,
        new BookManager(data.id, data.name, data.status),
      ]);
      setBookName("");
    });
  };

  return (
    <>
      <div className="text-black">
        <form>
          <input
            type="text"
            name="bookName"
            placeholder="書籍名"
            value={bookName}
            onChange={(e) => setBookName(e.target.value)}
          />
          <button type="submit" onClick={handleAddBook} disabled={isPending}>
            追加
          </button>
        </form>
        <ul>
          {books.map((book) => {
            return <li key={book.id}>{book.name}</li>;
          })}
        </ul>
      </div>
    </>
  );
}

export default App;
