import express, { Request, Response } from "express";
import { request } from "node:http";

const app = express();
app.use(express.json());
app.use((req: Request, res: Response, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

interface User {
  id: number;
  name: string;
  email: string;
}

const users: User[] = [
  { id: 1, name: "Yogesh", email: "yogesh@example.com" },
  { id: 2, name: "Aman", email: "aman@example.com" },
];

app.get("/health", (req: Request, res: Response) => {
  res.json({ status: "ok" });
});

app.get("/users", (req: Request, res: Response) => {
  res.json(users);
});

app.get("/users/:id",(req: Request, res: Response) => {
    const id = Number(req.params.id);
    const user = users.find((u) => u.id === id);
    if (!user) {
      res.status(404).json({ error: "User not found" });
      return;
    }
    res.json(user);
}
);


app.post("/users", (req: Request, res: Response) => {
  const { name, email } = req.body;
  if (!name || !email) {
    res.status(400).json({ error: "Name and email are required" });
    return;
  }
  const newUser: User = {
    id: users.length + 1,
    name,
    email,
  };
  users.push(newUser);
  res.status(201).json(newUser);
});

app.delete("/users/:id", (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const index = users.findIndex((u) => u.id === id);
  if (index === -1) {
    res.status(404).json({ error: "User not found" });
    return;
  }
  users.splice(index, 1);
  res.status(200).json({ message: "User deleted successfully" });
}); 
app.put("/users/:id",(req: Request,res: Response)=>{
  const id = Number(req.params.id);
  const user = users.find((u) => u.id === id);

  if (!user) {
    res.status(404).json({ error: "User not found" });
    return;
  }
  const { name, email } = req.body;
  if (!name || !email) {
    res.status(400).json({ error: "Name and email are required" });
    return;
  }
  user.name = name; 
  user.email = email;
  res.json(user);
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});