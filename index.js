import express from "express";
import sql from "./db.js";

const app = express();
const port = 3000;

app.use(express.json());
app.post("/items", async (req, res) => {
  const { name, status } = req.body;

  if (!name || !status) {
    return res.status(400).json({ error: "Name and status are required" });
  }

  const result = await sql`
    INSERT INTO items (name, status) 
    VALUES (${name}, ${status}) 
    RETURNING *;
  `;
  res.status(201).json(result[0]);
});

app.get("/items", async (req, res) => {
  const { status } = req.query;

  const result = status
    ? await sql`SELECT * FROM items WHERE status = ${status}`
    : await sql`SELECT * FROM items`;

  res.status(200).json(result);
});

app.put("/items/:id", async (req, res) => {
  const { id } = req.params;
  const { name, status } = req.body;

  if (!name || !status) {
    return res.status(400).json({ error: "Name and status are required" });
  }

  const result = await sql`
    UPDATE items
    SET name = ${name}, status = ${status}, updated_at = NOW()
    WHERE id = ${id}
    RETURNING *;
  `;

  res.status(200).json(result[0]);
});

app.delete("/items/:id", async (req, res) => {
  const { id } = req.params;

  await sql`
    DELETE FROM items WHERE id = ${id};
  `;
  res.status(204).send();
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
