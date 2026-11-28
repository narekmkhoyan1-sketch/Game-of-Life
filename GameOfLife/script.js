function maxGen(matrixSize, GrassCount, grassEaterCount, astroCount, bessieCount, bobetteCount, gourdyCount) {
    let matrix = []
    for (let i = 0; i < matrixSize; i++) {

        matrix.push([])
        for (let j = 0; j < matrixSize; j++) {
            matrix[i].push(0)
        }
    }

    for (let i = 0; i < GrassCount; i++) {
        let x = Math.floor(Math.random() * matrixSize)
        let y = Math.floor(Math.random() * matrixSize)

        if (matrix[y][x] == 0) {
            matrix[y][x] = 1
        }
    }
    for (let i = 0; i < grassEaterCount; i++) {
        let x = Math.floor(Math.random() * matrixSize)
        let y = Math.floor(Math.random() * matrixSize)

        if (matrix[y][x] == 0) {
            matrix[y][x] = 2
        }

    }
    for (let i = 0; i < astroCount; i++) {
        let x = Math.floor(Math.random() * matrixSize)
        let y = Math.floor(Math.random() * matrixSize)

        if (matrix[y][x] == 0) {
            matrix[y][x] = 3
        }
    }
    for (let i = 0; i < bessieCount; i++) {
        let x = Math.floor(Math.random() * matrixSize)
        let y = Math.floor(Math.random() * matrixSize)

        if (matrix[y][x] == 0) {
            matrix[y][x] = 4
        }
    }
    for (let i = 0; i < bobetteCount; i++) {
        let x = Math.floor(Math.random() * matrixSize)
        let y = Math.floor(Math.random() * matrixSize)

        if (matrix[y][x] == 0) {
            matrix[y][x] = 5
        }
    }
    for (let i = 0; i < gourdyCount; i++) {
        let x = Math.floor(Math.random() * matrixSize)
        let y = Math.floor(Math.random() * matrixSize)

        if (matrix[y][x] == 0) {
            matrix[y][x] = 6
        }
    }

    return matrix
}
let matrix = maxGen(20, 80, 15, 5, 3, 1, 1)
let side = 50
let grassArr = []
let grassEaterArr = []
let astroArr = []
let bessieArr = []
let bobetteArr = []
let gourdyArr = []
let speed = 10
let paused = false
let coins = 0
let level = 0
let sizes = [[20, 20], [26, 21], [32, 23], [38, 24], [43, 26], [48, 27]]
let prices = [30, 50, 80, 110, 140]
let gourdyEaten = 0
let toastTimer = null

function setup() {
    let gameCanvas = createCanvas(matrix[0].length * side, matrix.length * side)
    gameCanvas.parent("gameArea")
    frameRate(speed)
    for (let y = 0; y < matrix.length; y++) {
        for (let x = 0; x < matrix[y].length; x++) {
            if (matrix[y][x] == 1) {
                let grass = new Grass(x, y)
                grassArr.push(grass)
            } else if (matrix[y][x] == 2) {
                let grEat = new GrassEater(x, y)
                grassEaterArr.push(grEat)
            } else if (matrix[y][x] == 3) {
                let astro = new Astro(x, y)
                astroArr.push(astro)
            } else if (matrix[y][x] == 4) {
                let bessie = new Bessie(x, y)
                bessieArr.push(bessie)
            } else if (matrix[y][x] == 5) {
                let bobette = new Bobette(x, y)
                bobetteArr.push(bobette)
            } else if (matrix[y][x] == 6) {
                let gourdy = new Gourdy(x, y)
                gourdyArr.push(gourdy)
            }

        }
    }
}
function draw() {
    for (let y = 0; y < matrix.length; y++) {
        for (let x = 0; x < matrix[y].length; x++) {
            if (matrix[y][x] == 1) {
                fill("green")

            } else if (matrix[y][x] == 2) {
                fill("yellow")

            } else if (matrix[y][x] == 3) {
                fill("red")

            } else if (matrix[y][x] == 4) {
                fill("hotpink")

            } else if (matrix[y][x] == 5) {
                fill("purple")

            } else if (matrix[y][x] == 6) {
                fill("orange")

            } else {
                fill("gray")
            }
            rect(x * side, y * side, side, side)
        }
    }
    checkQuests()
    updateQuestList()
    if (paused) {
        return
    }
    for (let i in grassArr) {
        grassArr[i].mul()
    }
    for (let i in grassEaterArr) {
        grassEaterArr[i].eat()
    }
    for (let i in astroArr) {
        astroArr[i].eat()
    }
    for (let i in bessieArr) {
        bessieArr[i].eat()
    }
    for (let i in bobetteArr) {
        bobetteArr[i].move()
        bobetteArr[i].heal()
    }
    for (let i in gourdyArr) {
        gourdyArr[i].eat()
    }
    countTime()
}


