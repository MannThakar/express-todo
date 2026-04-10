const express = require("express");
const path = require("path");
const app = express();

app.use(express.json());

const todo = [];

app.get("/signin", (req, res) => {
  res.sendFile(path.join(__dirname, "../Frontend/signin.html"));
});

app.get("/signup", (req, res) => {
  res.status(200).sendFile(path.join(__dirname, "../Frontend/signup.html"));
});

app.get("/todo", (req, res) => {
  res.status(200).send({
    status: 200,
    data: todo,
  });
});

app.post("/todo", (req, res) => {
  const { title, description, user } = req.body;

  if (!title || !description || !user) {
    return res.status(400).send({
      status: 400,
      data: "All fields are requireds",
    });
  }
  const todoPayload = {
    title,
    description,
    user,
  };
  todo.push(todoPayload);

  return res.status(200).send({
    status: 200,
    data: "Todo has been successfully created",
  });
});
[];
module.exports = { app };
