let humanScore = 0
let computerScore = 0
const playground = document.querySelector('#roundAnnounce');
const btns = document.querySelectorAll('.rps-btn');
const humanPick = document.querySelector("#humanPick");
const computerPick = document.querySelector("#computerPick")

const announceRoundWinner = document.querySelector("#announceRoundWinner")
const displayHumanRoundScore = document.querySelector("#displayHumanRoundScore")
const displayComputerRoundScore = document.querySelector('#displayComputerRoundScore');




function getComputerChoice(){
	let computer_memory = ["ROCK", "PAPER", "SCISSORS"]
	return computer_memory[Math.floor(Math.random() * 3)]
}

function getHumanChoice(choice){
	
	return choice;
}

function displayComputerPick(choice){


	computerPick.textContent = 	`Computer Choice: ${choice}`

}


function displayHumanChoice(choice){

	humanPick.textContent = `You Chose: ${choice}`;

}



function getRound(humanChoice, computerChoice){
	
	announceRoundWinner.textContent = "";
	displayHumanRoundScore.textContent = "";
	displayComputerRoundScore.textContent = "";

	if (humanChoice === "PAPER" && computerChoice === 'ROCK'){
		announceRoundWinner.textContent = 'Paper covers Rock. Human win this round!'
		humanScore += 1
		displayHumanRoundScore.textContent = `Human Score: ${humanScore}`
		displayComputerRoundScore.textContent = `Computer Score: ${computerScore}`

		
	}else if(humanChoice === 'ROCK' && computerChoice === 'SCISSORS'){
		announceRoundWinner.textContent = 'Rock crushes Scissors. Human win this round!'
		humanScore += 1
		displayHumanRoundScore.textContent = `Human Score: ${humanScore}`
		displayComputerRoundScore.textContent = `Computer Score: ${computerScore}`

	}else if(humanChoice === 'SCISSORS' && computerChoice === 'PAPER'){
		announceRoundWinner.textContent = 'Scissors cut paper. Human win this round!'
		humanScore += 1
		displayHumanRoundScore.textContent = `Human Score: ${humanScore}`
		displayComputerRoundScore.textContent = `Computer Score: ${computerScore}`

	}else if (computerChoice === "PAPER" && humanChoice === 'ROCK'){
		announceRoundWinner.textContent = 'Paper covers Rock. Computer win this round!'
		computerScore += 1
		displayHumanRoundScore.textContent = `Human Score: ${humanScore}`
		displayComputerRoundScore.textContent = `Computer Score: ${computerScore}`
		

	}else if(computerChoice === 'ROCK' && humanChoice === 'SCISSORS'){
		announceRoundWinner.textContent = 'Rock crushes Scissors. Computer win this round!'
		computerScore += 1
		displayHumanRoundScore.textContent = `Human Score: ${humanScore}`
		displayComputerRoundScore.textContent = `Computer Score: ${computerScore}`

	}else if(computerChoice === 'SCISSORS' && humanChoice === 'PAPER'){
		announceRoundWinner.textContent = 'Scissors cut paper. Computer win this round!'
		computerScore += 1
		displayHumanRoundScore.textContent = `Human Score: ${humanScore}`
		displayComputerRoundScore.textContent = `Computer Score: ${computerScore}`

	}else{
		announceRoundWinner.textContent = "It's a draw"
		displayHumanRoundScore.textContent = `Human Score: ${humanScore}`
		displayComputerRoundScore.textContent = `Computer Score: ${computerScore}`

	}


}


btns.forEach((button) => 
{
	button.addEventListener('click', () =>
	{
		const humanC = getHumanChoice(button.textContent.toUpperCase());
		const computerC = getComputerChoice();

		displayHumanChoice(button.textContent);
		displayComputerPick(computerC);
		
		getRound(humanC, computerC);

	})
})