function spawn(type) {
    let empty = []
    for (let y = 0; y < matrix.length; y++) {
        for (let x = 0; x < matrix[y].length; x++) {
            if (matrix[y][x] == 0) {
                empty.push([x, y])
            }
        }
    }
    let cell = random(empty)
    if (!cell) {
        return
    }
    let x = cell[0]
    let y = cell[1]
    matrix[y][x] = type
    if (type == 1) {
        grassArr.push(new Grass(x, y))
    } else if (type == 2) {
        grassEaterArr.push(new GrassEater(x, y))
    } else if (type == 3) {
        astroArr.push(new Astro(x, y))
    } else if (type == 4) {
        bessieArr.push(new Bessie(x, y))
    } else if (type == 5) {
        bobetteArr.push(new Bobette(x, y))
    } else if (type == 6) {
        gourdyArr.push(new Gourdy(x, y))
    }
}

function togglePause() {
    paused = !paused
    updateInfo()
    updateMusic()
}

function changeSpeed(n) {
    speed = speed + n
    if (speed < 2) {
        speed = 2
    }
    if (speed > 40) {
        speed = 40
    }
    frameRate(speed)
    updateInfo()
}

function updateInfo() {
    let text = paused ? "Դադար" : "Ընթանում է"
    document.getElementById("info").innerText = text + " | Արագություն: " + speed
}


function toggleGuide() {
    let guide = document.getElementById("guide")
    if (guide.style.display == "block") {
        guide.style.display = "none"
    } else {
        guide.style.display = "block"
    }
}


function keyPressed() {
    if (key >= '1' && key <= '6') {
        spawn(Number(key))
        return false
    } else if (key == ' ') {
        togglePause()
        return false
    } else if (key == '+' || key == '=') {
        changeSpeed(2)
        return false
    } else if (key == '-') {
        changeSpeed(-2)
        return false
    }
}


let allButtons = document.querySelectorAll("button")
for (let i = 0; i < allButtons.length; i++) {
    allButtons[i].addEventListener("mousedown", function (e) {
        e.preventDefault()
    })
}
updateInfo()


let music = document.getElementById("music")
let maxVolume = 0.5
let fadeTimer = null
music.volume = 0

function fadeTo(target) {
    clearInterval(fadeTimer)
    fadeTimer = setInterval(function () {
        if (music.volume < target) {
            music.volume = Math.min(music.volume + 0.05, target)
        } else {
            music.volume = Math.max(music.volume - 0.05, target)
        }
        if (music.volume == target) {
            clearInterval(fadeTimer)
            if (target == 0) {
                music.pause()
            }
        }
    }, 100)
}

function updateMusic() {
    if (paused) {
        fadeTo(0)
    } else {
        music.play().catch(function () { })
        fadeTo(maxVolume)
    }
}

function startMusic() {
    document.removeEventListener("mousedown", startMusic)
    document.removeEventListener("keydown", startMusic)
    updateMusic()
}
document.addEventListener("mousedown", startMusic)
document.addEventListener("keydown", startMusic)




function percent(count) {
    return Math.floor(count * 100 / (matrix.length * matrix[0].length))
}

function filledCells() {
    let count = 0
    for (let y = 0; y < matrix.length; y++) {
        for (let x = 0; x < matrix[y].length; x++) {
            if (matrix[y][x] != 0) {
                count++
            }
        }
    }
    return count
}

let quests = [
    { text: "Ունեցիր 15 Astro", target: 15, reward: 30, check: function() { return astroArr.length } },
    { text: "Ունեցիր 10 Bessie", target: 10, reward: 40, check: function() { return bessieArr.length } },
    { text: "Ունեցիր 40 խոտակեր", target: 40, reward: 30, check: function() { return grassEaterArr.length } },
    { text: "Խոտի ծով. խոտը զբաղեցնի դաշտի 45%-ը", target: 45, unit: "%", reward: 40, check: function() { return percent(grassArr.length) } },
    { text: "Լիքը դաշտ. դաշտի 75%-ը զբաղված լինի", target: 75, unit: "%", reward: 50, check: function() { return percent(filledCells()) } },
    { text: "Gourdy-ն ուտի 20 արարած", target: 20, reward: 40, check: function() { return gourdyEaten } },
    {
        text: "Էկոհամակարգ. միաժամանակ ունեցիր 120 խոտ, 25 խոտակեր, 8 Astro և 4 Bessie",
        target: 4,
        unit: " պայման",
        reward: 40,
        check: function() {
            let count = 0
            if (grassArr.length >= 120) { count++ }
            if (grassEaterArr.length >= 25) { count++ }
            if (astroArr.length >= 8) { count++ }
            if (bessieArr.length >= 4) { count++ }
            return count
        }
    },
    {
        text: "Գիշատիչների բուրգ. միաժամանակ ունեցիր 2 Gourdy, 6 Bessie և 12 Astro",
        target: 3,
        unit: " պայման",
        reward: 70,
        check: function() {
            let count = 0
            if (gourdyArr.length >= 2) { count++ }
            if (bessieArr.length >= 6) { count++ }
            if (astroArr.length >= 12) { count++ }
            return count
        }
    },
    {
        text: "Gourdy-ն ապրի 300 քայլ անընդմեջ",
        target: 300,
        unit: " քայլ",
        reward: 50,
        time: 0,
        hold: function() { return gourdyArr.length >= 1 },
        check: function() { return this.time }
    },
    {
        text: "Հավասարակշռություն. պահիր 20 խոտակեր, 6 Astro և 3 Bessie 250 քայլ անընդմեջ",
        target: 250,
        unit: " քայլ",
        reward: 60,
        time: 0,
        hold: function() { return grassEaterArr.length >= 20 && astroArr.length >= 6 && bessieArr.length >= 3 },
        check: function() { return this.time }
    }
]


