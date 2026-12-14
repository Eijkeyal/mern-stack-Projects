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
    res.write("</form>");
    res.write("</body>");
    res.write("</html>");
    return res.end();
  } else if (
    req.url.toLowerCase() === "/submit-details" &&
    req.method == "POST"
  ) {
    const body = [];
    req.on("data", (chunk) => {
      console.log(chunk);
      body.push(chunk);
    });
    req.on("end", () => {
      const fullbody = Buffer.concat(body).toString();
      console.log(fullbody);

      const params = new URLSearchParams(fullbody); // Fixed: changed parsedBody to fullbody
      const bodyObject = {};
      for (const [key, val] of params.entries()) {
        bodyObject[key] = val;
      }
      console.log(bodyObject);

      // Write actual form data to file
      fs.writeFileSync("user.txt", JSON.stringify(bodyObject, null, 2));

      // Send response AFTER processing
      res.statusCode = 302;
      res.setHeader("Location", "/");
      res.end(); // No need to send HTML when redirecting
    });
  } else {
    //sending response
    res.setHeader("content-type", "text/html");
    res.write("<html>");
    res.write("<head><title>complete Coding</title></head>");
    res.write("<body><h1>I am testing Routing </h1></body>");
    res.write("</html>");
    res.end();
  }
});

const PORT = 3001;
server.listen(PORT, () => {
  console.log(
    `Server running Successfully on address http://localhost:${PORT}`,
  );
});
