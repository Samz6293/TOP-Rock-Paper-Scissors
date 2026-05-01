//5 rounds
for (let i=0; i<=5; i++) {
  let computer= computerChoice();
  //let user = prompt("Choose '('Rock, Paper, Scissor')': ");
  //console.log(computer);
}

//computer input
function computerChoice() {
    let randomNumber = Math.floor(Math.random() * 3) + 1;
    //console.log(randomNumber);
    if (randomNumber === 1) {
        return "Rock";
    }
    
    else if (randomNumber === 2) {
        return "Paper";
    }
   
  else {
    return "Scissors";
    }
}
//user input
//compare
//update score
//win condition
