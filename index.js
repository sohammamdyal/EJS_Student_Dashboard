const express = require("express");
const app = express();
const url = require("url");

app.use(express.static("public"));
app.use(express.static("styles"));

const students = [
    { name: "Aarav Mehta", rollNo: "101", course: "ExpressJS", batch: "10-12 AM" },
    { name: "Riya Sharma", rollNo: "102", course: "MongoDB", batch: "12-3 PM" },
    { name: "Rohit Patil", rollNo: "103", course: "NodeJS", batch: "2:30-4:30 PM" },
    { name: "Neha Kulkarni", rollNo: "104", course: "EJS", batch: "5-6 PM" }
  ];

app.set("view engine", "ejs");
app.set("views", "./views");

app.get("/", (req, res) => {
    res.render("pages/home.ejs");
});

app.get("/students", (req, res) => {
    res.render("pages/students.ejs", { title: "Students", students });
});

app.get("/contact", (req, res) => {
   res.render("pages/contact.ejs"); 
});

const PORT = 7000;
const HOST = "127.0.0.1";

app.listen(PORT, HOST, () => {
    console.log(`Server is listening on http://${HOST}:${PORT}`);
});