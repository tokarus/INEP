// First King - Game Logic

const gameState = {
    era: "Stone Age",
    resources: {
        food: 100,
        wood: 100,
        stone: 50
    },
    goddesses: [
        "Jan Aria Mercy Light",
        "Feb Vex Chaos",
        "Mar Mora War Fire",
        "Apr Sylva Nature Earth",
        "May Nera Water",
        "Jun Sol Sun Fire",
        "Jul Luna Moon Shadow",
        "Aug Terra Stone Earth",
        "Sep Zeph Wind Air",
        "Oct Umbra Death Void",
        "Nov Vita Life Healing",
        "Dec Chrona Time Fate"
    ],
    skills: [
        { name: "Beast Tongue", boon: "glitch" },
        { name: "Infinite Storage", boon: "glitch" },
        { name: "Frail Body", boon: "glitch" },
        { name: "Blood Harvest", boon: "glitch" },
        { name: "Eternal Flame", boon: "glitch" },
        { name: "Whisper of Stone", boon: "glitch" },
        { name: "Tide Call", boon: "glitch" },
        { name: "Wind Step", boon: "glitch" },
        { name: "Sun Forge", boon: "glitch" },
        { name: "Moon Veil", boon: "glitch" },
        { name: "Grave Pact", boon: "glitch" },
        { name: "Life Bloom", boon: "glitch" },
        { name: "Time Slip", boon: "glitch" },
        { name: "Storm Heart", boon: "glitch" },
        { name: "Iron Skin", boon: "glitch" },
        { name: "Soul Harvest", boon: "glitch" },
        { name: "Ember Mind", boon: "glitch" },
        { name: "Frost Vein", boon: "glitch" },
        { name: "Thorn Skin", boon: "glitch" },
        { name: "Echo Voice", boon: "glitch" },
        { name: "Void Pocket", boon: "glitch" },
        { name: "Star Sight", boon: "glitch" },
        { name: "Chain Lightning", boon: "glitch" },
        { name: "Root Mind", boon: "glitch" }
    ],
    seed: Math.floor(Math.random() * 10000),
    cells: [
        { size: 1, trait: null, food: 10, x: 640, y: 360 }
    ],
    foodPellets: [
        { x: Math.floor(Math.random() * 1200), y: Math.floor(Math.random() * 700) },
        { x: Math.floor(Math.random() * 1200), y: Math.floor(Math.random() * 700) },
        { x: Math.floor(Math.random() * 1200), y: Math.floor(Math.random() * 700) },
        { x: Math.floor(Math.random() * 1200), y: Math.floor(Math.random() * 700) },
        { x: Math.floor(Math.random() * 1200), y: Math.floor(Math.random() * 700) },
        { x: Math.floor(Math.random() * 1200), y: Math.floor(Math.random() * 700) },
        { x: Math.floor(Math.random() * 1200), y: Math.floor(Math.random() * 700) },
        { x: Math.floor(Math.random() * 1200), y: Math.floor(Math.random() * 700) },
        { x: Math.floor(Math.random() * 1200), y: Math.floor(Math.random() * 700) },
        { x: Math.floor(Math.random() * 1200), y: Math.floor(Math.random() * 700) }
    ]
    },
    parasite: {
        host: null,
        armor: 0,
        food: 0,
        population: 0
    },
    timer: 0,
    xp: 0,
    level: 1,
    mode: "Cell",
    diabloLevel: 1,
    diabloXP: 0,
    stages: ["Cell", "Tardigrade", "Trilobite", "Goth Luna"],
    branches: ["Germ", "Virus", "Parasite", "Bug", "Tardigrade", "Trilobite", "Goth Luna"],
    stageIndex: 0,
    upgradePoints: 0,
    lunaSprite: { src: "F:/epicprojs/nep/imgcache/goth_luna_spritesheet_full_cutout.png", type: "Image" },
    lunaLoaded: false,
    stageStats: {
        tardigrade: { speed: 2, armor: 5 },
        trilobite: { speed: 4, armor: 10 },
        luna: { speed: 8, armor: 20 }
    },
    enemy: [],
    waveTimer: null,
    xpGems: [],
    loot: []
};

