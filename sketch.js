let capture;
let handPose;
let hands = [];

function preload() {
  // 載入 ml5 手勢偵測模型
  handPose = ml5.handPose();
}

function setup() {
  // 建立全螢幕畫布
  createCanvas(windowWidth, windowHeight);
  
  // 建立攝像頭擷取，並隱藏預設的 DOM 元素
  capture = createCapture(VIDEO);
  capture.size(640, 480);
  // 關鍵：確保在手機瀏覽器上影片能正確內嵌播放，不會跳出全螢幕或停止
  capture.elt.setAttribute('playsinline', '');
  capture.hide();

  // 開始偵測手勢
  handPose.detectStart(capture, gotHands);
}

function gotHands(results) {
  hands = results;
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

  // 加上鏡像翻轉效果，讓手機操作更直覺
  push();
  translate(width, 0);
  scale(-1, 1);

  // 將攝像頭影像繪製到畫布上
  image(capture, x, y, targetW, targetH);

  // 繪製手部關鍵點 0 到 4 的連線
  for (let i = 0; i < hands.length; i++) {
    let hand = hands[i];
    noFill();
    stroke(0, 255, 0); // 設定線條顏色為綠色
    strokeWeight(5);
    beginShape();
    for (let j = 0; j <= 4; j++) {
      let keypoint = hand.keypoints[j];
      // 將攝像頭原始座標映射到畫布上顯示的對應位置
      let mappedX = map(keypoint.x, 0, capture.width, x, x + targetW);
      let mappedY = map(keypoint.y, 0, capture.height, y, y + targetH);
      vertex(mappedX, mappedY);
    }
    endShape();
  }
  pop();
}

function windowResized() {
  // 當瀏覽器視窗大小改變時，同步更新畫布大小
  resizeCanvas(windowWidth, windowHeight);
}
