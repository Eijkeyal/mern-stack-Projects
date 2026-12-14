//File system modules
const fs = require("fs");
fs.writeFile("output.txt", "I am writting File", (err) => {
  if (err) {
    comsole.log("Error Occured");
  } else {
    console.log("Fiel Written Sucessfully");
  }
});

//REPL is a interactive shell
//R=read, E=evaluate, P=print,L = loop
//Repl is used for testing in shell which store temporary in terminal
