let wordBox=document.querySelector('.word-box');
let resetButton = document.querySelector('.keyboard-button');
let time = document.querySelector('.timer');
let allTimeButtons = document.querySelectorAll('.btn');
let WPMuser = document.querySelector('.WPM');
let accuracyUser = document.querySelector('.accuracy');
let timerId;
let timeMode = 30;
let remainingTime = 30;
let timerStart = false;
let timerEnd = false;
let currentIndex = 0;
let correctChars = 0;
let totalKeyStrokes = 0;
let currentTime = 30;
function generateWords(){
    wordBox.innerHTML = '';
    let chosenWords = [];
    for (let i = 0; i<45;i++){
    chosenWords.push(words[Math.floor(Math.random() * words.length)]);
    }
    let paragraph=chosenWords.join(' ');
    let paragraphArray=paragraph.split('');

    for (let i = 0; i<paragraphArray.length; i++){
        const span=document.createElement('span');
        span.innerText = paragraphArray[i];
        span.classList.add('letter');
        wordBox.appendChild(span);
    }
    const allLetters = document.querySelectorAll('.letter');
    allLetters[currentIndex].classList.add('active');
}

generateWords();

document.addEventListener('keydown', function(event){
    if (timerEnd === true){
        return;
    }
    let letters = document.querySelectorAll('.letter');
    let currentLetter = letters[currentIndex];
    if (event.key === 'Backspace'){
        if(currentIndex > 0){
            currentLetter.classList.remove('active');
            currentIndex--;
            currentLetter = letters[currentIndex];
            if (currentLetter.classList.contains('correct')) {
                correctChars--;
            }
            currentLetter.classList.remove('correct');
            currentLetter.classList.remove('incorrect');
            currentLetter.classList.add('active');
        }
        return;
    }

    if(event.key.length != 1){
        return;
    }

    if(timerStart === false){
        timerStart = true;
        timerId = setInterval(function(){
            remainingTime--;
            time.innerHTML=remainingTime;
            if (remainingTime <= 0){
            const wpm = Math.round((correctChars / 5) / (timeMode / 60));
            const accuracy = totalKeyStrokes === 0 ? 0 : Math.round((correctChars / totalKeyStrokes) * 100);
            WPMuser.innerHTML = `WPM:${wpm}`;
            accuracyUser.innerHTML = `WPM:${accuracy}`;
            remainingTime = 30;
            timerStart = false;
            clearInterval(timerId);
            timerEnd = true;
            return;
            }
        },1000)
    }

    if(event.key === ' '){
        event.preventDefault();
    }

    if(event.key === currentLetter.innerText){
        totalKeyStrokes++;
        correctChars++;
        currentLetter.classList.add('correct');
        currentLetter.classList.remove('active');
        currentIndex++;
        currentLetter = letters[currentIndex];
        currentLetter.classList.add('active');
        
    }
    else{
        totalKeyStrokes++;
        currentLetter.classList.remove('active');
        currentLetter.classList.add('incorrect');
        currentIndex++;
        currentLetter = letters[currentIndex];
        currentLetter.classList.add('active');
    }

    if (currentIndex === letters.length) {
    currentIndex = 0;
    generateWords();
    return;
    }

})

function reset(){
    remainingTime = timeMode;
    timerStart = false;
    timerEnd = false;
    currentIndex = 0;
    correctChars = 0;
    totalKeyStrokes =0;
    currentTime = timeMode;
    time.innerHTML=remainingTime;
    clearInterval(timerId);
    generateWords();
    let letters = document.querySelectorAll('.letter');
    let currentLetter = letters[currentIndex];
    currentLetter.classList.add('active');
}

resetButton.addEventListener('click', function(){
    reset();
})

for(let i=0; i<allTimeButtons.length;i++){
    allTimeButtons[i].addEventListener('click',function(){
        for(let j=0; j<allTimeButtons.length;j++){
            allTimeButtons[j].classList.remove('active')
        }

        allTimeButtons[i].classList.add('active');
        timeMode = Number(allTimeButtons[i].dataset.time);
        allTimeButtons[i].blur();
        reset();
    })
}




