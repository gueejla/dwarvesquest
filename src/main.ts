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

class GreyTile extends EngineObject
{
    timer: any;

    constructor(gridX:any , gridY:any) {
        // position centered on screen
        const pos = vec2(
            gridX * TILE_SIZE.x - (TILE_COUNT * TILE_SIZE.x) / 2 + TILE_SIZE.x / 2,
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
  const topLeft = screenToWorld(buttonPos)

  // Button background
  drawRect(topLeft, buttonSize, new Color(0.5, 0.5, 0.5));

  // Button border
  drawRect(topLeft, buttonSize, new Color(0.2, 0.1, 0.05), 0, false);

  // Button text
  drawTextScreen('START', buttonPos.add(new Vector2(0, 5)), 20, new Color(1, 1, 1));

  // Check click
  if (
    mouseIsDown(0) &&
    mousePos.x >= topLeft.x &&
    mousePos.x <= topLeft.x + buttonSize.x &&
    mousePos.y >= topLeft.y &&
    mousePos.y <= topLeft.y + buttonSize.y
  ) {
    // idk
  }
}

function gameInit() {

    // disable physics damping/collision for background tiles
    for (let x = 0; x < TILE_COUNT; x++)
    for (let y = 0; y < TILE_COUNT; y++)
        new GreyTile(x, y);

}
function gameUpdate() {}
function gameUpdatePost() {}
function gameRender() {
}
function gameRenderPost() {
  drawDaTitle()
  drawDaStartButton()
}

engineInit(gameInit, gameUpdate, gameUpdatePost, gameRender, gameRenderPost);
