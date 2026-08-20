// 1. Generate a random 2-digit number

let secretNumber = Math.floor(Math.random() * 90) + 10; // 10-99

let guess;
let attempts = 0;
const maxAttempts = 10;
let won = false;

while (attempts < maxAttempts) {

    let userInput = prompt(
        `Guess the 2-digit number between 10 and 99 (Attempt ${attempts + 1}/${maxAttempts}), or click Cancel to quit:`
    );

    // Handle Cancel
    if (userInput === null) {
        alert("👋 Game cancelled. The number was " + secretNumber + ".");
        break;
    }

    guess = Number(userInput);

    // Validate the input
    if (isNaN(guess) || guess < 10 || guess > 99) {
        alert("⚠️ Please enter a valid 2-digit number between 10 and 99.");
        continue;
    }

    attempts++;

    // Calculate difference
    let difference = Math.abs(secretNumber - guess);

    // Check if correct
    if (guess === secretNumber) {

        alert(`🎉 Correct! You guessed the number in ${attempts} attempts!`);
        won = true;
        break;

    }
    else {

        let feedback = "";

        // Check whether the guess is lower or higher
        if (guess < secretNumber) {
            feedback += "Your number is low.\n";
        }
        else {
            feedback += "Your number is high.\n";
        }

        // Check how close the guess is
        if (difference < 3) {
            feedback += "Extremely close! Think a little more.";
        }
        else if (difference >= 3 && difference < 10) {
            feedback += "You're getting close!";
        }
        else if (difference >= 10 && difference < 20) {
            feedback += "You're getting there! Think a bit more.";
        }
        else {
            feedback += "You're quite far.";
        }

        alert(feedback);
    }
}

// Handle running out of attempts
if (!won && attempts >= maxAttempts) {
    alert(`💀 Game over! You ran out of attempts. The number was ${secretNumber}.`);
}