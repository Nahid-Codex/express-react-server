const express = require("express");
const cors = require('cors')
const app = express();
const port = 4000;
app.use(cors())
app.use(express.json())

app.get("/", (req, res) => {
  res.send("this is server to attach react project");
});
const user = [
  {
    id: 1,
    name: "Amina Rahman",
    email: "amina.rahman@example.com",
    age: 24,
    country: "Bangladesh",
  },
  {
    id: 2,
    name: "Michael Smith",
    email: "michael.smith@example.com",
    age: 31,
    country: "United States",
  },
  {
    id: 3,
    name: "Sofia García",
    email: "sofia.garcia@example.com",
    age: 27,
    country: "Spain",
  },
  {
    id: 4,
    name: "Arjun Patel",
    email: "arjun.patel@example.com",
    age: 29,
    country: "India",
  },
  // {
  //   id: 5,
  //   name: "Liam Brown",
  //   email: "liam.brown@example.com",
  //   age: 22,
  //   country: "Canada",
  // },
  // {
  //   id: 6,
  //   name: "Meera Khan",
  //   email: "meera.khan@example.com",
  //   age: 26,
  //   country: "Pakistan",
  // },
  // {
  //   id: 7,
  //   name: "Yuki Tanaka",
  //   email: "yuki.tanaka@example.com",
  //   age: 30,
  //   country: "Japan",
  // },
  // {
  //   id: 8,
  //   name: "Oliver Wilson",
  //   email: "oliver.wilson@example.com",
  //   age: 33,
  //   country: "United Kingdom",
  // },
  // {
  //   id: 9,
  //   name: "Mariam Al-Hassan",
  //   email: "mariam.alhassan@example.com",
  //   age: 28,
  //   country: "Saudi Arabia",
  // },
  // {
  //   id: 10,
  //   name: "Carlos Silva",
  //   email: "carlos.silva@example.com",
  //   age: 35,
  //   country: "Brazil",
  // },
];

app.get("/user", (req, res) => {
  res.send(user);
});
 
app.post('/user', (req, res) =>{
  console.log('user post method')
 console.log(req.body)
 const newUser = req.body
 newUser.id = user.length + 1
 console.log(newUser)
//  add to the database
 user.push(newUser)

 res.send(newUser)
})

app.listen(port, () => {
  console.log(`this is the port ${port}`);
});
