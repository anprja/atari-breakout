import Brain from "./brain.ts";
import UI from "./ui.ts";

function validateIndexHtml(): void {
    if (document.querySelectorAll("#app").length !== 1) {
        throw Error("More or less than one div with id 'app' found!")
    }
    if (document.querySelectorAll("div").length !== 1) {
        throw Error("More or less than one div found in index.html!")
    }
}

function uiDrawRepeater(ui: UI): void {
    setTimeout((): void => {
        ui.draw();
        uiDrawRepeater(ui)
    }, 0);
}

function main(): void {
    validateIndexHtml();
    let appDiv: Element | null = document.querySelector("#app")
    let brain: Brain = new Brain()
    if (appDiv === null) {
        throw Error
    }
    let ui: UI = new UI(brain, appDiv)
    let isPaused: boolean = false

    setInterval((): void => {
        if (!isPaused) {
            brain.moveBall()
        }
    }, 12)

    ui.draw()

    const fn = (): void => {
        ui.draw()
    }

    window.addEventListener('resize', fn);

    uiDrawRepeater(ui);

    document.addEventListener('resize', (): void => {
        ui.draw()
    })

    document.addEventListener('keypress', (e: KeyboardEvent): void => {
        console.log('press', e)
        switch (e.key) {
            case 'a':
                if (!isPaused) {
                    brain.movePaddle(brain.paddle, -1)
                }
                break
            case 'd':
                if (!isPaused) {
                    brain.movePaddle(brain.paddle, 1)
                }
                break
            case 'p':
                isPaused = !isPaused
                break
        }
        ui.draw()
    })

    document.addEventListener('keypress', (e: KeyboardEvent): void => {
        if (e.key === 'r' || e.key === 'к') {
            ui.drew = false
            brain.restart()
        }
        if (e.key === 'l' || e.key === 'д') {
            console.log(brain.results)
            ui.drawLeaderboard()
        }
        ui.draw()
    })

    uiDrawRepeater(ui);
}

// =============== ENTRY POINT ================
console.log("App startup...");
main()
