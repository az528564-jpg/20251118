// 完整替換檔案內容：全視窗畫布，背景色 #e3d5ca，從 20251118/1/all.png（9 幀，整張圖 788x74）與 20251118/2/all.png（8 幀，整張圖 778x74）播放精靈動畫，第二個精靈顯示在第一個精靈右側
let spriteSheet;
let frames = [];
const FRAMES_COUNT = 9;
let currentFrame = 0;
let frameTimer = 0;
const frameDelay = 6; // 控制第一個精靈動畫速度（數值越小越快）

let spriteSheet2;
let frames2 = [];
const FRAMES2_COUNT = 8;
let currentFrame2 = 0;
let frameTimer2 = 0;
const frameDelay2 = 6; // 控制第二個精靈動畫速度

let playing = false; // 預設不播放，按空白鍵切換

function preload() {
  // 請將 all.png 放在相對資料夾: 1/all.png 與 2/all.png
  spriteSheet = loadImage('1/all.png');
  spriteSheet2 = loadImage('2/all.png');
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  imageMode(CENTER);
  noSmooth();

  // 分割第一張精靈表
  const fw = Math.floor(spriteSheet.width / FRAMES_COUNT);
  const fh = spriteSheet.height;
  frames = [];
  for (let i = 0; i < FRAMES_COUNT; i++) {
    const fx = i * fw;
    const frameImg = spriteSheet.get(fx, 0, fw, fh);
    frames.push(frameImg);
  }

  // 分割第二張精靈表
  const fw2 = Math.floor(spriteSheet2.width / FRAMES2_COUNT);
  const fh2 = spriteSheet2.height;
  frames2 = [];
  for (let i = 0; i < FRAMES2_COUNT; i++) {
    const fx = i * fw2;
    const frameImg = spriteSheet2.get(fx, 0, fw2, fh2);
    frames2.push(frameImg);
  }

  // 初始顯示為第一幀（不自動播放）
  currentFrame = 0;
  currentFrame2 = 0;
  frameTimer = 0;
  frameTimer2 = 0;
  textAlign(CENTER, CENTER);
  textSize(16);
  fill(0);
}

function draw() {
  // 背景色為 #e3d5ca
  background('#e3d5ca');

  // 只有在 playing === true 時才更新動畫幀
  if (playing) {
    // 更新第一個精靈幀
    frameTimer++;
    if (frameTimer >= frameDelay) {
      frameTimer = 0;
      currentFrame = (currentFrame + 1) % FRAMES_COUNT;
    }

    // 更新第二個精靈幀
    frameTimer2++;
    if (frameTimer2 >= frameDelay2) {
      frameTimer2 = 0;
      currentFrame2 = (currentFrame2 + 1) % FRAMES2_COUNT;
    }
  }

  const img1 = frames[currentFrame];
  const img2 = frames2[currentFrame2];

  // 決定角色高度並縮放（依視窗與圖像比例）
  const targetHeight = min(width, height) * 0.35; // 兩個角色共用適當比例
  const s1 = img1 ? targetHeight / img1.height : 1;
  const s2 = img2 ? targetHeight / img2.height : 1;

  // 計算顯示寬度（縮放後）
  const w1 = img1 ? img1.width * s1 : 0;
  const w2 = img2 ? img2.width * s2 : 0;
  const spacing = min(40, width * 0.03); // 兩角色間距，隨畫面縮放

  // 將兩個精靈作為一組水平置中，第二個在第一個的右邊
  const totalWidth = w1 + spacing + w2;
  const startX = (width - totalWidth) / 2;

  if (img1) {
    push();
    translate(startX + w1 / 2, height / 2);
    scale(s1);
    image(img1, 0, 0);
    pop();
  }

  if (img2) {
    push();
    // 第二個精靈位置：startX + w1 + spacing + w2/2
    translate(startX + w1 + spacing + w2 / 2, height / 2);
    scale(s2);
    image(img2, 0, 0);
    pop();
  }

  // 顯示提示文字與狀態
  noStroke();
  fill(0, 140);
  const status = playing ? '播放中' : '已暫停';
  text(`按 空白鍵 切換播放/暫停（目前：${status}）`, width / 2, height - 30);
}

function keyPressed() {
  // 按空白鍵切換播放/暫停
  if (key === ' ' || keyCode === 32) {
    playing = !playing;
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
