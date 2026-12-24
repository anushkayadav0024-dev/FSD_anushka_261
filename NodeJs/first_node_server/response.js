const http = require('http');

const server = http.createServer((req,res)=>{
    console.log(req.url,req.method,req.headers);
    //req from url 
    if(req.url == '/'){
        res.setHeader('Content-type','text/html');
    res.write('<html>');
    res.write('<head><title>complete coding</title></head>');
    res.write('<body><h1>welcome to home page</h1></body>');
    res.write('</html>');
    return res.end();//end the response
    }
    else if(req.url === '/products'){
        res.setHeader('Content-type','text/html');
        res.write('<html>');
        res.write('<head><title>complete coding</title></head>');
        res.write('<body><h1>courses available</h1></body>');
        res.write('</html>');
        return res.end();//end the response and return used to move outside the code not to rerun
    }
    res.setHeader('Content-type','text/html');
    res.write('<html>');
    res.write('<head><title>complete coding</title></head>');
    res.write('<body><h1>learning node.js</h1></body>');
    res.write('</html>');
    res.end();//end the response
});

const PORT = 3000;
server.listen(PORT,()=>{
    console.log(`server is running at http://localhost${PORT}`);
})