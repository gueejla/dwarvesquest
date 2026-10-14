import {
  drawRect,
  drawTextScreen,
  mainCanvasSize,
  Color,
  Vector2,
  vec2,
} from 'littlejsengine'

export function drawCharCreate() {
  drawRect(vec2(0, 0), vec2(mainCanvasSize.x, mainCanvasSize.y), new Color(0.55, 0.43, 0.39));
  drawTextScreen(
    "What kind of dwarf will you be?", 
    new Vector2(mainCanvasSize.x / 2, mainCanvasSize.y / 2), 
    40,
    new Color(1, 1, 1));
}
