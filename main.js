import { Application, Graphics } from 'pixi.js';

// Create a PixiJS application
const app = new Application();

// Initialize the application
await app.init({
    width: 800,
    height: 600,
    backgroundColor: 0x1099bb,
});

// Add the canvas to the DOM
document.body.appendChild(app.canvas);

// Create a simple graphics object (a circle)
const circle = new Graphics();
circle.circle(0, 0, 50);
circle.fill(0xff0000);
circle.x = app.screen.width / 2;
circle.y = app.screen.height / 2;

// Add the circle to the stage
app.stage.addChild(circle);

// Simple animation loop
app.ticker.add((delta) => {
    // Rotate the circle
    circle.rotation += 0.01 * delta.deltaTime;
});

console.log('PixiJS app running!');
