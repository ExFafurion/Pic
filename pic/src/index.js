import './styles.css';
import goblinImage from './img/goblin.png';

class Game {
    constructor(boardSize = 4) {
        this.boardSize = boardSize;
        this.board = document.getElementById('gameBoard');
        this.cells = [];
        this.goblin = null;
        this.currentPosition = null;
        this.intervalId = null;
        this.moveInterval = 1000;
    }

    init() {
        this.createBoard();
        this.createGoblin();
        this.startMoving();
    }

    createBoard() {
        this.board.innerHTML = '';
        this.cells = [];
        for (let i = 0; i < this.boardSize * this.boardSize; i++) {
            const cell = document.createElement('div');
            cell.classList.add('cell');
            cell.dataset.index = i;
            this.board.appendChild(cell);
            this.cells.push(cell);
        }
    }

    createGoblin() {
        const img = document.createElement('img');
        img.src = goblinImage;
        img.alt = 'Гном';
        this.goblin = img;
        const randomIndex = Math.floor(Math.random() * this.cells.length);
        this.cells[randomIndex].appendChild(this.goblin);
        this.currentPosition = randomIndex;
    }

    moveGoblin() {
        let newIndex;
        do {
            newIndex = Math.floor(Math.random() * this.cells.length);
        } while (newIndex === this.currentPosition);

        this.cells[newIndex].appendChild(this.goblin);
        this.currentPosition = newIndex;
    }

    startMoving() {
        if (this.intervalId) clearInterval(this.intervalId);
        this.intervalId = setInterval(() => {
            this.moveGoblin();
        }, this.moveInterval);
    }

    stopMoving() {
        if (this.intervalId) {
            clearInterval(this.intervalId);
            this.intervalId = null;
        }
    }

    destroy() {
        this.stopMoving();
        if (this.goblin && this.goblin.parentNode) {
            this.goblin.parentNode.removeChild(this.goblin);
        }
        this.board.innerHTML = '';
    }
}
