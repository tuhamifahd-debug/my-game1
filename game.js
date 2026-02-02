const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const scoreText = document.getElementById("score");

// player
let player = {
  x: 160,
  y: 540,
  size: 40
};

// box li kat-t7et
let box = {
  x: Math.random() * 320,
  y: 0,
  size: 30,
  speed: 3
};

let score = 0;

// draw player
function drawPlayer() {
  ctx.fillStyle = "blue";
  ctx.fillRect(player.x, player.y, player.size, player.size);
}

// draw falling box
function drawBox() {
  ctx.fillStyle = "red";
  ctx.fillRect(box.x, box.y, box.size, box.size);
}

// collision
function checkCollision() {
  if (
    player.x < box.x + box.size &&
    player.x + player.size > box.x &&
    player.y < box.y + box.size &&
    player.y + player.size > box.y
  ) {
    score++;
    scoreText.innerText = "Score: " + score;
    box.y = 0;
    box.x = Math.random() * 320;
  }
}

// game loop
function update() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  box.y += box.speed;

  if (box.y > canvas.height) {
    box.y = 0;
    box.x = Math.random() * 320;
  }

  drawPlayer();
  drawBox();
  checkCollision();

  requestAnimationFrame(update);
}

// touch move
canvas.addEventListener("touchmove", e => {
  player.x = e.touches[0].clientX - canvas.offsetLeft - 20;
});

update();