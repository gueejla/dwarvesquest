import {
  engineInit,
  drawContext,
  drawRect,
  drawTextScreen,
  fontDefault,
  mainCanvasSize,
  mousePos,
  mouseIsDown,
  Color,
  Vector2,
  screenToWorld,
  vec2,
  EngineObject,
  rand,
  hsl,
  timeDelta
} from 'littlejsengine'


const TILE_COUNT = 10;          // 10x10 grid = 100 tiles
const TILE_SIZE = vec2(2, 2);   // size of each tile
const CHANGE_INTERVAL = 7;      // seconds between color changes

// Scene state
let currentScene: 'title' | 'game' = 'title';
let tiles: Array<GreyTile> = []

class GreyTile extends EngineObject
{
    timer: any;

    constructor(gridX:any , gridY:any) {
        // position centered on screen
        const pos = vec2(
            gridX * TILE_SIZE.x - (TILE_COUNT * TILE_SIZE.x),
            gridY * TILE_SIZE.y - (TILE_COUNT * TILE_SIZE.y) / 2 + TILE_SIZE.y / 2
        );

        super(pos, TILE_SIZE);
        this.color = this.randomGrey();
        this.renderOrder = -1;  // draw behind everything
        this.timer = rand(CHANGE_INTERVAL); // stagger updates
    }

    randomGrey()
    {
        const lightness = rand(0, 0.2);
        return hsl(0, 0, lightness);
    }

    update()
    {
        super.update();

        this.timer -= timeDelta;
        if (this.timer <= 0)
        {
            this.color = this.randomGrey();
            this.timer = CHANGE_INTERVAL;
        }
    }
}

function drawDaTitle() {
  const text = 'Welcome to Dwarves Quest!!!';
  const size = 40;
  const font = fontDefault;
  const brownShades = [
    new Color(0.24, 0.15, 0.14), // dark chocolate
    new Color(0.36, 0.25, 0.22), // medium brown
    new Color(0.48, 0.34, 0.28), // milk chocolate
    new Color(0.55, 0.27, 0.07), // saddle brown
    new Color(0.63, 0.32, 0.18), // sienna
    new Color(0.55, 0.43, 0.39), // warm taupe
    new Color(0.63, 0.53, 0.50), // light taupe
    new Color(0.80, 0.52, 0.25), // peru
    new Color(0.87, 0.72, 0.53), // burlywood
  ];

  // Measure total width so we can center the text
  drawContext.font = size + 'px ' + font;
  const totalWidth = drawContext.measureText(text).width;

  let x = mainCanvasSize.x / 2 - totalWidth / 2;
  const y = mainCanvasSize.y / 2;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const charWidth = drawContext.measureText(char).width;
    const pos = new Vector2(x + charWidth / 2, y);
    const color = brownShades[i % brownShades.length];
    drawTextScreen(char, pos, size, color);
    x += charWidth;
  }
}

function drawDaStartButton() {
  const buttonSize = new Vector2(3, 2);
  const buttonPos = new Vector2(mainCanvasSize.x / 2, mainCanvasSize.y * (3/4));
  const buttonWorldCenter = screenToWorld(buttonPos)

  // Button background
  drawRect(buttonWorldCenter, buttonSize, new Color(0.5, 0.5, 0.5));

  // Button border
  drawRect(buttonWorldCenter, buttonSize, new Color(0.2, 0.1, 0.05), 0, false);

  // Button text
  drawTextScreen('START', buttonPos.add(new Vector2(0, 4.5)), 20, new Color(1, 1, 1));

  // Check click
  if (
    mouseIsDown(0) &&
    mousePos.x <= buttonWorldCenter.x + buttonSize.x/2 &&
    mousePos.x >= buttonWorldCenter.x - buttonSize.x/2 &&
    mousePos.y <= buttonWorldCenter.y + buttonSize.y/2 &&
    mousePos.y >= buttonWorldCenter.y - buttonSize.y/2
  ) {
    currentScene = 'game';
    tiles.forEach((tile) => tile.destroy())
  }
}

function drawHelloWorldScene() {
  // Clear the screen with a blank color
  drawRect(vec2(0, 0), vec2(mainCanvasSize.x, mainCanvasSize.y), new Color(0, 0, 0));

  // Draw "Hello World" in the center
  const text = 'Hello World';
  const size = 40;
  const font = fontDefault;

  // Measure total width so we can center the text
  drawContext.font = size + 'px ' + font;
  const totalWidth = drawContext.measureText(text).width;

  const x = mainCanvasSize.x / 2 - totalWidth / 2;
  const y = mainCanvasSize.y / 2;

  drawTextScreen(text, new Vector2(x, y), size, new Color(1, 1, 1));
}

function gameInit() {
    // Initialize background tiles
    for (let x = 0; x < 20; x++) {
        for (let y = 0; y < 10; y++) {
            tiles.push(new GreyTile(x, y));
        }
    }
}

function gameUpdate() {
  // Update logic based on current scene
  if (currentScene === 'game') {
    // Optional: Add any update logic for the hello world scene here
  }
}

function gameUpdatePost() {}
function gameRender() {
  // Render based on current scene
  if (currentScene === 'title') {
    // Render title scene
  } else if (currentScene === 'game') {
    // Render hello world scene
    drawHelloWorldScene();
  }
}

function gameRenderPost() {
  if (currentScene === 'title') {
    drawDaTitle();
    drawDaStartButton();
  }
  // No post-rendering needed for hello world scene
}

engineInit(gameInit, gameUpdate, gameUpdatePost, gameRender, gameRenderPost);
