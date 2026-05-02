//score
let playerScore = 0;
let computerScore = 0;

//5 rounds
for (let i=0; i<5; i++) {
  let computer = computerChoice();
  let user = prompt("Choose '('Rock, Paper, Scissors')': ").toUpperCase();
  
  console.log(`User choice for round ${i+1}: ${user}`);
  console.log(`Computer choice for round ${i+1}: ${computer}`);

  if ((user === "ROCK" && computer === "SCISSORS") || 
  (user === "PAPER" && computer === "ROCK") || (user === "SCISSORS" && computer === "PAPER")) {
    playerScore++;
    console.log(`round ${i+1} won by player`);
    console.log(`Player score after round ${i+1}: ${playerScore}`);
  }

  else if ((computer === "ROCK" && user === "SCISSORS") || 
  (computer === "PAPER" && user === "ROCK") || (computer === "SCISSORS" && user === "PAPER")) {
    computerScore++;
    console.log(`round ${i+1} won by computer`);
    console.log(`Computer score after round ${i+1}: ${computerScore}`);
  }
  else if (computer === user){
    console.log(`round ${i+1} was a draw`);
  }
    
    
}


//computer input
function computerChoice() {
    
    let randomNumber = Math.floor(Math.random() * 3) + 1;
    //console.log(randomNumber);

    if (randomNumber === 1) {
        return "ROCK";
    }

    else if (randomNumber === 2) {
        return "PAPER";
    }

    else {
        return "SCISSORS";
    }
}
//user input
//compare
//update score
//win condition
