const song = document.getElementById("song");
const playSong = document.getElementById("playSong");
const musicBtn = document.getElementById("musicBtn");
const loveRain = document.getElementById("loveRain");
const photoFrame = document.getElementById("photoFrame");

let isPlaying = false;

async function toggleMusic() {
  if (!isPlaying) {
    await song.play();
    isPlaying = true;
    playSong.textContent = "Pause Lagu";
    musicBtn.textContent = "❚❚";
  } else {
    song.pause();
    isPlaying = false;
    playSong.textContent = "Putar Lagu";
    musicBtn.textContent = "♫";
  }
}

playSong.addEventListener("click", toggleMusic);
musicBtn.addEventListener("click", toggleMusic);

loveRain.addEventListener("click", () => {
  for (let i = 0; i < 24; i++) {
    setTimeout(createHeart, i * 70);
  }
});

function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.textContent = ["💗", "💖", "💕", "💘", "💞"][Math.floor(Math.random() * 5)];
  heart.style.left = Math.random() * window.innerWidth + "px";
  heart.style.top = window.innerHeight - 80 + "px";
  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 1900);
}

document.addEventListener("mousemove", (e) => {
  const x = (window.innerWidth / 2 - e.clientX) / 28;
  const y = (window.innerHeight / 2 - e.clientY) / 28;

  photoFrame.style.transform = `
    rotateY(${-x}deg)
    rotateX(${y}deg)
    scale(1.03)
  `;
});

window.addEventListener("deviceorientation", (e) => {
  const x = e.gamma / 2;
  const y = e.beta / 4;

  photoFrame.style.transform = `
    rotateY(${x}deg)
    rotateX(${-y}deg)
    scale(1.03)
  `;
});

setInterval(createPetal, 350);

function createPetal() {
  const petal = document.createElement("div");
  petal.className = "petal";
  petal.style.left = Math.random() * window.innerWidth + "px";
  petal.style.animationDuration = Math.random() * 4 + 5 + "s";
  petal.style.opacity = Math.random() * 0.7 + 0.3;
  document.getElementById("petals").appendChild(petal);

  setTimeout(() => petal.remove(), 9000);
}

const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

const stars = Array.from({ length: 160 }, () => ({
  x: Math.random() * canvas.width,
  y: Math.random() * canvas.height,
  r: Math.random() * 2,
  speed: Math.random() * 0.6 + 0.2
}));

function animateStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  stars.forEach((star) => {
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255,255,255,.85)";
    ctx.fill();

    star.y += star.speed;

    if (star.y > canvas.height) {
      star.y = 0;
      star.x = Math.random() * canvas.width;
    }
  });

  requestAnimationFrame(animateStars);
}

animateStars();

const startDate = new Date("2026-02-14T00:00:00").getTime();

function updateLoveTime() {
  const now = new Date().getTime();
  const distance = now - startDate;

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((distance / (1000 * 60)) % 60);
  const seconds = Math.floor((distance / 1000) % 60);

  document.getElementById("days").textContent = days;
  document.getElementById("hours").textContent = hours;
  document.getElementById("minutes").textContent = minutes;
  document.getElementById("seconds").textContent = seconds;
}

setInterval(updateLoveTime, 1000);
updateLoveTime();