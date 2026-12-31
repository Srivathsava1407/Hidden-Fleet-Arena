import { GameScene } from "./scenes/game-scene";

const config = {
    type: Phaser.AUTO,
    scene: GameScene,
    backgroundColor: '#A9A9A9',
    scale: {
        width: '100%',
        height: '100%',
        mode: Phaser.Scale.FIT,
    }
};

const game = new Phaser.Game(config);