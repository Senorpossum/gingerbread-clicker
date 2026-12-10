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

const ELF_IMAGE_SRC = "/static/images/elf.png";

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
const elfBackground = document.getElementById("elf-background");

function updateUI() {
    scoreEL.textContent = score;
    elfCostEL.textContent = elfCost;
    elfCountEL.textContent = elves;
    gingerImg.src = images[imageIndex];
    buyElfBtn.disabled = score < elfCost;
}

function spawnElf() {
    if (!elfBackground) return;

    const elfImg = document.createElement("img");
    elfImg.src = ELF_IMAGE_SRC;
    elfImg.alt = "";
    elfImg.className = "spawned-elf";

    // Keep coordinates away from extreme edges (8% to 92%)
    const leftPercent = 8 + Math.random() * 84;
    const topPercent = 8 + Math.random() * 84;
    const tiltDeg = (Math.random() - 0.5) * 20;

    elfImg.style.left = `${leftPercent}%`;
    elfImg.style.top = `${topPercent}%`;
    elfImg.style.transform = `translate(-50%, -50%) rotate(${tiltDeg}deg)`;

    elfBackground.appendChild(elfImg);
}

gingerBtn.addEventListener("click", () => {
    score += 1;
    imageIndex = (imageIndex + 1) % images.length;
    updateUI();
});

buyElfBtn.addEventListener("click", () => {
    if (score >= elfCost) {
        score -= elfCost;
        elves += 1;
        elfCost = Math.floor(elfCost * 1.1);
        spawnElf();
        updateUI();
    }
});

setInterval(() => {
    if (elves > 0) {
        score += elves;
        updateUI();
    }
}, 1000);

updateUI();