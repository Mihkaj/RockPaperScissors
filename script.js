const buttons = document.querySelectorAll('.buttons button');
const botImg = document.querySelector('.bot-choice img');
const resultScreen = document.querySelector('.hidden-win-screen');
const playAgainBtn = document.querySelector('.hidden-win-screen button');
const choices = ['the-rock.jpg', 'paper.jpg', 'scissors.jpg'];

let playerChoice = "";

buttons.forEach(button => {
    button.addEventListener('click', () => {
        // Assume class names are exactly 'rock', 'paper', 'scissors'
        playerChoice = button.className; 
        startRolling();
    });
});

playAgainBtn.addEventListener('click', () => {
    resultScreen.style.display = 'none';
    // Hide all headers for next round
    document.querySelectorAll('.hidden-win-screen h1').forEach(h1 => h1.style.display = 'none');
    botImg.src = "ai-bot.jpg"; 
});

function startRolling() {
    let rollCount = 0;
    const maxRolls = 15;
    const rollSpeed = 100;

    const interval = setInterval(() => {
        botImg.src = choices[rollCount % choices.length];
        rollCount++;

        if (rollCount >= maxRolls) {
            clearInterval(interval);
            makeFinalChoice();
        }
    }, rollSpeed);
}

function makeFinalChoice() {
    const randomIndex = Math.floor(Math.random() * choices.length);
    botImg.src = choices[randomIndex];

    const botChoices = ['rock', 'paper', 'scissors'];
    const botChoice = botChoices[randomIndex];
    
    determineOutcome(playerChoice, botChoice);
}

function determineOutcome(player, bot) {
    resultScreen.style.display = 'flex';
    
    if (player === bot) {
        document.querySelector('.tie').style.display = 'block';
    } else if (
        (player === 'rock' && bot === 'scissors') ||
        (player === 'paper' && bot === 'rock') ||
        (player === 'scissors' && bot === 'paper')
    ) {
        document.querySelector('.win').style.display = 'block';
    } else {
        document.querySelector('.lose').style.display = 'block';
    }
}