// Step 5: If stage reaches Tribal or later, switch to Diablo mode
function checkDiabloMode() {
    const stage = gameState.stage || "";
    const tribalStages = ["Tribal", "Feudal", "Industrial", "Information", "Space"];
    const tribalIndex = tribalStages.indexOf(stage);
    if (tribalIndex > -1 && tribalIndex >= 0) {
        if (gameState.mode !== "Diablo") {
            gameState.mode = "Diablo";
            console.log("Stage", stage, "- switching to Diablo mode!");
        }
    } else if (!tribalStages.includes(stage)) {
        // Before Tribal stages, stay in Cell mode
        if (gameState.mode === "Diablo") {
            gameState.mode = "Cell";
            console.log("Not yet Tribal - back to Cell mode");
        }
    }
}

// Step 6: Stage progression
function nextStage() {
    if (gameState.stageIndex < gameState.stages.length - 1) {
        gameState.stageIndex += 1;
        chooseBranch(gameState.stages[gameState.stageIndex]);
        console.log("Next stage:", gameState.stages[gameState.stageIndex]);
    } else {
        console.log("Already at max stage:", gameState.stages[gameState.stages.length - 1]);
    }
}

function chooseBranch(branchName) {
    if (branchName && typeof branchName === "string") {
        gameState.stage = branchName;
        console.log("Chose branch:", branchName);
        checkDiabloMode();
    } else {
        console.log("chooseBranch requires a branch name string");
    }
}

// Step 7: Upgrade points
function addPoints() {
    const pointsToAdd = (gameState.stageIndex || 0) + 1;
    const amount = pointsToAdd * 1000;
    gameState.upgradePoints = (gameState.upgradePoints || 0) + amount;
    console.log("addPoints: added", amount, "(stage", (gameState.stageIndex || 0) + 1, "× 1000). Total:", gameState.upgradePoints);
}

function spendPoint() {
    if ((gameState.upgradePoints || 0) > 0) {
        gameState.upgradePoints -= 1;
        console.log("spendPoint: -1. Remaining upgrade points:", gameState.upgradePoints);
        return true;
    }
    console.log("spendPoint: no points available (have", gameState.upgradePoints, ")");
    return false;
}

// Step 9: Cluster generation
function newCluster() {
    const types = ["planet", "planetoid", "asteroid", "moon"];
    const stars = [];
    for (let i = 0; i < 5; i++) {
        stars.push({
            type: types[Math.floor(Math.random() * types.length)],
            x: Math.floor(Math.random() * 1200),
            y: Math.floor(Math.random() * 700),
            size: Math.floor(Math.random() * 3) + 1
        });
    }
    return stars;
}

function rollStart() {
    const era = gameState.era;
    const resources = gameState.resources;
    const goddesses = gameState.goddesses;
    const skills = gameState.skills;
    const seed = gameState.seed;

    console.log(`Seed: ${seed}`);
    console.log(`Era: ${era}`);
    console.log(`Resources: ${resources.food} food, ${resources.wood} wood, ${resources.stone} stone`);
    console.log(`Goddesses: ${goddesses.join(', ')}`);
    console.log(`Skills: ${skills.join(', ')}`);

    const randomPick = Math.floor(Math.random() * 3);
    return {
        pick: randomPick,
        era,
        resources,
        goddesses,
        skills
    };
}

function buildLoreSeed() {
    const seed = gameState.seed;
    const goddess = gameState.goddesses[Math.floor(Math.random() * gameState.goddesses.length)];
    const era = gameState.era;
    const kingdomName = "Kingdom of " + goddess.split(" ")[0];
    const allies = ["village elder", "forest druid", "stone keeper"];
    const enemies = ["wild beasts", "rival tribe", "shadow cult"];
    const questFlags = {
        firstBlood: false,
        firstAlliance: false,
        ancientRuins: false,
        goddessWhisper: false
    };
    return { seed, goddess, era, kingdomName, allies, enemies, questFlags };
}

// Step 10: World seed and scope
function buildWorldSeed() {
    const seed = gameState.seed;
    const goddess = gameState.goddesses[Math.floor(Math.random() * gameState.goddesses.length)];
    const era = gameState.era;
    const explored = Math.floor(Math.random() * 2000);
    const map = Math.floor(Math.random() * 100);
    const h = Math.floor(Math.random() * 50);
    const values = {
        terrain: Math.floor(Math.random() * 10),
        resources: Math.floor(Math.random() * 20),
        culture: Math.floor(Math.random() * 15)
    };
    return { seed, goddess, era, explored, map, h, values };
}

function getScope() {
    const explored = gameState.explored || 0;
    const era = gameState.era;
    if (explored < 100) {
        return "POI";
    }
    if (explored > 1000 && era === "Space") {
        return "Planet";
    }
    return "Region";
}

