const levels = [
function displayWord() {

    const level = levels[currentLevel];

    let display = "";

    for(let i = 0; i < level.word.length; i++) {

        if(i < currentAnswer.length) {
            display += currentAnswer[i] + " ";
        } else {
            display += "_ ";
        }
    }

    wordDisplay.innerText = display;
}

function selectLetter(letter) {

    const level = levels[currentLevel];

    currentAnswer += letter;

    displayWord();

    if(currentAnswer.length === level.word.length) {

        if(currentAnswer === level.word) {

            message.className = "message success";
            message.innerText = "Bravo ! Mot trouvé";

            coins += 10;

            coinsText.innerText = coins;

            setTimeout(() => {

                currentLevel++;

                if(currentLevel >= levels.length) {
                    alert("Vous avez terminé le jeu !");
                    currentLevel = 0;
                }

                loadLevel();

            }, 1500);

        } else {

            chances--;

            message.className = "message error";

            if(chances > 0) {
                message.innerHTML = `Mot non trouvé <br> Il te reste ${chances} chances`;
            } else {
                message.innerHTML = `PARTIE PERDUE`;
            }

            currentAnswer = "";
            displayWord();
        }
    }
}

function revealLetter() {

    const level = levels[currentLevel];

    if(coins >= 5) {

        currentAnswer += level.word[currentAnswer.length];

        displayWord();

        coins -= 5;

        coinsText.innerText = coins;
    }
}

loadLevel();