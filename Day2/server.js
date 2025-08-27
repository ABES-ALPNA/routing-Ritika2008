const server=require("http")
server.createServer((req,res)=>{
    if(req.url==='/')
    {
        res.write("this is my first page")
        res.end()
    }
    else
        if(req.url==='/about'){
            res.write("this is about page")
            res.end()
        }
        else if(req.url==='/contact'){
            res.write("this is contact page")
            res.end()
        }
        else
           {
            res.write("404 page is not found")
            res.end()
           }
    // res.write("<h1>this is my first server</h1>")
    // res.end("")
}).listen(4000,()=>{
        console.log("server is running on port 4000")
    })

