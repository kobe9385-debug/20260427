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
  
  // 建立攝像頭擷取，並在準備好時啟動偵測
  capture = createCapture(VIDEO, () => {
    console.log("Camera ready");
    // 開始偵測手勢
    handPose.detectStart(capture, gotHands);
  });
  
  capture.size(640, 480);
  // 關鍵：確保在手機瀏覽器上影片能正確內嵌播放，不會跳出全螢幕或停止
  capture.elt.setAttribute('playsinline', '');
  capture.hide();
}

function gotHands(results) {
  hands = results;
}

function draw() {
  // 設定深灰色背景
  background(30);

  // 加上鏡像翻轉效果，讓手機操作更直覺
  push();
  translate(width, 0);
  scale(-1, 1);

  // 將攝像頭影像延伸至整個畫布
  image(capture, 0, 0, width, height);

  // 繪製手部關鍵點 0 到 4 的連線
  for (let i = 0; i < hands.length; i++) {
    let hand = hands[i];

    // 定義每一根手指的關鍵點編號群組
    let fingerIndices = [
      [0, 1, 2, 3, 4],     // 大拇指
      [5, 6, 7, 8],        // 食指
      [9, 10, 11, 12],     // 中指
      [13, 14, 15, 16],    // 無名指
      [17, 18, 19, 20]     // 小指
    ];

    // 遍歷每一根手指並繪製線條
    for (let finger of fingerIndices) {
      noFill();
      stroke(0, 255, 0); // 設定線條為綠色
      strokeWeight(5);   // 設定線條寬度
      beginShape();
      for (let idx of finger) {
        let keypoint = hand.keypoints[idx];
        // 將偵測座標映射到整個畫布寬高
        let mappedX = map(keypoint.x, 0, 640, 0, width);
        let mappedY = map(keypoint.y, 0, 480, 0, height);
        vertex(mappedX, mappedY);
      }
      endShape();

      // 繪製指尖火光效果 (每個手指陣列的最後一個點)
      let tip = hand.keypoints[finger[finger.length - 1]];
      let tipX = map(tip.x, 0, 640, 0, width);
      let tipY = map(tip.y, 0, 480, 0, height);
      
      // 產生多層隨機圓形模擬火焰跳動
      for (let k = 0; k < 8; k++) {
        fill(255, random(50, 200), 0, 150); // 隨機橘紅色系，帶透明度
        noStroke();
        let fireSize = random(15, 40);
        ellipse(tipX + random(-10, 10), tipY - random(0, 25), fireSize);
      }
      fill(255, 255, 200); // 火焰核心（淡黃色）
      circle(tipX, tipY, 10);
    }
  }
  pop();

  // 在畫布中間新增文字
  fill(255, 255, 0); // 設定文字顏色為黃色，增加辨識度
  stroke(0);         // 加入黑色外框讓文字在影像上更清楚
  strokeWeight(2);
  textSize(32);      // 設定文字大小
  textAlign(CENTER, TOP);
  text("414730209李O鈞", width / 2, 20);

  // 除錯用：顯示目前偵測到的手部數量
  fill(255);
  noStroke();
  textSize(16);
  textAlign(LEFT, TOP);
  text("Hands detected: " + hands.length, 20, 20);
}

function windowResized() {
  // 當瀏覽器視窗大小改變時，同步更新畫布大小
  resizeCanvas(windowWidth, windowHeight);
}
