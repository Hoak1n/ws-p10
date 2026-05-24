const http = require("http");

const port = Number(process.env.PORT || 3000);
function setHeader(res) {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "no-referrer");
  res.setHeader("Access-Control-Allow-Origin", "*");
}

const server = http.createServer((req, res) => {
  const fullUrl = new URL(req.url, `http://localhost:${port}`);

  if (req.method === "GET" && fullUrl.pathname === "/health") {
    res.statusCode = 200;
    setHeader(res);
    res.end(JSON.stringify({ ok: true }));
  } else if (req.method === "GET" && fullUrl.pathname === "/boom") {
    try {
      throw new Error("Boom!");
    } catch (err) {
      res.statusCode = 500;
      setHeader(res);
      res.end("Internal Server Error");
    }
  } else if (req.method === "OPTIONS" && fullUrl.pathname === "/health") {
    res.statusCode = 204;
    setHeader(res);
    res.end();
  } else {
    res.statusCode = 404;
    setHeader(res);
    res.end("Not Found");
  }
});

server.listen(port);
