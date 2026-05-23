const game = document.getElementById("game");
const player = document.getElementById("player");
const scoreEl = document.getElementById("score");

const popup = document.getElementById("popup");
const popupText = document.getElementById("popupText");

const popupImages = document.querySelectorAll(".popup-img");

let score = 0;
let playerX = window.innerWidth / 2;

// GAME STATE
let gameOver = false;

// IMAGE INDEX
let currentImage = 0;

// MESSAGES
const messages = [
  "You missed a heart ❤️",
  "Still adorable though 💕",
  "You already caught my heart anyway ❤️"
];

// PLAYER MOVEMENT
document.addEventListener("mousemove", (e) => {

  if(gameOver) return;

  playerX = e.clientX - 45;
  player.style.left = playerX + "px";
});

// MOBILE SUPPORT
document.addEventListener("touchmove", (e) => {

  if(gameOver) return;

  playerX = e.touches[0].clientX - 45;
  player.style.left = playerX + "px";
});

// CREATE HEARTS
function createHeart() {

  if(gameOver) return;

  const heart = document.createElement("div");

  heart.classList.add("heart");
  heart.innerHTML = "❤️";

  let x = Math.random() * (window.innerWidth - 40);
  let y = -40;

  heart.style.left = x + "px";
  heart.style.top = y + "px";

  game.appendChild(heart);

  const fall = setInterval(() => {

    if(gameOver){

      heart.remove();
      clearInterval(fall);

      return;
    }

    y += 5;

    heart.style.top = y + "px";

    const playerRect = player.getBoundingClientRect();
    const heartRect = heart.getBoundingClientRect();

    // CATCH HEART
    if (
      heartRect.bottom >= playerRect.top &&
      heartRect.left <= playerRect.right &&
      heartRect.right >= playerRect.left
    ) {

      score++;

      scoreEl.innerText = score;

      heart.remove();

      clearInterval(fall);
    }

    // PLAYER DIES
    if (y > window.innerHeight) {

      gameOver = true;

      heart.remove();

      clearInterval(fall);

      showPopup();
    }

  }, 20);
}

// HEART SPAWN LOOP
setInterval(() => {

  if(!gameOver){
    createHeart();
  }

}, 900);

// SHOW POPUP
function showPopup() {

  popup.classList.remove("hidden");

  // HIDE ALL IMAGES
  popupImages.forEach(img => {
    img.style.display = "none";
  });

  // SHOW CURRENT IMAGE
  popupImages[currentImage].style.display = "block";

  // MESSAGE
  popupText.innerText = messages[currentImage];

  // ALTERNATE IMAGE NEXT DEATH
  currentImage++;

  if(currentImage >= popupImages.length){
    currentImage = 0;
  }
}

// CLOSE POPUP + RESTART GAME
function closePopup() {

  popup.classList.add("hidden");

  gameOver = false;
}