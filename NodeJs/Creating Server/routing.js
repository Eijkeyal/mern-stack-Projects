const http = require("http");
const server = http.createServer((req, res) => {
  console.log(req.url, req.method);

  if (req.url === "/home") {
    res.write("<h1>Welcome to Home</h1>");
    return res.end();
  } else if (req.url === "/men") {
    res.write("<h1>Welcome to Men</h1>");
    return res.end();
  } else if (req.url === "/women") {
    res.write("<h1>Welcome to Women</h1>");
    return res.end();
  } else if (req.url === "/kids") {
    res.write("<h1>Welcome to kids</h1>");
    return res.end();
  } else if (req.url === "/cart") {
    // Changed from "carts" to "cart"
    res.write("<h1>Welcome to cart</h1>");
    return res.end();
  }

  res.write(
    `<!DOCTYPE html>
<html>
  <head>
    <title>Jersey Pasal</title>
  </head>
  <body>
    <header>
      <nav>
        <ul>
          <li><a href="/home">Home</a></li> 
          <li><a href="/men">Men</a></li>
          <li><a href="/women">Women</a></li>
          <li><a href="/kids">kids</a></li>
          <li><a href="/cart">cart</a></li>
        </ul>
      </nav>
    </header>
  </body>
</html>
    `,
  );
  res.end();
});

server.listen(3002, () => {
  console.log("server running on address http://localhost:3002");
});
