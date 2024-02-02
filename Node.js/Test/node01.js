const http = require('http')
const fs = require("fs")
const _ = require('lodash')
const server = http.createServer((req, res)=>{ // req = request , res = response 
    //console.log(req.url, req.method)
    // lodash -- check documentation for more functions
    // if dependicies file/ node_modules file doesn't exist can use the command npm install all dependies that are listed within the package.json file
    const num = _.random(0, 20)
    console.log(num)

    const greet = _.once(()=>{
        console.log('Hello')
    })

    greet()
    greet()
    // set header content type
    res.setHeader('Content-Type', 'text/html')

    path = './LearnNode'
    switch(req.url){
        case '/':
            path += '/index.html'
            res.statusCode = 200
            break
        case '/about':
            path += '/about.html'
            res.statusCode = 200
            break
        case '/about-us':
            res.statusCode = 301
            res.setHeader('Location', '/about')
            res.end()
            break
        default:
            path += '/404.html'
            res.statusCode = 404
            break
    }
    // send an html file
    fs.readFile(path, (err, data)=>{
        if(err){
            console.log(err)
            res.end()
        }
        else{
            //res.write(data)
            
            res.end(data)
        }
    })
})
server.listen(3000, 'localhost', ()=>{
    console.log("listening for requests on port 3000")
})