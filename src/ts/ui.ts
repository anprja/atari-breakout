import Brain, {Ball, Lives, Paddle} from "./brain.ts";

export default class UI {
    width: number = -1;
    height: number = -1;

    brain: Brain;
    appContainer;

    scaleX: number = 1;
    scaleY: number = 1;
    drew: boolean = false;

    constructor(brain: Brain, appContainer: Element) {
        this.brain = brain;
        this.appContainer = appContainer;
        this.setScreenDimensions(null, null);
    }

    setScreenDimensions(width: number | null, height: number | null): void {
        this.width = width || document.documentElement.clientWidth;
        this.height = height || document.documentElement.clientHeight;

        this.scaleX = this.width / this.brain.width;
        this.scaleY = this.height / this.brain.height;
    }

    calculateScaledX(x: number): number {
        return x * this.scaleX | 0;
    }

    calculateScaledY(y: number): number {
        return y * this.scaleY | 0;
    }

    drawBorderSingle(left: number, top: number, width: number, height: number, color: string): void {
        let border: HTMLDivElement = document.createElement('div');

        border.style.zIndex = '10';
        border.style.position = 'fixed';

        border.style.left = left + 'px';
        border.style.top = top + 'px';

        border.style.width = width + 'px';
        border.style.height = height + 'px';
        border.style.backgroundColor = color;

        this.appContainer.append(border);
    }

    drawBrick(left: number, top: number, width: number, height: number, color: string): HTMLDivElement {
        let brick: HTMLDivElement = document.createElement('div');

        brick.style.zIndex = '10';
        brick.style.position = 'fixed';

        brick.style.left = left + 'px';
        brick.style.top = top + 'px';

        brick.style.width = width + 'px';
        brick.style.height = height + 'px';
        brick.style.backgroundColor = color;
        brick.style.border = '1.5px solid black'

        this.appContainer.append(brick);

        return brick;
    }

    drawLives(lives: Lives): void {
        let p: HTMLParagraphElement = document.createElement('p');

        p.id = 'lives'
        p.style.zIndex = '10';
        p.style.position = 'fixed';

        p.style.top = this.calculateScaledY(lives.top) + 'px';
        p.style.left = this.calculateScaledX(lives.left) + 'px';

        p.style.width = this.calculateScaledX(lives.width) + 'px';
        p.style.height = this.calculateScaledY(lives.height) + 'px';

        p.innerHTML = lives.count + " ❤";
        p.style.fontFamily = "'Inter', sans-serif"

        const scaleFactor: number = Math.min(this.scaleX, this.scaleY);
        const baseFontSize: number = 30;
        const scaledFontSize: number = Math.floor(baseFontSize * scaleFactor);
        p.style.fontSize = scaledFontSize + 'px';

        this.appContainer.append(p);
    }

    drawPause(): void {
        let p: HTMLParagraphElement = document.createElement('p');

        p.id = 'pause'
        p.style.zIndex = '10';
        p.style.position = 'fixed';

        p.style.top = this.calculateScaledY(0) + 'px';
        p.style.left = this.calculateScaledX(850) + 'px';

        p.style.width = this.calculateScaledX(500) + 'px';
        p.style.height = this.calculateScaledY(0) + 'px';

        p.innerHTML = "[P] Pause";
        p.style.fontFamily = "'Inter', sans-serif"

        const scaleFactor: number = Math.min(this.scaleX, this.scaleY);
        const baseFontSize: number = 30;
        const scaledFontSize: number = Math.floor(baseFontSize * scaleFactor);
        p.style.fontSize = scaledFontSize + 'px';

        this.appContainer.append(p);
    }

    drawScore(): void {
        let p: HTMLParagraphElement = document.createElement('p');

        p.id = 'score'
        p.style.zIndex = '10';
        p.style.position = 'fixed';

        p.style.top = this.calculateScaledY(0) + 'px';
        p.style.left = this.calculateScaledX(50) + 'px';

        p.style.width = this.calculateScaledX(500) + 'px';
        p.style.height = this.calculateScaledY(0) + 'px';

        p.innerHTML = "Score: " + this.brain.score;
        p.style.fontFamily = "'Inter', sans-serif"

        const scaleFactor: number = Math.min(this.scaleX, this.scaleY);
        const baseFontSize: number = 30;
        const scaledFontSize: number = Math.floor(baseFontSize * scaleFactor);
        p.style.fontSize = scaledFontSize + 'px';

        this.appContainer.append(p);
    }

