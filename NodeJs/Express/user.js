//Taking User Input
const http = require("http");
const fs = require("fs"); //for file write
//this is the basic way to create server
const server = http.createServer((req, res) => {
  console.log(req.url, req.method, req.headers);
  if (req.url === "/") {
    //this part do routing
    res.setHeader("content-type", "text/html");
    res.write("<html>");
    res.write("<head><title>Home Page</title></head>");
    res.write("<body><h1>Enter your Details</h1></body>");
    res.write('<form action = "/submit-details" method = "POST">');
    res.write(
      '<input type = "text" name = "username" placeholder  = "Enter your Name"><br>',
    );
    res.write('<label for = "male">Male</label>');
    res.write(
      '<input type = "radio" id = "male" name = "gender" value = "male">',
    );
    res.write('<label for = "female">female</label>');
    res.write(
      '<input type = "radio" id = "female" name = "gender" value = "female">',
    );
    res.write('<input type = "Submit" value = "Submit">');
    res.write("</form>"); // Added missing closing form tag
    res.write("</body>");
    res.write("</html>");
    return res.end();
  } else if (
    req.url.toLowerCase() === "/submit-details" && // Fixed typo (removed 'x')
    req.method == "POST"
  ) {
    fs.writeFileSync("user.txt", "Eijkeyal Pakhrin");
    res.statusCode = 302;
    res.setHeader("Location", "/");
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
const PORT = 3001;
server.listen(PORT, () => {
  console.log(
    `Server running Successfully on address http://localhost:${PORT}`,
  );
});
