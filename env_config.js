const http = require("node:http");

const port = Number(process.env.PORT || 3000);

const server = http.createServer((req, res) => {
  const fullUrl = new URL(req.url, `http://localhost:${port}`);

  if (req.method === "GET" && fullUrl.pathname === "/") {
    res.statusCode = 200;
    res.end();
  } else {
    res.statusCode = 404;
    res.end("Not Found");
  }
});

server.listen(port);