    drawBorder(): void {
        // top
        this.drawBorderSingle(0, 0, this.width, this.calculateScaledY(this.brain.borderThickness + 50), 'white')
        // left
        this.drawBorderSingle(0, 0, this.calculateScaledX(this.brain.borderThickness), this.height, 'white')
        // right
        this.drawBorderSingle(this.width - this.calculateScaledX(this.brain.borderThickness), 0, this.calculateScaledX(this.brain.borderThickness), this.height, 'white');
    }

    drawPaddle(paddle: Paddle): void {
        let div: HTMLDivElement = document.createElement('div');

        div.style.zIndex = '10';
        div.style.position = 'fixed';

        div.style.left = this.calculateScaledX(paddle.left) + 'px';
        div.style.top = this.calculateScaledY(paddle.top) + 'px';

        div.style.width = this.calculateScaledX(paddle.width) + 'px';
        div.style.height = this.calculateScaledY(paddle.height) + 'px';

        div.style.backgroundColor = paddle.color;

        this.appContainer.append(div);
    }

    drawBall(ball: Ball): void {
        let div: HTMLDivElement = document.createElement('div');

        div.id = 'ball'
        div.style.zIndex = '10';
        div.style.position = 'fixed';

        div.style.left = this.calculateScaledX(ball.left) + 'px';
        div.style.top = this.calculateScaledY(ball.top) + 'px';

        let diameter: number = Math.min(this.calculateScaledX(ball.width), this.calculateScaledY(ball.height));
        div.style.width = diameter + 'px';
        div.style.height = diameter + 'px';

        div.style.borderRadius = '50%'

        div.style.backgroundColor = ball.color;

        this.appContainer.append(div);
    }

    drawBricks(): void {
        for (const line of this.brain.bricks) {
            for (const brick of line) {
                let brickElement: HTMLDivElement = this.drawBrick(this.calculateScaledX(brick.left), this.calculateScaledY(brick.top + 50),
                    this.calculateScaledX(brick.width), this.calculateScaledY(brick.height), brick.color);

                let number: HTMLDivElement = document.createElement('div');
                number.style.position = 'absolute';
                number.style.width = '100%';
                number.style.height = '100%';
                number.style.display = 'flex';
                number.style.justifyContent = 'center';
                number.style.alignItems = 'center';

                const baseFontSize: number = 30;
                const fontSizeScalingFactor: number = Math.min(this.scaleX, this.scaleY);

                const scaledFontSize: number = baseFontSize * fontSizeScalingFactor;
                number.style.fontSize = scaledFontSize + 'px';

                brickElement.appendChild(number);
            }
        }
    }

    drawLeaderboardButton(): void {
        let board: HTMLButtonElement = document.createElement('button');

        board.id = 'leaderboard'
        board.innerHTML = '[L] Show leaderboard';
        board.style.zIndex = '10';
        board.style.position = 'fixed';

        board.style.left = this.calculateScaledX(330) + 'px';
        board.style.top = this.calculateScaledY(550) + 'px';

        board.style.width = this.calculateScaledX(350) + 'px';
        board.style.height = this.calculateScaledY(100) + 'px';

        const scaleFactor: number = Math.min(this.scaleX, this.scaleY);
        const baseFontSize: number = 30;
        const scaledFontSize: number = Math.floor(baseFontSize * scaleFactor);

        board.style.fontFamily = "'Inter', sans-serif";
        board.style.fontWeight = 'bold';
        board.style.fontSize = scaledFontSize + 'px';
        board.style.textShadow = '-0.5px -0.5px 0 #000, 0.5px -0.5px 0 #000, -0.5px 0.5px 0 #000, 0.5px 0.5px 0 #000';
        board.style.border = '1.5px solid black'
        board.style.borderRadius = '25px';
        board.style.backgroundColor = '#62d0c0';
        board.style.color = 'white';
        board.style.textAlign = 'center';
        board.style.display = 'inline-block';

        this.appContainer.append(board);
    }

