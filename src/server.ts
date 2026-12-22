import express, { Request, Response } from "express";
import { request } from "node:http";
import { z } from "zod";
import "dotenv/config";


const app = express();
app.use(express.json());

app.use((req: Request, res: Response, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});


const userSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email"),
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
  const result = userSchema.safeParse(req.body);
  if (!result.success) {
    res.status(400).json({ error: result.error.issues[0].message });
    return;
  }
  const { name, email } = result.data;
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
  const result = userSchema.safeParse(req.body);
  if (!result.success) {
    res.status(400).json({ error: result.error.issues[0].message });
    return;
  }
  const { name, email } = result.data;
  user.name = name; 
  user.email = email;
  res.json(user);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});