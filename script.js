function getComputerChoice() {
    let value = Math.random();
    if (value >= 0 && value <= 0.3) {
        return "rock";
    } else if (value > 0.3 && value <= 0.6) {
        return "paper";
    } else if (value > 0.6 && value < 1) {
        return "scissor";
    }
}
function getHumanChoice() {
    let user = prompt("choose: rock, paper, scissor");
    return user
}

function playGame() {
    let humanScore = 0
    let computerScore = 0

    function playRound(humanChoice, computerChoice) {
        humanChoice = humanChoice.toLowerCase();
        if (humanChoice === "rock" && computerChoice === "paper") {
            computerScore = computerScore + 1
            // console.log(computerScore);
            // console.log("you lose, computer win");
        } else if (humanChoice === "rock" && computerChoice === "scissor") {
            humanScore = humanScore + 1
            // console.log(humanScore);
            // console.log("you win, computer lose");

        } else if (humanChoice === "paper" && computerChoice === "rock") {
            humanScore = humanScore + 1
            // console.log(humanScore);
            // console.log("you win, computer lose");
        } else if (humanChoice === "paper" && computerChoice === "scissor") {
            computerScore = computerScore + 1
            // console.log(computerScore);
            // console.log("you lose, computer win");

        } else if (humanChoice === "scissor" && computerChoice === "rock") {
            computerScore = computerScore + 1
            // console.log(computerScore);
            // console.log("you lose, computer win");
        } else if (humanChoice === "scissor" && computerChoice === "paper") {
            humanScore = humanScore + 1
            // console.log(humanScore);
            // console.log("you win, computer lose");
        } else if (humanChoice === "rock" && computerChoice === "rock") {
            // console.log("Match draw");
        } else if (humanChoice === "paper" && computerChoice === "paper") {
            // console.log("Match draw");
        } else if (humanChoice === "scissor" && computerChoice === "scissor") {
            // console.log("Match draw");
        } else {
            console.log("try again, spelling mistake");
        }
    }
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);

    const humanSelection1 = getHumanChoice();
    const computerSelection1 = getComputerChoice();
    playRound(humanSelection1, computerSelection1);

    const humanSelection2 = getHumanChoice();
    const computerSelection2 = getComputerChoice();
    playRound(humanSelection2, computerSelection2);

    const humanSelection3 = getHumanChoice();
    const computerSelection3 = getComputerChoice();
    playRound(humanSelection3, computerSelection3);

    const humanSelection4 = getHumanChoice();
    const computerSelection4 = getComputerChoice();
    playRound(humanSelection4, computerSelection4);

    if ( humanScore > computerScore ){
        console.log("human win with score = " + humanScore );
    } else if ( computerScore > humanScore ){
        console.log("computer win with score = " + computerScore );
    } else if ( computerScore === humanScore ){
        console.log("match draw with score equal");
    };
    
    console.log(humanScore + " = humanscore...");
    console.log(computerScore+ " = compurerscore...");
}
playGame();