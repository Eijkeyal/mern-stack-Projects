const http = require("http");
/*
function requestlistener(req, res) {
  console.log(req);
}
http.createServer(requestListener);
*/

//this is the basic way to create server
const server = http.createServer((req, res) => {
  console.log(req.url, req.method, req.headers);
  if (req.url === "/") {
    //this part do routing
    res.setHeader("content-type", "text/html");
    res.write("<html>");
    res.write("<head><title>Home Page</title></head>");
    res.write("<body><h1>This is a Home Page</h1></body>");
    res.write("</html>");
    return res.end();
  } else if (req.url === "products") {
    res.setHeader("content-type", "text/html");
    res.write("<html>");
    res.write("<head><title>complete Coding</title></head>");
    res.write("<body><h1>Welcome to Product Page</h1></body>");
    res.write("</html>");
    return res.end();
  } else {
    //sending response
    res.setHeader("content-type", "text/html");
    res.write("<html>");
    res.write("<head><title>complete Coding</title></head>");
    res.write("<body><h1>I am testing Routing </h1></body>");
    res.write("</html>");
    res.end();
  }
  // process.exit(); //Stop events loop
});
const PORT = 3000;
server.listen(PORT, () => {
  console.log(
    `Server running Successfully on address http://localhost:${PORT}`,
  );
});
