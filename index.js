
const express = require("express");
const app = express();

app.use(express.json());

let posts = [];
let nextId = 1;

// POST /posts
app.post("/posts", (req, res) => {
  const post = {
    id: nextId++,
    title: req.body.title,
    content: req.body.content
  };

  posts.push(post);
  res.status(201).json(post);
});

app.get("/posts/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const post = posts.find(p => p.id === id);
  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }
  res.json(post);
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
