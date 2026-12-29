//const http = require('http');
const fs = require('fs'); //file write

const requestHandler = (req,res)=>{
    console.log(req.url,req.method);
    //req from url 
    if(req.url == '/'){
        res.setHeader('Content-type','text/html');
    res.write('<html>');
    res.write('<head><title>complete coding</title></head>');
    res.write('<body><h1>enter your details</h1>');
    //where data will go other then running url
    res.write('<form action="/submit-details:" method="POST">');
    res.write('<form>');
    res.write('<input type="text" name="username" placeholder="enter your name here"><br>');
    res.write('<input type="email" name="email" placeholder="enter your email here"><br>');
    res.write('<lable for="male">Male <label>');
    res.write('<input type="radio" name="gender" id="male" value="male" >');
     res.write('<lable for="female">Female <label>');
    res.write('<input type="radio" name="gender" id="female" value="female" ><br>');
    res.write('<input type="submit" value="Submit">');
    res.write('</form>');
    res.write('</body>');
    res.write('</html>');
    return res.end();//end the response
    }
    else if(req.url.toLowerCase() === "/submit-details" &&
        req.method == "POST"){ 
            const body = [];
            req.on('data',chunck=>{
                console.log(chunk);
                body.push(chunck);
            });

            req.on('end',()=>{
                const fullbody = Buffer.concat(body).toString();
                console.log(fullbody);

                const params = new URLSearchParams(fullbody);
                const bodyobject = Object.formEntries(params);
                 console.log(bodyobject);

                 //blockiing code
                 //fs.writeFileSync('user.txt',JSON.stringify(bodyobject));//may fetch details from form 

                 
                 ////un-blocking code -- async code
                 fs.writeFile('user.txt',JSON.stringify(bodyobject),(error)=>{
                    console.log("Data written successfully");
                    res.statusCode = 302;
                    //request redirect
                    res.setHeader('Location','/');
                    return res.end();
                });
                
            });
        }
        else{
            //res.statusCode = 404;
            res.setHeader('Content-type','text/html');
            res.write(`
                <html>
                    <head><title>Page not found</title></head>
                    <body>
                        <h1>404 page does not exist</h1>
                        <a href="/">Home</a>
                    </body>
                </html>
                `);
            res.end();
        }
};   

exports.requestHandler = requestHandler;