const card = document.getElementById("card");
const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");

let opened = false;
let playing = false;

/* =========================
   ABRIR CARTA
========================= */

card.addEventListener("click", () => {

  card.classList.toggle("open");

  if (!opened) {

    createHearts();
    createExplosion();

    opened = true;
  }

});

/* =========================
   MÚSICA
========================= */

musicBtn.addEventListener("click", () => {

  if (!playing) {

    music.play();

    musicBtn.innerHTML = "⏸";

    playing = true;

  } else {

    music.pause();

    musicBtn.innerHTML = "🎵";

    playing = false;
  }

});

/* =========================
   CORAZONES FLOTANDO
========================= */

function createHearts() {

  setInterval(() => {

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "❤";

    /* Posición */
    heart.style.left =
      Math.random() * window.innerWidth + "px";

    heart.style.bottom = "-30px";

    /* Tamaño random */
    heart.style.fontSize =
      Math.random() * 25 + 15 + "px";

    /* Velocidad */
    heart.style.animationDuration =
      Math.random() * 3 + 4 + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 7000);

  }, 250);

}

/* =========================
   EXPLOSIÓN AL ABRIR
========================= */

function createExplosion() {

  for (let i = 0; i < 25; i++) {

    const spark = document.createElement("div");

    spark.classList.add("spark");

    spark.style.left =
      window.innerWidth / 2 + "px";

    spark.style.top =
      window.innerHeight / 2 + "px";

    spark.style.setProperty(
      "--x",
      (Math.random() - 0.5) * 600 + "px"
    );

    spark.style.setProperty(
      "--y",
      (Math.random() - 0.5) * 600 + "px"
    );

    document.body.appendChild(spark);

    setTimeout(() => {
      spark.remove();
    }, 2000);

  }

}

/* =========================
   PARTÍCULAS FONDO
========================= */

function createParticles() {

  const particles =
    document.querySelector(".particles");

  for (let i = 0; i < 50; i++) {

    const particle =
      document.createElement("span");

    particle.style.position = "absolute";

    const size =
      Math.random() * 4 + 2 + "px";

    particle.style.width = size;
    particle.style.height = size;

    particle.style.borderRadius = "50%";

    particle.style.background =
      "rgba(255,255,255,.55)";

    particle.style.left =
      Math.random() * 100 + "%";

    particle.style.top =
      Math.random() * 100 + "%";

    particle.style.opacity =
      Math.random();

    particle.style.animation =
      `particleFloat ${Math.random() * 10 + 8}s linear infinite`;

    particles.appendChild(particle);

  }

}

createParticles();

/* =========================
   CSS DINÁMICO
========================= */

const style = document.createElement("style");

style.innerHTML = `

/* Corazones */

.heart{

  position:absolute;

  color:#ff8fc1;

  pointer-events:none;

  z-index:999;

  text-shadow:
  0 0 20px rgba(255,105,180,1);

  animation:rise linear forwards;
}

@keyframes rise{

  0%{
    transform:
    translateY(0)
    scale(.8)
    rotate(0deg);

    opacity:0;
  }

  10%{
    opacity:1;
  }

  100%{
    transform:
    translateY(-120vh)
    scale(1.5)
    rotate(360deg);

    opacity:0;
  }

}

/* Partículas */

@keyframes particleFloat{

  0%{
    transform:translateY(0px);
  }

  50%{
    transform:translateY(-35px);
  }

  100%{
    transform:translateY(0px);
  }

}

/* Explosión */

.spark{

  position:absolute;

  width:10px;
  height:10px;

  border-radius:50%;

  background:white;

  box-shadow:
  0 0 20px #ff9ec9,
  0 0 40px #ff69b4;

  pointer-events:none;

  z-index:999;

  animation:explode 1.8s ease-out forwards;
}

@keyframes explode{

  0%{
    transform:
    translate(0,0)
    scale(1);

    opacity:1;
  }

  100%{
    transform:
    translate(var(--x), var(--y))
    scale(0);

    opacity:0;
  }

}

`;

document.head.appendChild(style);