quests.sort(function() {
    return Math.random() - 0.5
})

function toggleQuests() {
    let list = document.getElementById("questList")
    let layout = document.getElementById("layout")

    if (list.classList.contains("open")) {
        list.classList.remove("open")
        layout.classList.remove("questsOpen")
        paused = false
    } else {
        list.classList.add("open")
        layout.classList.add("questsOpen")
        paused = true
        updateShop()
        updateQuestList()
    }

    updateInfo()
    updateMusic()
}

function countTime() {
    for (let i in quests) {
        if (quests[i].hold && !quests[i].paid) {
            if (quests[i].hold()) {
                quests[i].time++
            } else {
                quests[i].time = 0
            }
        }
    }
}

function checkQuests() {
    for (let i in quests) {
        if (!quests[i].paid && quests[i].check() >= quests[i].target) {
            quests[i].paid = true
            coins += quests[i].reward
            updateCoins()
            showToast("Քվեստը կատարված է! +" + quests[i].reward + " 🪙")
        }
    }
}

function updateQuestList() {
    let html = ""

    for (let i = 0; i < quests.length; i++) {
        let progress = quests[i].check()
        let unit = quests[i].unit || ""

        if (quests[i].paid || progress > quests[i].target) {
            progress = quests[i].target
        }

        let done = progress >= quests[i].target
        html += '<div class="questItem">'
        html += '<div class="questName">' + (done ? "✅ " : "🎯 ") + quests[i].text + ' <span class="questReward">+' + quests[i].reward + ' 🪙</span></div>'
        html += '<input class="questRange" type="range" min="0" max="' + quests[i].target + '" value="' + progress + '" disabled>'
        html += '<div class="questCount">' + progress + ' / ' + quests[i].target + unit + (done ? ' — Կատարված է!' : '') + '</div>'
        html += '</div>'
    }

    document.getElementById("questItems").innerHTML = html
}

function updateCoins() {
    document.getElementById("coins").innerText = "🪙 " + coins
    updateShop()
}

function updateShop() {
    let btn = document.getElementById("growBtn")
    let size = sizes[level]
    document.getElementById("shopInfo").innerText = "Դաշտի չափը՝ " + size[0] + " × " + size[1]

    if (level >= sizes.length - 1) {
        btn.innerText = "Առավելագույն չափ (16:9)"
        btn.disabled = true
    } else {
        let next = sizes[level + 1]
        btn.innerText = "Մեծացնել՝ " + next[0] + " × " + next[1] + " (" + prices[level] + " 🪙)"
        btn.disabled = coins < prices[level]
    }
}

function growField() {
    if (level >= sizes.length - 1 || coins < prices[level]) {
        return
    }
    coins -= prices[level]
    level++

    let newWidth = sizes[level][0]
    let newHeight = sizes[level][1]

    for (let y = 0; y < matrix.length; y++) {
        for (let x = matrix[y].length; x < newWidth; x++) {
            matrix[y].push(0)
        }
    }
    for (let y = matrix.length; y < newHeight; y++) {
        let row = []
        for (let x = 0; x < newWidth; x++) {
            row.push(0)
        }
        matrix.push(row)
    }

    side = Math.floor(1000 / newWidth)
    resizeCanvas(newWidth * side, newHeight * side)
    updateCoins()
    showToast("Դաշտը մեծացավ՝ " + newWidth + " × " + newHeight)
}

function showToast(text) {
    let toast = document.getElementById("toast")
    toast.innerText = text
    toast.classList.add("show")
    clearTimeout(toastTimer)
    toastTimer = setTimeout(function () {
        toast.classList.remove("show")
    }, 3000)
}

updateCoins()
