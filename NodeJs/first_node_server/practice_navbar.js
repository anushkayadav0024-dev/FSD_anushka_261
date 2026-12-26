const http = require('http');
const fs = require('fs');

const server = http.createServer((req,res)=>{
    console.log(req.url,req.method);

    if(req.url === '/home'){
        res.write('<h1>welcome to home page</h1>');
        return res.end();
    }
    else if(req.url === '/course'){
        res.write('<h1>Available courses</h1>');
        return res.end();
    }
    else if(req.url === '/details'){
        res.write('<h1>learing node.js</h1>');
        return res.end();
    }
    else if(req.url === '/signin'){
        res.write('<h1>sign in with your mail and password</h1>');
        return res.end();
    }
    res.write(`
            <html lang="en">
            <head>
                <title>navbar</title>
                </head>
                <body>
                    <head>
                        <nav>
                            <ul>
                                <li><a href="/home">Home</a></li>
                                <li><a href="/product">Products</a></li>
                                <li><a href="/details">Details</a></li>
                                <li><a href="/signin">Sign in</a></li>
                                <li><a href="/logout">log out</a></li>
                            </ul>
                        </nav>
                    </head>
                </body>
            </html>
        `);
        res.end();
})

server.listen(3000,()=>console.log(`server running`));