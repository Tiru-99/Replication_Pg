import express from 'express';
import type { Request, Response } from 'express';
import { writeDb, readReplicaDb } from './db';

const app = express();


app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.get("/", async (req: Request, res: Response) => {
  try {
    console.log("reaching the get route");

    const result = await readReplicaDb.query(
      "SELECT * FROM users ;"
    );

    res.json({
      message: "Replica db request successful",
      users: result.rows
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      error: "Failed to fetch users"
    });
  }
});


app.post("/user", async (req: Request, res: Response) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({
        error: "name is required"
      });
    }

    const result = await writeDb.query(
      "INSERT INTO users (name) VALUES ($1) RETURNING *;",
      [name]
    );

    res.status(201).json({
      message: "User created successfully",
      user: result.rows[0]
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      error: "Failed to create user"
    });
  }
});

app.listen(8080, () => {
  console.log("The server is running on port 8080");
});
