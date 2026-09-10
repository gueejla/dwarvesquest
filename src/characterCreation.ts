import {
  drawContext,
  drawRect,
  drawTextScreen,
  fontDefault,
  mainCanvasSize,
  Color,
  Vector2,
  vec2,
} from 'littlejsengine'

export function drawCharCreate() {
  // Clear the screen with a blank color
  drawRect(vec2(0, 0), vec2(mainCanvasSize.x, mainCanvasSize.y), new Color(0, 0, 0));

  const text = 'Char creation coming soon!';
  const size = 40;
  const font = fontDefault;

  // Measure total width so we can center the text
  drawContext.font = size + 'px ' + font;
  const totalWidth = drawContext.measureText(text).width;

  const x = mainCanvasSize.x / 2 - totalWidth / 2;
  const y = mainCanvasSize.y / 2;

  drawTextScreen(text, new Vector2(x, y), size, new Color(1, 1, 1));
}
