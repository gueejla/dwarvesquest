import { engineInit, 
         drawTextScreen,
         Color,
         Vector2,
         fontDefault,
         drawContext,
         mainCanvasSize} from 'littlejsengine'

function gameInit() {}
function gameUpdate() {}
function gameUpdatePost() {}
function gameRender() {}
function gameRenderPost() {
  const text = 'Welcome to Dwarves Quest!!!';
  const size = 20;
  const font = fontDefault;
  const colors = [
    new Color(1, 0, 0),    // red
    new Color(1, 0.5, 0),  // orange
    new Color(1, 1, 0),    // yellow
    new Color(0, 1, 0),    // green
    new Color(0, 0, 1),    // blue
    new Color(0.5, 0, 1),  // indigo
    new Color(1, 0, 1),    // violet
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
    const color = colors[i % colors.length];
    drawTextScreen(char, pos, size, color);
    x += charWidth;
  }
}

engineInit(gameInit, gameUpdate, gameUpdatePost, gameRender, gameRenderPost);
