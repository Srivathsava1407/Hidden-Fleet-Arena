import { GameScene } from "./scenes/game-scene.js";

const config = {
    type: Phaser.AUTO,
    scene: GameScene,
    backgroundColor: '#A9A9A9',
    scale: {
        width: 640,
        height: 360,
        mode: Phaser.Scale.FIT,
    },
};

const game = new Phaser.Game(config);