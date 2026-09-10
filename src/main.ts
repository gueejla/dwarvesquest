import {
  engineInit,
} from 'littlejsengine'

import {
  initDaTiles,
  initDaTitle,
  drawDaTitle,
  drawDaStartButton,
  checkStartPressed
} from './titlepage'

import {
  drawCharCreate
} from './characterCreation'

// Scene state
let currentScene: 'title' | 'game' = 'title';

function gameInit() {
  initDaTiles();
  initDaTitle();
}

function gameUpdate() {
  // Update logic based on current scene
  currentScene = checkStartPressed();
  if (currentScene === 'game') {
    // Optional: Add any update logic for the hello world scene here
  } else {
    
  }
}

function gameUpdatePost() {

}

function gameRender() {

}

function gameRenderPost() {
  if (currentScene === 'title') {
    drawDaTitle();
    drawDaStartButton();
  } else if (currentScene === 'game') {
    drawCharCreate();
  }
}

engineInit(gameInit, gameUpdate, gameUpdatePost, gameRender, gameRenderPost);
