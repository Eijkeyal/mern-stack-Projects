/*
const age = 40;

function isAllowedToVote(age) {
    if (age >= 18) {
        return("You are allowed to vote");
    } else {
        return("You are not allowed to vote");
    }
}
isAllowedToVote(age); 
*/

const vote = (age) => {
  if (age >= 18) {
    return "You are allowed to vote";
  } else {
    return "You are not allowed to vote";
  }
};
let age = 30;
return vote(age);

