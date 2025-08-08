export default class Brain {
    width: number = 1000
    height: number = 1000
    borderThickness: number = 30
    score: number = 0

    paddleSpacing: number = 25;

    bricks: any[] = []
    results: number[] = []

    constructor() {
        this.createBricks()
    }

    lives: Lives = new Lives(5, 0, 480, 500, 0)
    paddle: Paddle = new Paddle(930, 400, 'white', 0)
    ball: Ball = new Ball(700, 250, 'white')

    createBricks(): void {
        let colors: any[] = ['#FF0000', '#FFAD0F', '#FFF500', '#ADFF00', '#00FFC2', '#0094FF', '#CC00FF']
        let yPosition: number = this.borderThickness + 5 + this.paddle.height;

        for (let row: number = 0; row <= 6; row++) {
            let arrayLines: Brick[] = []

            for (let column: number = 0; column <= 6; column++) {
                let xPos: number = this.borderThickness + this.paddleSpacing + (45 + this.paddleSpacing) * column;
                let brick: Brick = new Brick(xPos, yPosition, colors[column], 1);
                arrayLines.push(brick)
            }

            yPosition += 100 + this.paddleSpacing;

            this.bricks.push(arrayLines)
        }
    }

    movePaddle(paddle: Paddle, step: number): void {
        let newLeft: number = paddle.left + step * 40;

        if (newLeft < this.borderThickness) {
            paddle.left = this.borderThickness;
        } else if (newLeft + paddle.width > this.width - this.borderThickness) {
            paddle.left = this.width - this.borderThickness - paddle.width;
        } else {
            paddle.left = newLeft;
        }
    }

    gameIsOver(): boolean {
        for (let rowIndex: number = 0; rowIndex < this.bricks.length; rowIndex++) {
            const row = this.bricks[rowIndex];
            for (let colIndex: number = 0; colIndex < row.length; colIndex++) {
                const brick = row[colIndex];
                if (brick.number > 0) {
                    return false;
                }
            }
        }
        this.results.push(this.score)
        return true;
    }

    restart(): void {
        this.score = 0;
        this.lives.count = 5;

        this.paddle.top = 930;
        this.paddle.left = 400;

        this.ball.top = 700;
        this.ball.left = 250;
        this.ball.speedX = 6;
        this.ball.speedY = 6;

        this.createBricks();
    }

    endTheGame(): void {
        for (let rowIndex: number = 0; rowIndex < this.bricks.length; rowIndex++) {
            const row = this.bricks[rowIndex];
            for (let colIndex: number = 0; colIndex < row.length; colIndex++) {
                const brick = row[colIndex];
                brick.number = 0
            }
        }

        if (this.lives.count > 1) {
            this.results.push(this.score)
        }
    }

    moveBall(): void {
        // top
        if (this.ball.top + this.ball.speedY <= this.borderThickness * 2 + 10) {
            this.ball.speedY = -this.ball.speedY;
            // bottom
        } else if (this.ball.top + this.ball.height + this.ball.speedY >= this.height - this.borderThickness - 30) {
            // check if the ball collides with the paddle
            if (this.ball.left + this.ball.width >= this.paddle.left && this.ball.left <= this.paddle.left + this.paddle.width) {
                this.ball.speedY = -this.ball.speedY;
            } else {
                this.lives.count -= 1;
                if (this.lives.count > 0) {
                    this.ball.top = 700;
                    this.ball.left = 500;
                } else {
                    this.endTheGame()
                    return
                }
            }
        }

        // left and right sides
        if (this.ball.left + this.ball.speedX <= this.borderThickness - 5 || this.ball.left + this.ball.speedX >= this.width - this.borderThickness - 15) {
            this.ball.speedX = -this.ball.speedX;
        }

        for (let rowIndex: number = 0; rowIndex < this.bricks.length; rowIndex++) {
            const row = this.bricks[rowIndex];
            for (let colIndex: number = 0; colIndex < row.length; colIndex++) {
                const brick = row[colIndex];
                if (this.ball.left + this.ball.width + this.ball.speedX > brick.left &&
                    this.ball.left + this.ball.speedX < brick.left + brick.width &&
                    this.ball.top + this.ball.speedY < brick.top + 50 + brick.height &&
                    this.ball.top + this.ball.height + this.ball.speedY > brick.top + 50) {
                    {
                        brick.number -= 1;
                        this.ball.speedY = -this.ball.speedY;
                        if (brick.number <= 0) {
                            row.splice(colIndex, 1);
                            this.score += 5 * this.lives.count;
                            colIndex--;
                        }
                        break;
                    }
                }
            }
        }

        this.ball.top += this.ball.speedY;
        this.ball.left += this.ball.speedX;
    }
}

export class Lives {
    count: number = 3
    top: number = 0
    left: number = 0
    width: number = 0
    height: number = 0

    constructor(count: number, top: number, left: number, width: number, height: number) {
        this.count = count
        this.top = top
        this.left = left
        this.width = width
        this.height = height
    }
}

export class Ball {
    width: number = 35
    height: number = 35
    top: number = 0
    left: number = 0
    speedX: number = 6
    speedY: number = 6

    color: string = 'white'

    constructor(top: number, left: number, color: string) {
        this.top = top
        this.left = left
        this.color = color
    }
}

export class Paddle {
    width: number = 300
    height: number = 25
    top: number = 0
    left: number = 0

    number: number = 0

    color: string = 'white'

    constructor(top: number, left: number, color: string, number: number) {
        this.top = top
        this.left = left
        this.color = color
        this.number = number
    }
}

export class Brick {
    width: number = 120
    height: number = 50
    top: number = 0
    left: number = 0
    number: number = 0

    color: string[] = ['red', 'orange', 'yellow', 'green', 'blue', 'indigo', 'violet']

    constructor(top: number, left: number, color: string[], number: number) {
        this.top = top
        this.left = left
        this.color = color
        this.number = number
    }
}
