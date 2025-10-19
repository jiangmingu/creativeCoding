let didResetThisMinute = false;
let sound;
let amplitude;
let lastSecond = -1;
let inRestWindow = false;
function preload() {
  sound = loadSound("clock.mp3");
}
function setup() {
  background(255);
  let cnv =   createCanvas(windowWidth, windowHeight);
  cnv.mouseClicked(togglePlay);
  amplitude = new p5.Amplitude();
}
function drawGrid() {
  stroke(0, 255, 0, 2);
  strokeWeight(1);
  for (let x = 0; x < width; x += 15) line(x, 0, x, height);
  for (let y = 0; y < height; y += 15) line(0, y, width, y);
}
function draw() {
  console.log(second());
  const s = second();
  if (s === 59) {
    background(255); // 清空为白色
    drawGrid(); // 只画网格
    // 如果有需要清空的数组/状态，在这里一并清：
    // volhistory = [];
    inRestWindow = true;
    return; // 这一帧只显示白底+网格
  }
  if (s === 0) {
    // 新的一分钟，允许下次再次清空
    inRestWindow = false;
  }
  if (inRestWindow) {
    // 第59秒这一整秒：只画白底+网格，绝不画其它内容
    background(255);
    drawGrid();
    return; // 直接结束这一帧
  }

  for (let x = 0; x < width; x += 15) {
    for (let y = 0; y < height; y += 15) {
      stroke(0, 255, 0, 2);
      strokeWeight(1);

      line(x, 0, x, height);
      line(0, y, width, y);
    }
  }
  push();
  beginShape();

  for (let x = 0; x < 10000; x += 10) {
    let level = amplitude.getLevel();
    let size = map(level, 0, 1, 10, 200) * 10;

    strokeWeight(1);

    let vX = second() * cos(frameCount * 0.09) * 4;
    let y = second() * sin(frameCount * 0.08) * 4;

    push();

    translate(windowWidth / 2, windowHeight / 2);
    //pop();
    //vertex(vX,y);
    fill(255, 0, 0, 9);
    stroke(255);
    circle(vX, y, size);

    pop();
  }
  pop();
  endShape();
}
function togglePlay() {
  if (sound.isPlaying()) {
    sound.pause();
  } else {
    sound.loop();
    amplitude = new p5.Amplitude();
    amplitude.setInput(sound);
  }
}
