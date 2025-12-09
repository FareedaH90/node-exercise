// create a web server to listen to incoming requests
//use express.js to enable it

//using  "type " :commonjs
// const express = require ("express");

//using "type":module
import express from "express";
import os from "os";
import cors from "cors";  //cors - to prevent cross-origin resource forgery

const PORT = 8888;         //create a custom port for our app to listen to
const HOST = "127.0.0.1";  //domain IP address
const OS = os;  // logging the platform running this server
const ENV = "DEV";          // set the mode of development of this project

const app = express();      //invoke the express library to be consumed to run web server
app.use(cors());              //allow our app to use cors library
app.use(express.json());       // middleware to handle JSON data                 


// Create endpoints that this application listens to
// GET
//Listen to GET request (root directory of the application /)
app.get("/", (req, res) => {
    res.statusCode = 200;
    const msg = "Hello FSD Learner. I am running Node.js application.";
    res.send(msg);

});

app.get("/about", (req, res) => {
    res.statusCode = 200;
    const msg = "About this web site.";
    res.send(msg);
});

// creating a new endpoint for login
app.post("/login", (req, res) => {

    const pseudoUsername = "user1";             // pseudo username
    const pseudoPassword = "pwd";               // pseudo password

    const { username, password } = req.body;    // obtain the username and password as an object

    if (username === pseudoUsername && password === pseudoPassword)
        return res.status(200).send({ msg: "You have logged in successfully" });

    return res.status(403).send({ msg: "Permission denied. Please try again." });
})


//Setup the app to listen via PORT and HOST (https://127.0.0.1:8888)
app.listen(PORT, HOST);
console.log(`Running service on : ${HOST}: ${PORT} on os ${OS.platform()}.`)