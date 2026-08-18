import express from "express";

const app = express();

const users = [
  {
    id: 1,
    name: "Ali Ahmadi",
    age: 24,
    email: "ali.ahmadi@example.com",
    city: "Tehran",
  },
  {
    id: 2,
    name: "Sara Mohammadi",
    age: 21,
    email: "sara.mohammadi@example.com",
    city: "Shiraz",
  },
  {
    id: 3,
    name: "Reza Karimi",
    age: 28,
    email: "reza.karimi@example.com",
    city: "Isfahan",
  },
  {
    id: 4,
    name: "Nima Hosseini",
    age: 19,
    email: "nima.hosseini@example.com",
    city: "Tabriz",
  },
  {
    id: 5,
    name: "Maryam Rahimi",
    age: 26,
    email: "maryam.rahimi@example.com",
    city: "Mashhad",
  },
];

app.use(express.json());

app.get("/users", (req, res) => {
  res.json(users);
});

app.post("/users", (req, res) => {
  const data = req.body;
  users.push(data);
  res.json({
    message: "user addded",
    data: data,
  });
});

app.get("/users/:id", (req, res) => {
  const param = req.params.id;
  const exist = users.filter((user) => user.id == param);
  if (exist.length != 0) return res.json(exist);
  res.send("user not found");
});

app.listen(3000, () => console.log("app runing on port 3000"));
