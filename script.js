const answers = {
    1: "A",
    2: "D",
    3: "A",
    4: "B"
};

const letterText = `Hello po babyyyy, its only a few hours until our monthsarry poo, i just wanted to say na I LOVEEE YOUU SOO MUCHH PO BABYYYYYYYY, to the point na d ko na kaya i express through words. im sleeping late because of this thing HAWHHAWHAWH pero okay lang, para sayo rin nmn, side note d ko alam anong music gagamitin pero naisip ko i see the light nung nag iisip ako anong music para sayo 😭😭😭 kaya medjo rushed to po, pero i still wanted to make this for you, antagal ko nakaisip na ganitong concept gagawin ko oi HAWHWAHHAWHAW
as in tas it clicked lang na pinakalit, A TRIVIA QUESTION yan naisip ko HAHWHAHHAHA pero okayy na tooo... dba? heheheheheh I LOVEEE YOUU PO SOO MUCHH POOO BABYYYYY now for the final question hhherhewhehwheewhehehehehhehehe`;

let i = 0;

function startQuiz() {
    document.getElementById("titlePage").classList.add("hidden");
    document.getElementById("q1").classList.remove("hidden");
    document.getElementById("startAudio").play();
    document.getElementById("bgMusic").play();
    // Start background heart float
    setInterval(createFloatingHearts, 2000);
}

function checkAnswer(question, choice) {
    const correct = answers[question];
    const feedback = document.getElementById("f" + question);
    const box = document.getElementById("q" + question);

    if (choice === correct) {
        feedback.innerHTML = "RAHHHH SAKTOOOOOOO! ✨";
        box.insertAdjacentHTML('afterbegin', '<img src="cat.gif" alt="Cat" class="cat-gif">');
        document.getElementById("correctAudio").play();
        
        // Emoji explosion on correct answer
        for(let i=0; i<10; i++) createEmoji();

        setTimeout(() => {
            box.classList.add("hidden");
            if (question === 4) {
                document.getElementById("preLast").classList.remove("hidden");
            } else {
                document.getElementById("q" + (question + 1)).classList.remove("hidden");
            }
        }, 1300);
    } else {
        feedback.innerHTML = "ngek mali 🥺";
        const wrongAudio = document.getElementById("wrongAudio");
        wrongAudio.currentTime = 0; 
        wrongAudio.play();
        setTimeout(() => wrongAudio.pause(), 2000);
        box.classList.add("shake");
        setTimeout(() => box.classList.remove("shake"), 400);
    }
}

function yesEnding() {
    document.getElementById("loveMessage").innerHTML =
        "<div class='final-message'>RAAAHHHHH HAPPPYYY VALENTINESS POO BABYYYYYY!!! 💖✨</div>";

    document.getElementById("gifContainer").innerHTML = '<img src="cat-blush.gif" alt="Cat Blush" class="cat-blush-gif" style="width: 150px; border-radius: 20px; box-shadow: 0 10px 20px rgba(0,0,0,0.1); margin-top: 20px;">';

    document.getElementById("yesAudio").play();
    document.querySelector(".container").classList.add("wild");

    // Massive explosion
    for (let i = 0; i < 100; i++) {
        setTimeout(createEmoji, i * 20);
    }

    const emojiInterval = setInterval(createEmoji, 150);
    setTimeout(() => clearInterval(emojiInterval), 15000);
}

function createEmoji() {
    const emoji = document.createElement('div');
    emoji.className = 'emoji';
    const emojis = ['❤️', '💖', '💕', '💗', '💓', '✨', '🌸', '🎁', '🧸', '🍭'];
    emoji.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];
    
    // Set random target coordinates
    const angle = Math.random() * Math.PI * 2;
    const distance = 200 + Math.random() * 300;
    const x = Math.cos(angle) * distance;
    const y = Math.sin(angle) * distance;
    
    emoji.style.setProperty('--x', `${x}px`);
    emoji.style.setProperty('--y', `${y}px`);
    
    // Position emoji in center of screen
    emoji.style.left = '50%';
    emoji.style.top = '50%';
    
    document.body.appendChild(emoji);
    setTimeout(() => emoji.remove(), 2500);
}

function noEnding() {
    document.getElementById("loveMessage").innerHTML =
        "<div class='final-message'>bawal yan perd 😤</div>";
}

// Runaway No Button
const noBtn = document.getElementById("noBtn");
noBtn.addEventListener("mouseover", moveNoBtn);
noBtn.addEventListener("touchstart", moveNoBtn);

function moveNoBtn(e) {
    e.preventDefault();
    const maxX = window.innerWidth - noBtn.clientWidth - 40;
    const maxY = window.innerHeight - noBtn.clientHeight - 40;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    noBtn.style.position = "fixed";
    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";
}

function createFloatingHearts() {
    const heart = document.createElement('div');
    heart.className = 'emoji';
    heart.style.position = 'fixed';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.bottom = '-50px';
    heart.style.fontSize = (20 + Math.random() * 30) + 'px';
    heart.innerHTML = '💖';
    heart.style.opacity = '0.4';
    heart.style.zIndex = '-1';
    
    const duration = 5000 + Math.random() * 5000;
    heart.animate([
        { transform: 'translateY(0) rotate(0deg)', opacity: 0.4 },
        { transform: `translateY(-110vh) rotate(${Math.random() * 360}deg)`, opacity: 0 }
    ], {
        duration: duration,
        easing: 'linear'
    });

    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), duration);
}

// Initial set of background hearts
function createLanterns() {
    for(let i=0; i<15; i++) {
        setTimeout(createFloatingHearts, i * 500);
    }
}

window.onload = createLanterns;

// Audio setups
const bgMusic = document.getElementById("bgMusic");
bgMusic.volume = 0.6;
bgMusic.currentTime = 8;
document.getElementById("correctAudio").volume = 0.6;
document.getElementById("startAudio").volume = 0.4;

function proceedToLetter() {
    document.getElementById("preLast").classList.add("hidden");
    document.getElementById("letter").classList.remove("hidden");
    bgMusic.volume = 0.3;
    typeWriter();
}

function proceedToFinal() {
    document.getElementById("letter").classList.add("hidden");
    document.getElementById("q5").classList.remove("hidden");
    bgMusic.volume = 0.8;
}

function notReady() {
    const feedback = document.getElementById("fPre");
    feedback.innerHTML = "Take your time! 😊";
    setTimeout(() => feedback.innerHTML = "", 2000);
}

function typeWriter() {
    if (i < letterText.length) {
        document.getElementById("letterText").innerHTML += letterText.charAt(i);
        i++;
        setTimeout(typeWriter, 40);
    }
}

function notReadyLetter() {
    const feedback = document.getElementById("fLetter");
    feedback.innerHTML = "Okay, take your time reading! 😊";
    setTimeout(() => feedback.innerHTML = "", 2000);
    i = 0;
    document.getElementById("letterText").innerHTML = "";
    typeWriter();
}
