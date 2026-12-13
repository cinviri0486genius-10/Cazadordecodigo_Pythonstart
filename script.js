const levels = [
    {
        level: 1,
        goal: 10,
        time: 80,
        speed: 1900,
        goodChance: 0.75,
        targetCategory: "Python Básico",
        badgeColor: "#3776ab",
        instruction: "Nivel 1: Atrapa 10 comandos de PYTHON BÁSICO",
        tip: "Haz clic en funciones y ciclos propios de Python (print, input, for, while, def).",
        goodBlocks: [
            { text: "print('Hola')", color: "#3776ab" },
            { text: "for i in range(5):", color: "#2b6cb0" },
            { text: "input('Nombre: ')", color: "#3776ab" },
            { text: "while vidas > 0:", color: "#2b6cb0" },
            { text: "def jugar():", color: "#3776ab" },
            { text: "len(lista)", color: "#2b6cb0" }
        ],
        badBlocks: [
            { text: "console.log('JS')", color: "#64748b" },
            { text: "local part = nil", color: "#475569" },
            { text: "🐛 SyntaxError", color: "#dc2626" }
        ]
    },
    {
        level: 2,
        goal: 10,
        time: 90,
        speed: 1750,
        goodChance: 0.55,
        targetCategory: "Turtle Graphics",
        badgeColor: "#16a34a",
        instruction: "Nivel 2: Atrapa 10 comandos de TURTLE 🐢 (¡cuidado, hay muchos de Python básico mezclados!)",
        tip: "Busca solo las instrucciones de Turtle y evita confundirlas con print, input, for o listas.",
        goodBlocks: [
            { text: "turtle.forward(100)", color: "#16a34a" },
            { text: "turtle.right(90)", color: "#15803d" },
            { text: "turtle.circle(50)", color: "#16a34a" },
            { text: "turtle.begin_fill()", color: "#15803d" },
            { text: "turtle.penup()", color: "#16a34a" },
            { text: "turtle.color('blue')", color: "#15803d" }
        ],
        badBlocks: [
            { text: "print('Hola')", color: "#3776ab" },
            { text: "for i in range(4):", color: "#2b6cb0" },
            { text: "input('Edad: ')", color: "#3776ab" },
            { text: "lista.append(10)", color: "#2b6cb0" },
            { text: "if x > 10:", color: "#3776ab" },
            { text: "def calcular():", color: "#2b6cb0" },
            { text: "🐛 SyntaxError", color: "#dc2626" }
        ]
    },
    {
        level: 3,
        goal: 10,
        time: 95,
        speed: 1650,
        goodChance: 0.45,
        targetCategory: "Pygame",
        badgeColor: "#7c3aed",
        instruction: "Nivel 3: Encuentra los 10 comandos de PYGAME 🎮 escondidos entre Python básico y Turtle",
        tip: "¡Están bien escondidos! Lee con atención y atrapa solo los de Pygame.",
        goodBlocks: [
            { text: "pygame.init()", color: "#7c3aed" },
            { text: "pygame.display.flip()", color: "#6d28d9" },
            { text: "pygame.Rect(0,0,50,50)", color: "#7c3aed" },
            { text: "pygame.event.get()", color: "#6d28d9" },
            { text: "pygame.K_SPACE", color: "#7c3aed" }
        ],
        badBlocks: [
            { text: "print('Puntos:', 10)", color: "#3776ab" },
            { text: "while activo:", color: "#2b6cb0" },
            { text: "for i in range(10):", color: "#3776ab" },
            { text: "input('Tecla: ')", color: "#2b6cb0" },
            { text: "def mover():", color: "#3776ab" },
            { text: "turtle.forward(50)", color: "#16a34a" },
            { text: "turtle.left(45)", color: "#15803d" },
            { text: "turtle.circle(30)", color: "#16a34a" },
            { text: "turtle.speed(0)", color: "#15803d" },
            { text: "🐛 SyntaxError", color: "#dc2626" }
        ]
    }
];

let currentLevelIdx = 0;
let score = 0;
let timeLeft = 80;
let gameActive = false;
let popTimer = null;
let countdownTimer = null;
let lastHoleIdx = -1;

const holes = document.querySelectorAll(".hole");
const levelDisplay = document.getElementById("level-display");
const scoreDisplay = document.getElementById("score-display");
const goalDisplay = document.getElementById("goal-display");
const timeDisplay = document.getElementById("time-display");
const instructionText = document.getElementById("instruction-text");
const targetBadge = document.getElementById("target-badge");
const guideTip = document.getElementById("guide-tip");
const feedbackMsg = document.getElementById("feedback-msg");
const restartBtn = document.getElementById("restart-btn");

const gameModal = document.getElementById("game-modal");
const modalEmoji = document.getElementById("modal-emoji");
const modalTitle = document.getElementById("modal-title");
const modalText = document.getElementById("modal-text");
const modalBtn = document.getElementById("modal-btn");