// Step 9: Cluster generation
function controlHost(hostType) {
    if (!gameState.parasite.host || gameState.parasite.host === "none") {
        gameState.parasite.host = hostType;
        console.log("Parasite attached to host:", hostType);
        return true;
    }
    console.log("Parasite already attached to:", gameState.parasite.host);
    return false;
}

function dismantleHost() {
    if (gameState.parasite.host && gameState.parasite.host !== "none") {
        gameState.parasite.armor += 10;
        gameState.parasite.food += 50;
        gameState.parasite.host = "none";
        console.log("Host dismantled! +10 armor, +50 food. Armor now:", gameState.parasite.armor, "Food:", gameState.parasite.food);
        return true;
    }
    console.log("No host to dismantle (current:", gameState.parasite.host, ")");
    return false;
}

window.controlHost = controlHost;
window.dismantleHost = dismantleHost;

// Expose to window for canvas/HTML interaction
window.gameState = gameState;
window.rollStart = rollStart;
window.buildLoreSeed = buildLoreSeed;
window.evolveCell = evolveCell;
window.addXP = addXP;
window.autoAttack = autoAttack;
window.onLevelUp = onLevelUp;
window.drawStage = drawStage;
window.spendStat = spendStat;
window.createUpgradeUI = createUpgradeUI;
window.saveOnDeath = saveOnDeath;

// Step 2: XP and auto-attack
function addXP(amount) {
    gameState.xp += amount;
    console.log("XP gained:", amount, "Total XP:", gameState.xp, "Level:", gameState.level);

    if (gameState.xp > 100) {
        const newLevel = Math.floor(gameState.xp / 100) + 1;
        if (newLevel > gameState.level) {
            gameState.level = newLevel;
            console.log("LEVEL UP! Now level", gameState.level);
        }
    }
}

function autoAttack() {
    const cell = gameState.cells[0];
    if (!cell) return;

    const r = (8 + cell.size * 3) + 4;
    let nearest = null;
    let nearestDist = Infinity;

    for (const p of gameState.foodPellets) {
        const dx = cell.x - p.x;
        const dy = cell.y - p.y;
        const dist = dx * dx + dy * dy;
        if (dist < r * r && dist < nearestDist) {
            nearestDist = dist;
            nearest = p;
        }
    }

    if (nearest) {
        nearest.x += 20;
        nearest.y += 20;
        console.log("Auto-attack! Hit pellet at", nearest.x, nearest.y);
    } else {
        console.log("No pellet in range to attack");
    }
}

// Step 3: Level-up choice
function onLevelUp() {
    console.log("=== LEVEL UP! Choose: ===");
    console.log("  Evolve Now → calls nextStage()");
    console.log("  Grind More → adds 500 points, continue");

    const choice = prompt("Enter 'Evolve Now' or 'Grind More':");
    if (choice && choice.toLowerCase().includes("evolve")) {
        if (typeof nextStage === "function") {
            nextStage();
        } else {
            console.error("nextStage not yet defined!");
        }
    } else if (choice && choice.toLowerCase().includes("grind")) {
        const points = 500;
        // Add points to a temporary counter; Step 7 will wire this to upgradePoints
        (gameState.upgradePoints || 0) += points;
        gameState.upgradePoints = gameState.upgradePoints || 0;
        gameState.upgradePoints += points;
        console.log("Grind More: +500 points. Total upgrade points:", gameState.upgradePoints);
    } else {
        console.log("Choice cancelled. No action taken.");
    }
}

// Step 4: Death save
function saveOnDeath() {
    try {
        if (typeof localStorage !== "undefined") {
            localStorage.setItem("nepSave", JSON.stringify(gameState));
            console.log("State saved to localStorage key 'nepSave'");
            // Show "Saved" message
            let savedMsg = document.getElementById("savedMsg");
            if (!savedMsg) {
                savedMsg = document.createElement("div");
                savedMsg.id = "savedMsg";
                savedMsg.style.cssText = "position:fixed;top:10px;right:10px;background:#222;border:1px solid #444;padding:6px 10px;border-radius:6px;font-family:monospace;font-size:12px;z-index:100;";
                document.body.appendChild(savedMsg);
            }
            savedMsg.textContent = "Saved";
            savedMsg.style.color = "#4f4";
            setTimeout(() => { savedMsg.textContent = ""; savedMsg.style.color = ""; }, 2000);
        } else {
            console.warn("localStorage not available (server mode?)");
        }
    } catch (err) {
        console.error("saveOnDeath failed:", err.message);
    }
}

