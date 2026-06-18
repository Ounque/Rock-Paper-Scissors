

//FUNCTION getComputerChoice randomly return "rock", "paper" or "scissors".
function getComputerChoice(){

    //METHOD Math.random() return a number between 1 and 3
    //METHOD Math.floor() remove the decimal
    //ADD multiply by 3 to Math.random() and plus 1 to Math.floor() to return a number between 1 and 3   
    const random = Math.floor(Math.random() * 3 ) + 1;
    
        //STRING "rock" if the number is 1    
        if (random === 1) {
            return "rock";
        };

        //STRING "paper" if the number is 2 
        if( random === 2){
            return "paper";
        };

        //STRING "scissors" if the number is 3
        if (random === 3){
            return "scissors";  
        };
};

//FUNCTION getHumanChoice take the choice between "rock", "paper" and "scissors"
function getHumanChoice(){
    
    //INSERT the choice following the request
    const choice = prompt('Please enter "rock", "paper" or "scissors".');

    //RETURN the choice    
        return choice;
};


//FUNCTION playGame play 5 rounds
function playGame(){
    
    //VARIABLES humanScore and computerScore keep tracking the players score
    let humanScore = 0;
    let computerScore = 0;
    let round = 0; 

    //FUNCTION playRound start a round between humanChoice and computerChoice
    function playRound(humanChoice, computerChoice){

        //CASE-UNSENSITIVE    
        const human = humanChoice.toLowerCase();
        const computer = computerChoice.toLowerCase();

        //IF it's a tie    
        if(human === computer){
            console.log("It's a tie!!! Both chose " + human +".");
        }

        //IF it's not a tie, one of those two conditions are true    
        else if(
            (human === "rock" && computer === "scissors")||
            (human === "paper" && computer === "rock")||
            (human === "scissors" && computer === "paper")
        ){
            console.log("You win!!! " + human + " beats " + computer + "!");
            humanScore++;
        }
        else {
            console.log("You lose!!! " + computer + " beats " + human + "!");
            computerScore++;
        };
    };

    //PLAY the loop
    while(round < 5){
        round++;
        console.log("--- Round " + round + " ---");

        //GET new choice every round
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        
        //PLAY a single round
        playRound(humanSelection, computerSelection); 

        //DISPLAY current standings
        console.log("Score -> You: " + humanScore + " | Computer: " + computerScore + "\n ");
    };

    //ANNOUNCE the final winner after the loop ends
    console.log("=====FINAL RESULT=====");
    if(humanScore > computerScore){
        console.log("Congratulations! You won the game!!!\nYour score: " + humanScore + "\nComputer score: " + computerScore);
    }
    else if(humanScore < computerScore){
        console.log("Too bad! You lose the game.\nYour score: " + humanScore + "\nComputer score: " + computerScore);
    }
    else{
        console.log("It's a tie! Nobody won the game.\nYour score: " + humanScore + "\nComputer score: " + computerScore);
    };   
};

//CALL input request and start the game
playGame();








