const http = require('http')
function requestListener(request,response){
    console.log(request);
}
const server = http.createServer(requestListener); //create server pass the reference of server
//server.listen(3000);//server listen/take the request. ex- 3000 is a local port number
const port = 3000;//not to change the port number
server.listen(port,()=>{//anonymous function
    console.log(`server running on address http://localhost:${PORT} `);//if start new then first kill the server then restart
});