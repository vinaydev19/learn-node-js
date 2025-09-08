import http from "http"

const server = http.createServer(function (req, res) {
    console.log(`i got incoming request`);

    res.writeHead(200);
    res.end('thank you :)')
})

server.listen(8000, function () {
    console.log(`http server listen port no 8000`);

})