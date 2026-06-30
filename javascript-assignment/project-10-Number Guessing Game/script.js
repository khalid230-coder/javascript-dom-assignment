let targetNumber = Math.floor(Math.random() * 100) + 1;

const guessInput = document.getElementById('guess-input');
const guessBtn = document.getElementById('guess-btn');
const feedback = document.getElementById('feedback-message');
const restartBtn = document.getElementById('restart-game-btn');

guessBtn.addEventListener('click', () => {
    const userGuess = parseInt(guessInput.value);

    if (isNaN(userGuess) || userGuess < 1 || userGuess > 100) {
        feedback.textContent = "Please enter a valid number between 1 and 100.";
        return;
    }

    // Main comparison logic structure
    if (userGuess === targetNumber) {
        feedback.textContent = "Correct Answer! 🎉";
        feedback.style.color = "#2b8a3e";
        restartBtn.style.display = "inline-block";
        guessBtn.disabled = true;
    } else if (userGuess > targetNumber) {
        feedback.textContent = "Too High! 📈";
        feedback.style.color = "#e03131";
    } else {
        feedback.textContent = "Too Low! 📉";
        feedback.style.color = "#15aabf";
    }
});

restartBtn.addEventListener('click', () => {
    targetNumber = Math.floor(Math.random() * 100) + 1;
    feedback.textContent = "";
    guessInput.value = "";
    guessBtn.disabled = false;
    restartBtn.style.display = "none";
});