function startLevel(idx) {
    clearInterval(popTimer);
    clearInterval(countdownTimer);

    currentLevelIdx = idx;
    const cfg = levels[idx];
    score = 0;
    timeLeft = cfg.time;
    gameActive = true;

    levelDisplay.textContent = cfg.level;
    scoreDisplay.textContent = score;
    goalDisplay.textContent = cfg.goal;
    timeDisplay.textContent = timeLeft;
    instructionText.textContent = cfg.instruction;
    targetBadge.textContent = cfg.targetCategory;
    targetBadge.style.backgroundColor = cfg.badgeColor;
    guideTip.textContent = cfg.tip;
    feedbackMsg.textContent = `¡Busca y atrapa 10 comandos de ${cfg.targetCategory}! 🐍`;
    gameModal.classList.add("hidden");

    holes.forEach(h => {
        h.classList.remove("active");
        h.dataset.type = "";
    });

    popTimer = setInterval(spawnBlock, cfg.speed);
    countdownTimer = setInterval(() => {
        timeLeft--;
        timeDisplay.textContent = timeLeft;
        if (timeLeft <= 0) {
            endLevel(false);
        }
    }, 1000);

    spawnBlock();
}

function spawnBlock() {
    if (!gameActive) return;

    holes.forEach(h => {
        h.classList.remove("active");
        h.dataset.type = "";
    });

    let randomIdx;
    do {
        randomIdx = Math.floor(Math.random() * holes.length);
    } while (randomIdx === lastHoleIdx);
    lastHoleIdx = randomIdx;

    const hole = holes[randomIdx];
    const blockEl = hole.querySelector(".block-item");
    const cfg = levels[currentLevelIdx];

    const isGood = Math.random() < cfg.goodChance;
    if (isGood) {
        const chosen = cfg.goodBlocks[Math.floor(Math.random() * cfg.goodBlocks.length)];
        blockEl.textContent = chosen.text;
        blockEl.style.backgroundColor = chosen.color;
        hole.dataset.type = "good";
    } else {
        const chosen = cfg.badBlocks[Math.floor(Math.random() * cfg.badBlocks.length)];
        blockEl.textContent = chosen.text;
        blockEl.style.backgroundColor = chosen.color;
        hole.dataset.type = "bad";
    }

    blockEl.classList.remove("hit-pop");
    hole.classList.add("active");
}

function handleHit(hole) {
    if (!gameActive || !hole.classList.contains("active")) return;

    const cfg = levels[currentLevelIdx];
    const type = hole.dataset.type;
    const blockEl = hole.querySelector(".block-item");

    if (type === "bad") {
        score = Math.max(0, score - 1);
        scoreDisplay.textContent = score;
        feedbackMsg.textContent = `❌ ¡Ese comando no es de ${cfg.targetCategory}! (-1 punto)`;
        hole.classList.remove("active");
        hole.dataset.type = "";
        return;
    }

    if (type === "good") {
        score++;
        scoreDisplay.textContent = score;
        feedbackMsg.textContent = `✅ ¡Excelente! Comando de ${cfg.targetCategory} atrapado.`;

        blockEl.classList.add("hit-pop");
        hole.dataset.type = "";
        setTimeout(() => hole.classList.remove("active"), 200);

        if (score >= cfg.goal) {
            endLevel(true);
        }
    }
}

holes.forEach(hole => {
    const blockEl = hole.querySelector(".block-item");
    blockEl.addEventListener("click", () => handleHit(hole));
});

function endLevel(won) {
    gameActive = false;
    clearInterval(popTimer);
    clearInterval(countdownTimer);

    if (won) {
        if (currentLevelIdx < levels.length - 1) {
            modalEmoji.textContent = "🐍🎉💻";
            modalTitle.textContent = `¡Nivel ${currentLevelIdx + 1} Superado!`;
            modalText.textContent = `¡Dominas los comandos de ${levels[currentLevelIdx].targetCategory}!`;
            modalBtn.textContent = "Siguiente Nivel ➔";
            modalBtn.onclick = () => startLevel(currentLevelIdx + 1);
        } else {
            modalEmoji.textContent = "🏆🐍🚀";
            modalTitle.textContent = "¡Maestro de Python!";
            modalText.textContent = "¡Completaste Python Básico, Turtle y Pygame con éxito!";
            modalBtn.textContent = "🔄 Jugar desde el Nivel 1";
            modalBtn.onclick = () => startLevel(0);
        }
    } else {
        modalEmoji.textContent = "⏱️🐍";
        modalTitle.textContent = "¡Se acabó el tiempo!";
        modalText.textContent = "No te preocupes, inténtalo de nuevo.";
        modalBtn.textContent = "🔄 Reintentar Nivel";
        modalBtn.onclick = () => startLevel(currentLevelIdx);
    }

    gameModal.classList.remove("hidden");
}

restartBtn.addEventListener("click", () => startLevel(currentLevelIdx));

startLevel(0);
