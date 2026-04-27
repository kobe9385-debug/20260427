let capture;

function setup() {
  // 建立全螢幕畫布
  createCanvas(windowWidth, windowHeight);
  
  // 建立攝像頭擷取，並隱藏預設的 DOM 元素
  capture = createCapture(VIDEO);
  capture.hide();
}

function draw() {
  // 設定深灰色背景
  background(30);

  // 計算顯示大小為畫布的 50%
  let targetW = width * 0.5;
  let targetH = height * 0.5;

  // 計算置中座標
  let x = (width - targetW) / 2;
  let y = (height - targetH) / 2;

  // 將攝像頭影像繪製到畫布上
  image(capture, x, y, targetW, targetH);
}

function windowResized() {
  // 當瀏覽器視窗大小改變時，同步更新畫布大小
  resizeCanvas(windowWidth, windowHeight);
}
