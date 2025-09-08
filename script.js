let humanScore = 0
let computerScore = 0

function getComputerChoice(){
	let computer_memory = ["rock", "paper", "scissors"]
	return computer_memory[Math.floor(Math.random() * 3)]
}


function getHumanChoice(){
	let user_pick = prompt("Users should pick from Rock, Paper, Scissors")

	return user_pick
}

function getRound(humanChoice, computerChoice){
	if (humanChoice === "paper" && computerChoice === 'rock'){
		console.log('Paper covers Rock. Human win this round!')
		humanScore += 1
	}else if(humanChoice === 'rock' && computerChoice === 'scissors'){
		console.log('Rock crushes Scissors. Human win this round!')
		humanScore += 1
	}else if(humanChoice === 'scissors' && computerChoice === 'paper'){
		console.log('Scissors cut paper. Human win this round!')
		humanScore += 1
	}else if (computerChoice === "paper" && humanChoice === 'rock'){
		console.log('Paper covers Rock. Computer win this round!')
		computerScore += 1
	}else if(computerChoice === 'rock' && humanChoice === 'scissors'){
		console.log('Rock crushes Scissors. Computer win this round!')
		computerScore += 1
	}else if(computerChoice === 'scissors' && humanChoice === 'paper'){
		console.log('Scissors cut paper. Computer win this round!')
		computerScore += 1
	}else{
		console.log("It's a draw")
	}
}




function playGame(){
	let number_of_round = 0

	while (number_of_round < 5){
		let humanChoice = getHumanChoice()
		let computerChoice = getComputerChoice()
		let round = getRound(humanChoice, computerChoice)
		number_of_round++
	}

	if (humanScore > computerScore){
		console.log("Human wins the game!")
	}else if(computerScore > humanScore){
		console.log("Computer wins the game!")
	}else{
		console.log("The game is a draw ")
	}

}

playGame()