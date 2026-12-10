const images = [
  "/static/images/gingerbread.png",
  "/static/images/gingerbread 2.png",
  "/static/images/gingerbread 3.png",
  "/static/images/gingerbread 4.png",
  "/static/images/gingerbread 5.png",
  "/static/images/gingerbread 6.png",
  "/static/images/gingerbread 7.png",
  "/static/images/gingerbread 8.png",
  "/static/images/gingerbread 9.png",
  "/static/images/gingerbread 10.png",
];
let score = 0;
let imageIndex = 0;
let elves = 0;
let elfCost = 10;

const scoreEL = document.getElementById("score");
const gingerBtn = document.getElementById("ginger-btn");
const gingerImg = document.getElementById("ginger-img");
const buyElfBtn = document.getElementById("buy-elf");
const elfCostEL = document.getElementById("elf-cost");
const elfCountEL = document.getElementById("elf-count");

function updateUI() {
    scoreEL.textContent = score;
    elfCostEL.textContent = elfCost;
    elfCountEL.textContent = elves;
    gingerImg.src = images[imageIndex]
    buyElfBtn.disabled = score < elfCost;
};

gingerBtn.addEventListener("click", () => {
    score += 1;
    imageIndex = (imageIndex + 1) % images.length;
    updateUI()
});

buyElfBtn.addEventListener("click", () => {
    if (score >= elfCost) {
        score -= elfCost;
        elves+= 1;
        elfCost = Math.floor(elfCost * 1.2);
        updateUI();
    }
});

setInterval(()=> {
    if (elves > 0) {
    score += elves;
    updateUI();
  }
}, 1000);

updateUI()