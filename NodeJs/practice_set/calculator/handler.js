const {sumRequestHandler} = require('./sum');
const requestHandler = (req,res)=>{
    console.log(req.url, req.method);

    if(req.url === '/'){
        res.setHeader('Content-type','text/html');
        res.write(`
            <html>
                <head><title>Practice set</title></head>
                <body>
                    <h1>calculator</h1>
                    <a href="/calculator">Go to calculator</a>
                </body>
            </html>
            `);
            res.end();
            return;
        }

    if(req.url.toLowerCase() === '/calculator'){
        res.setHeader('Content-type','text/html');
        res.write(`
            <html>
                <head><title>Practice set</title></head>
                <body>
                    <h1>Here is Calculator</h1>
                    <form action="/calculator-result" method="POST">
                    <input type="text" placeholder="first num" name="first"/>
                    <input type="text" placeholder="second num" name="second"/>
                    <input type="submit" value="sum">
                    </form>
                </body>
            </html>
            `);
            return res.end();   
    }
    else if(req.url.toLowerCase() === "/calculator-result" && req.method === 'POST'){
        return sumRequestHandler(req,res);
        
    }

    res.statusCode = 404;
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

exports.requestHandler = requestHandler;