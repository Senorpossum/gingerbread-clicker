const images = [
  "/images/gingerbread.png",
  "/images/gingerbread 2.png",
  "/images/gingerbread 3.png",
  "/images/gingerbread 4.png"
];

let index = 0;
let score = 0;

const ginger = document.getElementById("gingerbread-man");
const scoreDisplay = document.getElementById("score");

ginger.addEventListener("click", () => {
  score += 1;
  scoreDisplay.textContent = score;

  index = (index + 1) % images.length;
  ginger.src = images[index];
});