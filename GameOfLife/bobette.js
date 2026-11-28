class Bobette {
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

    healGroup(arr) {
        for (let i in arr) {
            if (Math.abs(arr[i].x - this.x) <= 1 && Math.abs(arr[i].y - this.y) <= 1) {
                arr[i].energy += 3
                this.energy -= 1
            }
        }
    }

    heal() {
        if (this.energy <= 0) {
            return
        }
        this.healGroup(grassEaterArr)
        this.healGroup(astroArr)
        this.healGroup(bessieArr)
        this.healGroup(gourdyArr)
        if (this.energy <= 0) {
            this.die()
        }
    }

    move() {
        let emptyCells = this.chooseCell(0)
        let newCell = random(emptyCells)
        this.energy -= 0.5
        if (newCell) {
            let newX = newCell[0]
            let newY = newCell[1]

            matrix[newY][newX] = 5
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
        for (let i in bobetteArr) {
            if (this.x == bobetteArr[i].x && this.y == bobetteArr[i].y) {
                bobetteArr.splice(i, 1)
                break;
            }
        }
    }
}
