// 1. Select the elements
const guessInput = document.querySelector('#guess-input');
const guessBtn = document.querySelector('#guess-btn');
const newBtn = document.querySelector('#new-btn');
const message = document.querySelector('#message');
const triesLeftEl = document.querySelector('#tries-left');
const historyEl = document.querySelector('#history');

// 2. Game settings and state
const MAX_TRIES = 7;
let secretNumber;
let triesLeft;
let guesses;

// 3. Start (or restart) a game
function startGame() {
  secretNumber = Math.floor(Math.random() * 100) + 1; // 1 to 100
  triesLeft = MAX_TRIES;
  guesses = [];

  message.textContent = '';
  message.className = 'message';
  triesLeftEl.textContent = triesLeft;
  historyEl.textContent = 'none yet';
  guessInput.value = '';
  guessInput.disabled = false;
  guessBtn.disabled = false;
  guessInput.focus();
}

// 4. Show a message with a color class
function showMessage(text, cls) {
  message.textContent = text;
  message.className = 'message ' + cls;
}

// 5. End the round (win or lose)
function endGame() {
  guessInput.disabled = true;
  guessBtn.disabled = true;
}

// 6. Check a guess
function checkGuess() {
  const guess = parseInt(guessInput.value, 10);

  if (isNaN(guess) || guess < 1 || guess > 100) {
    showMessage('Enter a number from 1 to 100.', 'low');
    return;
  }

  guesses.push(guess);
  triesLeft--;
  triesLeftEl.textContent = triesLeft;
  historyEl.textContent = guesses.join(', ');

  if (guess === secretNumber) {
    showMessage('Correct! You got it in ' + guesses.length + ' tries.', 'win');
    endGame();
  } else if (triesLeft === 0) {
    showMessage('Game over. The number was ' + secretNumber + '.', 'lose');
    endGame();
  } else if (guess < secretNumber) {
    showMessage('Too low. Try a higher number.', 'low');
  } else {
    showMessage('Too high. Try a lower number.', 'high');
  }

  guessInput.value = '';
  guessInput.focus();
}

// 7. Connect the buttons (and the Enter key)
guessBtn.addEventListener('click', checkGuess);
newBtn.addEventListener('click', startGame);
guessInput.addEventListener('keydown', function (e) {
  if (e.key === 'Enter') checkGuess();
});

// 8. Begin the first game when the page loads
startGame();