function onCellDeath(cellIndex) {
    const cell = gameState.cells[cellIndex];
    if (!cell) return console.error("No cell at index", cellIndex);

    saveOnDeath();
    cell.food = 10;
    console.log("Cell", cellIndex, "died. Food reset to 10 (was", cell.food, ")");
    return cell;
}

function evolveCell(cellIndex) {
    const cell = gameState.cells[cellIndex];
    if (!cell) return console.error("No cell at index", cellIndex);

    // Grow size
    cell.size += 1;

    // Pick a new trait from skills list
    const picked = gameState.skills[Math.floor(Math.random() * gameState.skills.length)];
    cell.trait = picked.name;
    cell.traitBoon = picked.boon;

    // Food cost for evolution
    cell.food = (cell.size * 5) + 5;

    console.log("Cell evolved:", cell);
    return cell;
}

function drawCell(ctx, cell) {
    const cx = cell.x || 640;
    const cy = cell.y || 360;
    const r = 8 + cell.size * 3;

    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = cell.trait ? "#88ccff" : "#4caf50";
    ctx.fill();
    ctx.strokeStyle = "#333";
    ctx.lineWidth = 1;
    ctx.stroke();

    // Draw food label
    ctx.fillStyle = "#fff";
    ctx.font = "10px monospace";
    ctx.textAlign = "center";
    ctx.fillText(cell.food, cx, cy + r + 4);
    ctx.textAlign = "start";
}

function drawPellets(ctx, pellets) {
    ctx.fillStyle = "#f4a460";
    for (const p of pellets) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
        ctx.fill();
    }
}

