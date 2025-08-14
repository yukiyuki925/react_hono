import { serve } from "@hono/node-server";
import { Hono } from "hono";

type BookManager = {
  id: number;
  name: string;
  status: string;
};

const books: BookManager[] = [
  { id: 1, name: "React入門", status: "在庫あり" },
  { id: 2, name: "java入門", status: "在庫あり" },
];

const app = new Hono();

app.get("/", (c) => {
  return c.text("Hello Hono!");
});

// book get
app.get("/books", (c) => {
  const query = c.req.query();
  const keyword = query.keyword;

  if (keyword) {
    return c.json(books.filter((book) => book.name.includes(keyword)));
  }
  return c.json(books);
});

// book post
app.post("/books", async (c) => {
  const body = await c.req.json();
  const name = body.name;

  const newBook = {
    id: books.length + 1,
    name: name,
    status: "在庫あり",
  };

  books.push(newBook);
  return c.json(newBook);
});

// book edit

serve(
  {
    fetch: app.fetch,
    port: 8080,
  },
  (info) => {
    console.log(`Server is running on http://localhost:${info.port}`);
  }
);
