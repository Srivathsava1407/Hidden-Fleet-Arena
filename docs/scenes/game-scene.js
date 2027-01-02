export class GameScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameScene'});
    }

    init() {
        console.log('init method called');
    }
    preload() {
        console.log('preload method called');
        this.load.image('background', 'assets/images/backgroundSpace.jpg');
    }
    create() {
        console.log('create method called');
        const gameW = this.scale.width;
        const gameH = this.scale.height;
        console.log(gameW, gameH)
        this.add.image(gameW/2, gameH/2, 'background');
    }
    update() {
        /*console.log('init method called');*/
    }
}