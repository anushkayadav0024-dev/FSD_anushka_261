//External module
const express = require('express');

const app = express();

app.use((req,res,next)=>{
    console.log("first dummy middleware",req.url,req.method);
    next();
});

app.use((req,res,next)=>{
    console.log("second dummy middleware",req.url,req.method);
    next();
});

app.get("/",(req,res,next)=>{
    console.log("handling / for get",req.url,req.method);
    res.send('<h1>welcome to complete coding<h1>');
});
app.get("/contact-us",(req,res,next)=>{
    console.log("handle /contact-us for get",req.url,req.method);
    res.send(`
        <h1>please enter details<h1>
        <form action="/contact-us" method="POST">
            <input type="text" name="name" placeholder="enter your name here"/>
            <input type="email" name="email" placeholder="enter your email here"/>
            <input type="submit"/> 
        </form>
    `)
});

app.post("/contact-us",(req,res,next)=>{
    console.log("handling request for POST",req.url,req.method);
    res.send('<h1>We will contact you shortly</h1>');
});

const PORT = 3000;
app.listen(PORT, ()=>{
    console.log(`server is running on address http://localhost:${PORT}`);
})