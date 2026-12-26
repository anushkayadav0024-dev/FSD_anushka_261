const http = require('http');

const server = http.createServer((req,res)=>{
    console.log(req.url,req.method,req.headers);
    process.exit(); // used to stop event 
})

const PORT = 3000;

server.listen(PORT,()=>{
    console.log(`server running on address http://localhost:${PORT}`);
})