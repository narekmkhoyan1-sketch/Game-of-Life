class Gourdy {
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

    
    eat() {
        this.energy--
        let type = 4
        let foods = this.chooseCell(4)
        if (foods.length == 0) {
            type = 3
            foods = this.chooseCell(3)
        }
        if (foods.length == 0) {
            type = 2
            foods = this.chooseCell(2)
        }
        if (foods.length == 0) {
            type = 1
            foods = this.chooseCell(1)
        }
        let newFood = random(foods)
        if (newFood) {
            let newX = newFood[0]
            let newY = newFood[1]
            if (type != 1) {
                gourdyEaten++
            }
            if (type == 4) {
                this.energy += 8
                for (let i in bessieArr) {
                    if (newX == bessieArr[i].x && newY == bessieArr[i].y) {
                        bessieArr.splice(i, 1)
                        break;
                    }
                }
            } else if (type == 3) {
                this.energy += 8
                for (let i in astroArr) {
                    if (newX == astroArr[i].x && newY == astroArr[i].y) {
                        astroArr.splice(i, 1)
                        break;
                    }
                }
            } else if (type == 2) {
                this.energy += 6
                for (let i in grassEaterArr) {
                    if (newX == grassEaterArr[i].x && newY == grassEaterArr[i].y) {
                        grassEaterArr.splice(i, 1)
                        break;
                    }
                }
            } else {
                this.energy += 1
                for (let i in grassArr) {
                    if (newX == grassArr[i].x && newY == grassArr[i].y) {
                        grassArr.splice(i, 1)
                        break;
                    }
                }
            }
            matrix[newY][newX] = 6
            matrix[this.y][this.x] = 0
            this.x = newX
            this.y = newY
        } else {
            this.move()
        }
        if (this.energy <= 0) {
            this.die()
        }
    }
    move() {
        let emptyCells = this.chooseCell(0)
        let newCell = random(emptyCells)
        if (newCell) {
            let newX = newCell[0]
            let newY = newCell[1]

            matrix[newY][newX] = 6
            matrix[this.y][this.x] = 0

            this.x = newX
            this.y = newY
        }
    }
    die() {
        matrix[this.y][this.x] = 0
        for (let i in gourdyArr) {
            if (this.x == gourdyArr[i].x && this.y == gourdyArr[i].y) {
                gourdyArr.splice(i, 1)
                break;
            }
        }
    }
}