// Draw stage-specific creature based on stageIndex
function drawStage(ctx) {
    const cx = 640;
    const cy = 360;
    const si = gameState.stageIndex || 0;

    if (si === 0) {
        // Cell circle
        ctx.beginPath();
        ctx.arc(cx, cy, 15, 0, Math.PI * 2);
        ctx.fillStyle = "#4caf50";
        ctx.fill();
        ctx.strokeStyle = "#333";
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.lineWidth = 1;
    } else if (si === 1) {
        // Tardigrade - 8 legs
        ctx.fillStyle = "#88ccff";
        ctx.beginPath();
        ctx.ellipse(cx, cy, 20, 14, 0, 0, Math.PI * 2);
        ctx.fill();
        // 8 legs
        for (let i = 0; i < 8; i++) {
            const angle = (i * Math.PI) / 4 - Math.PI / 4;
            const lx = cx + Math.cos(angle) * 22;
            const ly = cy + Math.sin(angle) * 16;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(lx, ly);
            ctx.strokeStyle = "#66aaff";
            ctx.lineWidth = 3;
            ctx.stroke();
            ctx.lineWidth = 1;
        }
    } else if (si === 2) {
        // Trilobite - oval with segments
        ctx.fillStyle = "#a0a0ff";
        ctx.beginPath();
        ctx.ellipse(cx, cy, 30, 16, 0, 0, Math.PI * 2);
        ctx.fill();
        // Segments
        ctx.strokeStyle = "#666";
        ctx.lineWidth = 1;
        for (let i = -2; i <= 2; i++) {
            ctx.beginPath();
            ctx.arc(cx + i * 8, cy, 8, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.lineWidth = 1;
    } else if (si === 3) {
        // Luna sprite image
        const sprite = gameState.lunaSprite;
        if (sprite && sprite.src && lunaLoaded) {
            const img = new Image();
            img.src = sprite.src;
            if (img.complete && img.naturalWidth > 0) {
                ctx.drawImage(img, cx - 60, cy - 60, 120, 120);
            } else {
                ctx.fillStyle = "#ccc";
                ctx.fillRect(cx - 60, cy - 60, 120, 120);
                ctx.fillStyle = "#fff";
                ctx.font = "12px monospace";
                ctx.textAlign = "center";
                ctx.fillText("loading...", cx, cy + 6);
                ctx.textAlign = "start";
            }
        } else {
            ctx.fillStyle = "#aaa";
            ctx.fillRect(cx - 60, cy - 60, 120, 120);
            ctx.fillStyle = "#fff";
            ctx.font = "12px monospace";
            ctx.textAlign = "center";
            ctx.fillText("no sprite", cx, cy + 6);
            ctx.textAlign = "start";
        }
    }
}

function eatCheck(cell, pellets) {
    const r = (8 + cell.size * 3) + 4;
    for (let i = 0; i < pellets.length; i++) {
        const dx = cell.x - pellets[i].x;
        const dy = cell.y - pellets[i].y;
        if (dx * dx + dy * dy < r * r) {
            pellets.splice(i, 1);
            cell.food += 5;
            console.log("Ate pellet! food =", cell.food);
            // Drop XP gem
            gameState.xpGems.push({ x: cell.x, y: cell.y });
            if (cell.food > 20 && typeof evolveCell === "function") {
                evolveCell(0);
            }
            return true;
        }
    }
    return false;
}

function initCellDrawing() {
    try {
        const canvas = document.getElementById("game");
        if (!canvas) throw new Error("Canvas #game not found");
        const ctx = canvas.getContext("2d");
        if (!ctx) throw new Error("Canvas context not available");

        // Clear before initial draw
        ctx.clearRect(0, 0, 1280, 720);
        const cell = gameState.cells[0];
        if (!cell) throw new Error("No cell in gameState.cells");
        drawCell(ctx, cell);
        drawPellets(ctx, gameState.foodPellets);

        // Arrow key movement with eat check
        let moveStep = 10;
        document.addEventListener("keydown", (e) => {
            const cell = gameState.cells[0];
            if (!cell) return;

            if (e.key === "ArrowUp") {
                e.preventDefault();
                cell.y -= moveStep;
            }
            else if (e.key === "ArrowDown") {
                e.preventDefault();
                cell.y += moveStep;
            }
            else if (e.key === "ArrowLeft") {
                e.preventDefault();
                cell.x -= moveStep;
            }
            else if (e.key === "ArrowRight") {
                e.preventDefault();
                cell.x += moveStep;
            }

            // Clear then draw once: pellets, then cell
            ctx.clearRect(0, 0, 1280, 720);
            if (eatCheck(cell, gameState.foodPellets)) {
                drawPellets(ctx, gameState.foodPellets);
            }
            drawCell(ctx, cell);
        });

        // Step 7: Diablo click move - if mode is Diablo, click moves cell to click position
        canvas.addEventListener("click", (e) => {
            const cell = gameState.cells[0];
            if (!cell || gameState.mode !== "Diablo") return;
            const rect = canvas.getBoundingClientRect();
            const clickX = Math.round(e.clientX - rect.left);
            const clickY = Math.round(e.clientY - rect.top);
            cell.x = clickX;
            cell.y = clickY;
            console.log("Diablo click move! Cell moved to", clickX, clickY);
            // Redraw
            ctx.clearRect(0, 0, 1280, 720);
            drawPellets(ctx, gameState.foodPellets);
            drawCell(ctx, cell);
        });

        console.log("Cell drawing initialized, cell at", cell.x, cell.y);
    } catch (err) {
        console.error("initCellDrawing failed:", err.message);
    }
}

// Run drawing init when game.js loads
if (typeof document !== "undefined") {
    initCellDrawing();
    // Pellet respawn: when foodPellets < 10, add one every 2 seconds
    let pelletRespawnTimer = null;
    function respawnPellets() {
        if (gameState.foodPellets && gameState.foodPellets.length < 10) {
            gameState.foodPellets.push({
                x: Math.floor(Math.random() * 1200),
                y: Math.floor(Math.random() * 700)
            });
            console.log("Respawned pellet, now", gameState.foodPellets.length, "pellets");
            // Redraw the new pellet
            const canvas = document.getElementById("game");
            const ctx = canvas.getContext("2d");
            ctx.clearRect(0, 0, 1280, 720);
            drawPellets(ctx, gameState.foodPellets);
            drawCell(ctx, gameState.cells[0]);
        } else if (gameState.foodPellets && gameState.foodPellets.length === 10) {
            // Full, stop timer
            if (pelletRespawnTimer) {
                clearInterval(pelletRespawnTimer);
                pelletRespawnTimer = null;
            }
        }
    }
    pelletRespawnTimer = setInterval(respawnPellets, 2000);

// Create upgrade UI when DOM ready
if (typeof document !== "undefined") {
    setTimeout(createUpgradeUI, 100);
}

// Step 3: Upgrade UI
function createUpgradeUI() {
    let hud = document.getElementById("upgradeHud");
    if (hud) return; // already created
    hud = document.createElement("div");
    hud.id = "upgradeHud";
    hud.style.cssText = "position:fixed;bottom:10px;left:10px;background:#222;border:1px solid #444;padding:6px 10px;border-radius:6px;font-family:monospace;font-size:12px;";
    hud.innerHTML = "<strong>Upgrades</strong><br>" +
        `<button id="btnSpeed" onclick="window.spendStat('speed')">Speed +1</button> ` +
        `<button id="btnArmor" onclick="window.spendStat('armor')">Armor +1</button> ` +
        `<button id="btnMouth" onclick="window.spendStat('mouth')">Mouth +1</button> ` +
        `<button id="btnEyes" onclick="window.spendStat('eyes')">Eyes +1</button> ` +
        `<button id="btnLegs" onclick="window.spendStat('legs')">Legs +1</button>`;
    document.body.appendChild(hud);

    // HUD update timer
    if (gameState.hudTimer) clearInterval(gameState.hudTimer);
    gameState.hudTimer = setInterval(updateHUD, 1000);
    updateHUD();
}

function updateHUD() {
    const hud = document.getElementById("upgradeHud");
    if (!hud) return;
    const cell = gameState.cells[0];
    const stats = gameState.cellStats || {};
    hud.innerHTML = `<strong>HUD</strong> T:${gameState.timer} XP:${gameState.xp} Lvl:${gameState.level} UP:${gameState.upgradePoints} Stg:${gameState.stageIndex} Mde:${gameState.mode}<br>` +
        `<strong>Cell</strong> Food:${cell ? cell.food : '-'} Speed:${stats.speed||0} Armor:${stats.armor||0}<br>` +
        `<button id="btnSave" onclick="window.saveOnDeath()">Save</button> ` +
        `<button id="btnSpeed" onclick="window.spendStat('speed')">Speed +1</button> ` +
        `<button id="btnArmor" onclick="window.spendStat('armor')">Armor +1</button> ` +
        `<button id="btnMouth" onclick="window.spendStat('mouth')">Mouth +1</button> ` +
        `<button id="btnEyes" onclick="window.spendStat('eyes')">Eyes +1</button> ` +
        `<button id="btnLegs" onclick="window.spendStat('legs')">Legs +1</button>`;
}

function spendStat(stat) {
    if (gameState.upgradePoints < 1) {
        console.log("No upgrade points available!");
        return;
    }
    gameState.upgradePoints -= 1;
    const stats = { speed: 0, armor: 0, mouth: 0, eyes: 0, legs: 0 };
    stats[stat] += 1;
    console.log("spendStat:", stat, "+1 →", stats[stat], "(remaining upgrade points:", gameState.upgradePoints, ")");
    // Store cell stats
    if (!gameState.cellStats) gameState.cellStats = {};
    gameState.cellStats[stat] = stats[stat];
    // Update HUD display
    const hud = document.getElementById("upgradeHud");
    if (hud) {
        hud.innerHTML = "<strong>Upgrades</strong><br>" +
            `<button id="btnSpeed" onclick="window.spendStat('speed')">Speed +1</button> ` +
            `<button id="btnArmor" onclick="window.spendStat('armor')">Armor +1</button> ` +
            `<button id="btnMouth" onclick="window.spendStat('mouth')">Mouth +1</button> ` +
            `<button id="btnEyes" onclick="window.spendStat('eyes')">Eyes +1</button> ` +
            `<button id="btnLegs" onclick="window.spendStat('legs')">Legs +1</button><br>` +
            `Speed: ${stats.speed} Armor: ${stats.armor} Mouth: ${stats.mouth} Eyes: ${stats.eyes} Legs: ${stats.legs}`;
    }
}

// Step 4: Wave spawner - spawn germ enemy every 10 seconds
function spawnGermEnemy() {
    const edge = Math.floor(Math.random() * 4);
    let ex, ey;
    if (edge === 0) { ex = Math.floor(Math.random() * 1200); ey = Math.floor(Math.random() * 60); }
    else if (edge === 1) { ex = Math.floor(1200 + Math.random() * 60); ey = Math.floor(Math.random() * 700); }
    else if (edge === 2) { ex = Math.floor(Math.random() * 1200); ey = Math.floor(700 + Math.random() * 60); }
    else { ex = Math.floor(Math.random() * 60); ey = Math.floor(Math.random() * 700); }
    gameState.enemy.push({ x: ex, y: ey, speed: 1.5, size: 8, type: "germ" });
    console.log("Spawned germ enemy at", ex, ey);
}

// Splash screen functions - NEP title screen
function splashReincarnate() {
    console.log("REINCARNATE: starting new random run");
    // Reset game state to initial values
    gameState.seed = Math.floor(Math.random() * 10000);
    gameState.cells = [{ size: 1, trait: null, food: 10, x: 640, y: 360 }];
    gameState.xp = 0;
    gameState.level = 1;
    gameState.upgradePoints = 0;
    gameState.stageIndex = 0;
    gameState.stage = "";
    gameState.mode = "Cell";
    gameState.enemy = [];
    gameState.xpGems = [];
    gameState.loot = [];
    gameState.timer = 0;
    // Respawn pellets
    gameState.foodPellets = [
        { x: Math.floor(Math.random() * 1200), y: Math.floor(Math.random() * 700) },
        { x: Math.floor(Math.random() * 1200), y: Math.floor(Math.random() * 700) },
        { x: Math.floor(Math.random() * 1200), y: Math.floor(Math.random() * 700) },
        { x: Math.floor(Math.random() * 1200), y: Math.floor(Math.random() * 700) },
        { x: Math.floor(Math.random() * 1200), y: Math.floor(Math.random() * 700) },
        { x: Math.floor(Math.random() * 1200), y: Math.floor(Math.random() * 700) },
        { x: Math.floor(Math.random() * 1200), y: Math.floor(Math.random() * 700) },
        { x: Math.floor(Math.random() * 1200), y: Math.floor(Math.random() * 700) },
        { x: Math.floor(Math.random() * 1200), y: Math.floor(Math.random() * 700) },
        { x: Math.floor(Math.random() * 1200), y: Math.floor(Math.random() * 700) }
    ];
    // Pick random goddess and skill for this run
    const goddess = gameState.goddesses[Math.floor(Math.random() * gameState.goddesses.length)];
    const skill = gameState.skills[Math.floor(Math.random() * gameState.skills.length)];
    console.log("REINCARNATE: goddess =", goddess, "skill =", skill.name, skill.boon);
    // Show in systemWindow
    const sysWindow = document.getElementById("systemWindow");
    if (sysWindow) {
        sysWindow.innerHTML = `<strong>Goddess</strong> ${goddess} — <strong>Skill</strong> ${skill.name} (${skill.boon}) <em>glitch</em>`;
        sysWindow.style.color = "#4f4";
        setTimeout(() => { sysWindow.innerHTML = ""; sysWindow.style.color = ""; }, 5000);
    }
    // Hide splash screen
    const splash = document.getElementById("splashScreen");
    if (splash) splash.style.display = "none";
    // Redraw
    const canvas = document.getElementById("game");
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, 1280, 720);
    drawPellets(ctx, gameState.foodPellets);
    drawCell(ctx, gameState.cells[0]);
    console.log("REINCARNATE complete - new run started");
}

function splashContinue() {
    console.log("CONTINUE: loading nepSave from localStorage");
    try {
        const saved = localStorage.getItem("nepSave");
        if (saved) {
            const savedState = JSON.parse(saved);
            // Merge saved state with current gameState
            Object.assign(gameState, savedState);
            console.log("CONTINUE: saved state loaded, now =", gameState);
            // Hide splash screen
            const splash = document.getElementById("splashScreen");
            if (splash) splash.style.display = "none";
        } else {
            console.log("CONTINUE: no save found, starting new run instead");
            splashReincarnate();
        }
    } catch (err) {
        console.error("CONTINUE: failed to load save:", err.message);
        console.log("Starting new run instead");
        splashReincarnate();
    }
}

function splashNewWorld() {
    console.log("NEW WORLD: calling newCluster and buildWorldSeed");
    const cluster = newCluster();
    const worldSeed = buildWorldSeed();
    console.log("NEW WORLD: cluster =", cluster, "worldSeed =", worldSeed);
    // Hide splash screen
    const splash = document.getElementById("splashScreen");
    if (splash) splash.style.display = "none";
    console.log("NEW WORLD complete - world seed applied");
}

window.splashReincarnate = splashReincarnate;
window.splashContinue = splashContinue;
window.splashNewWorld = splashNewWorld;

// Wire up splash buttons
const btnReincarnate = document.getElementById("btnReincarnate");
const btnContinue = document.getElementById("btnContinue");
const btnNewWorld = document.getElementById("btnNewWorld");
if (btnReincarnate) btnReincarnate.addEventListener("click", splashReincarnate);
if (btnContinue) btnContinue.addEventListener("click", splashContinue);
if (btnNewWorld) btnNewWorld.addEventListener("click", splashNewWorld);

function updateEnemies() {
    const cell = gameState.cells[0];
    if (!cell) return false;
    for (let i = 0; i < gameState.enemy.length; i++) {
        const e = gameState.enemy[i];
        const dx = cell.x - e.x, dy = cell.y - e.y, dist = Math.sqrt(dx * dx + dy * dy);
        if (dist > 0) { e.x += (dx / dist) * e.speed; e.y += (dy / dist) * e.speed; }
        if (dist <= e.size + (8 + cell.size * 3)) {
            cell.food -= 10;
            console.log("Enemy collided! Cell food:", cell.food);
            // Drop loot on enemy death
            const lootFood = Math.floor(Math.random() * 5) + 1;
            const lootArmor = Math.floor(Math.random() * 3) + 1;
            gameState.loot.push({ x: e.x, y: e.y, food: lootFood, armor: lootArmor });
            if (cell.food < 0) {
                onCellDeath(0);
                return true;
            }
            return true;
        }
    }
    return false;
}

// Start wave spawner
if (typeof gameState !== "undefined" && typeof spawnGermEnemy === "function") {
    if (gameState.waveTimer) clearInterval(gameState.waveTimer);
    gameState.waveTimer = setInterval(spawnGermEnemy, 10000);
}

// Collision check every 500ms
if (typeof gameState !== "undefined" && typeof updateEnemies === "function") {
    if (gameState.collisionTimer) clearInterval(gameState.collisionTimer);
    gameState.collisionTimer = setInterval(() => {
        const collided = updateEnemies();
        if (collided) {
            console.log("Enemy collision handled, removing enemy");
            gameState.enemy = gameState.enemy.filter((_, i) => i !== 0);
        }
    }, 500);
}

// Step 6: XP gem collision check every 200ms
if (typeof gameState !== "undefined" && gameState.xpGems) {
    if (gameState.xpGemCheckTimer) clearInterval(gameState.xpGemCheckTimer);
    gameState.xpGemCheckTimer = setInterval(() => {
        const cell = gameState.cells[0];
        if (!cell) return;
        for (let i = 0; i < gameState.xpGems.length; i++) {
            const gem = gameState.xpGems[i];
            const dx = cell.x - gem.x, dy = cell.y - gem.y, dist = Math.sqrt(dx * dx + dy * dy);
            if (dist <= cell.size * 3 + 6) {
                console.log("Cell touched XP gem! Calling addXP(10).");
                addXP(10);
                gameState.xpGems.splice(i, 1);
                break;
            }
        }
    }, 200);
}

// Step 8: Loot collection check every 200ms
if (typeof gameState !== "undefined" && gameState.loot) {
    if (gameState.lootCheckTimer) clearInterval(gameState.lootCheckTimer);
    gameState.lootCheckTimer = setInterval(() => {
        const cell = gameState.cells[0];
        if (!cell) return;
        for (let i = 0; i < gameState.loot.length; i++) {
            const loot = gameState.loot[i];
            const dx = cell.x - loot.x, dy = cell.y - loot.y, dist = Math.sqrt(dx * dx + dy * dy);
            if (dist <= cell.size * 3 + loot.size || !loot.size) {
                console.log("Cell touched loot! Collecting +", loot.food, "food, +", loot.armor, "armor.");
                cell.food = (cell.food || 10) + loot.food;
                // Apply armor as cell stat
                if (!gameState.cellStats) gameState.cellStats = {};
                if (!gameState.cellStats.armor) gameState.cellStats.armor = 0;
                gameState.cellStats.armor += loot.armor;
                gameState.loot.splice(i, 1);
                // Redraw loot
                const canvas = document.getElementById("game");
                if (canvas) {
                    const ctx = canvas.getContext("2d");
                    ctx.clearRect(0, 0, 1280, 720);
                    drawPellets(ctx, gameState.foodPellets);
                    drawCell(ctx, cell);
                    // Draw loot indicator
                    ctx.fillStyle = "#ff8800";
                    ctx.font = "10px monospace";
                    ctx.textAlign = "center";
                    ctx.fillText("+LOOT+", loot.x, loot.y);
                    ctx.textAlign = "start";
                }
                break;
            }
        }
    }, 200);
}