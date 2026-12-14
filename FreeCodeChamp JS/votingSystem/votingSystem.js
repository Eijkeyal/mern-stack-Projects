const poll = new Map();

function addOption(option) {
  if (!option || option.trim() === "") {
    return "Option cannot be empty.";
  }

  if (poll.has(option)) {
    return `Option "${option}" already exists.`;
  }

  poll.set(option, new Set());
  return `Option "${option}" added to the poll.`;
}

function vote(option, voterId) {
  if (!poll.has(option)) {
    return `Option "${option}" does not exist.`;
  }

  const voters = poll.get(option);

  if (voters.has(voterId)) {
    return `Voter ${voterId} has already voted for "${option}".`;
  }

  voters.add(voterId);
  return `Voter ${voterId} voted for "${option}".`;
}

function displayResults() {
  let resultString = "Poll Results:\n";
  const entries = Array.from(poll.entries());

  for (let i = 0; i < entries.length; i++) {
    const [option, voters] = entries[i];
    resultString += `${option}: ${voters.size} votes`;
    if (i < entries.length - 1) {
      resultString += "\n";
    }
  }

  return resultString;
}

addOption("Turkey");
addOption("Morocco");
addOption("Spain");

vote("Turkey", "voter1");
vote("Turkey", "voter2");
vote("Morocco", "voter3");

console.log(displayResults());

console.log(addOption("Egypt"));
console.log(addOption(""));
console.log(addOption("Turkey"));
console.log(vote("Malaysia", "traveler1"));
console.log(vote("Turkey", "traveler1"));
console.log(vote("Turkey", "traveler1"));
