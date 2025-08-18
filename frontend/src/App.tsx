import { use } from "react";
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
  return (
    <>
      <div className="text-black">
        <ul>
          {initialBooks.map((book) => {
            return <li key={book.id}>{book.name}</li>;
          })}
        </ul>
      </div>
    </>
  );
}

export default App;