    drawAgainButton(): void {
        let againButton: HTMLButtonElement = document.createElement('button');

        againButton.id = 'restartButton'
        againButton.innerHTML = '[R] Try again';
        againButton.style.zIndex = '10';
        againButton.style.position = 'fixed';

        againButton.style.left = this.calculateScaledX(380) + 'px';
        againButton.style.top = this.calculateScaledY(400) + 'px';

        againButton.style.width = this.calculateScaledX(250) + 'px';
        againButton.style.height = this.calculateScaledY(100) + 'px';

        const scaleFactor: number = Math.min(this.scaleX, this.scaleY);
        const baseFontSize: number = 30;
        const scaledFontSize: number = Math.floor(baseFontSize * scaleFactor);

        againButton.style.fontFamily = "'Inter', sans-serif";
        againButton.style.fontWeight = 'bold';
        againButton.style.fontSize = scaledFontSize + 'px';
        againButton.style.textShadow = '-0.5px -0.5px 0 #000, 0.5px -0.5px 0 #000, -0.5px 0.5px 0 #000, 0.5px 0.5px 0 #000';
        againButton.style.border = '1.5px solid black'
        againButton.style.borderRadius = '25px';
        againButton.style.backgroundColor = '#6293d0';
        againButton.style.color = 'white';
        againButton.style.textAlign = 'center';
        againButton.style.display = 'inline-block';

        this.appContainer.append(againButton);
    }

    drawTheEnd(): void {
        this.appContainer.innerHTML = '';
        this.setScreenDimensions(null, null);
        this.drawBorder();

        let text: HTMLDivElement = document.createElement('div');

        text.style.zIndex = '10';
        text.style.position = 'fixed';

        text.style.left = this.calculateScaledX(420) + 'px';
        text.style.top = this.calculateScaledY(240) + 'px';

        text.style.width = this.calculateScaledX(500) + 'px';
        text.style.height = this.calculateScaledY(0) + 'px';

        text.innerHTML = "The End. Your score: " + this.brain.score;
        text.style.fontFamily = "'Inter', sans-serif";
        text.style.fontWeight = 'bold';

        const scaleFactor: number = Math.min(this.scaleX, this.scaleY);
        const baseFontSize: number = 30;
        const scaledFontSize: number = Math.floor(baseFontSize * scaleFactor);
        text.style.fontSize = scaledFontSize + 'px';

        this.appContainer.append(text);
    }

    drawLeaderboard(): void {
        this.appContainer.innerHTML = '';
        this.setScreenDimensions(null, null);
        this.drawBorder();

        let y: number = 240

        let text: HTMLDivElement = document.createElement('div');

        text.style.zIndex = '10';
        text.style.position = 'fixed';

        text.style.left = this.calculateScaledX(400) + 'px';
        text.style.top = this.calculateScaledY(200) + 'px';

        text.style.width = this.calculateScaledX(500) + 'px';
        text.style.height = this.calculateScaledY(0) + 'px';

        text.innerHTML = 'Best results:';
        text.style.fontFamily = "'Inter', sans-serif";
        text.style.fontWeight = 'bold';

        const scaleFactor: number = Math.min(this.scaleX, this.scaleY);
        const baseFontSize: number = 30;
        const scaledFontSize: number = Math.floor(baseFontSize * scaleFactor);
        text.style.fontSize = scaledFontSize + 'px';

        this.appContainer.append(text);

        for (let i: number = 1; i <= this.brain.results.length; i++) {
            let text: HTMLDivElement = document.createElement('div');

            text.style.zIndex = '10';
            text.style.position = 'fixed';

            text.style.left = this.calculateScaledX(420) + 'px';
            text.style.top = this.calculateScaledY(y) + 'px';

            text.style.width = this.calculateScaledX(500) + 'px';
            text.style.height = this.calculateScaledY(0) + 'px';

            text.innerHTML = i + ') ' + this.brain.results[i - 1];
            text.style.fontFamily = "'Inter', sans-serif";
            text.style.fontWeight = 'bold';

            const scaleFactor: number = Math.min(this.scaleX, this.scaleY);
            const baseFontSize: number = 30;
            const scaledFontSize: number = Math.floor(baseFontSize * scaleFactor);
            text.style.fontSize = scaledFontSize + 'px';

            this.appContainer.append(text);

            y += 30;
        }
    }

    draw(): void {
        if (this.drew) {
            return
        }
        // clear previous render
        this.appContainer.innerHTML = '';
        this.setScreenDimensions(null, null);
        this.drawBorder();

        this.drawScore();
        this.drawLives(this.brain.lives);
        this.drawPause();

        this.drawPaddle(this.brain.paddle);
        this.drawBall(this.brain.ball);

        this.drawBricks()

        if (this.brain.gameIsOver()) {
            this.drew = true
            this.drawTheEnd()
            this.drawAgainButton()
            this.drawLeaderboardButton()
        }
    }

}