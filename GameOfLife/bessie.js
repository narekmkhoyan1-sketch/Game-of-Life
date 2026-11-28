class Bessie {
    constructor(x, y) {
        this.x = x
        this.y = y
        this.energy = 30
        this.directions = []
    }
    getNewCoordinates() {
        this.directions = [
            [this.x - 1, this.y - 1],
            [this.x, this.y - 1],
            [this.x + 1, this.y - 1],
            [this.x - 1, this.y],
            [this.x + 1, this.y],
            [this.x - 1, this.y + 1],
            [this.x, this.y + 1],
            [this.x + 1, this.y + 1]
        ];
    }

    chooseCell(char) {
        this.getNewCoordinates()
        let found = []
        for (let i in this.directions) {
            let x = this.directions[i][0]
            let y = this.directions[i][1]
            if (x >= 0 && x < matrix[0].length && y >= 0 && y < matrix.length) {
                if (matrix[y][x] == char) {
                    found.push(this.directions[i])
                }
            }
        }
        return found
    }

    mul() {
        let emptyCells = this.chooseCell(0)
        let newCell = random(emptyCells)
        if (newCell) {
            let newX = newCell[0]
            let newY = newCell[1]

            matrix[newY][newX] = 4
            let bessie = new Bessie(newX, newY)
            bessieArr.push(bessie)
        }
    }
    
    eat() {
        let foods = this.chooseCell(3)
        let newFood = random(foods)
        if (newFood) {
            this.energy += 8
            let newX = newFood[0]
            let newY = newFood[1]
            for (let i in astroArr) {
                if (newX == astroArr[i].x && newY == astroArr[i].y) {
                    astroArr.splice(i, 1)
                    break;
                }
            }
            matrix[newY][newX] = 4
            matrix[this.y][this.x] = 0
            this.x = newX
            this.y = newY
            if (this.energy >= 60) {
                this.energy -= 35
                this.mul()
            }
        } else {
            this.move()
        }
    }
    move() {
        let emptyCells = this.chooseCell(0)
        let newCell = random(emptyCells)
        this.energy -= 0.1
        if (newCell) {
            let newX = newCell[0]
            let newY = newCell[1]

            matrix[newY][newX] = 4
            matrix[this.y][this.x] = 0

            this.x = newX
            this.y = newY
        }
        if (this.energy <= 0) {
            this.die()
        }
    }
    die() {
        matrix[this.y][this.x] = 0
        for (let i in bessieArr) {
            if (this.x == bessieArr[i].x && this.y == bessieArr[i].y) {
                bessieArr.splice(i, 1)
                break;
            }
        }
    }
}
