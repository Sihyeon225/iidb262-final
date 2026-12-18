const elementsY = 50; // 50행

var charset = "SYNTHCLUB"; // 변수, 글자

let font; // 폰트 변수

async function setup() {
  createCanvas(1200, 1200).parent("poster-sketch");
  font = await loadFont("./assets/DepartureMono-Regular.otf");
}

function draw() {
  clear(); // 투명 배경

  var elements = 10;
  fill(255); // 글자 흰색
  noStroke();

  textFont(font); // 폰트 변수 가져오기
  textAlign(CENTER, CENTER); // 가운데 배치
  textSize(height / elementsY / 2.2); // 행사이의 간격, 텍스트 사이즈 줄이기

  for (let y = 0; y < elementsY; y++) {
    // 50행 될 때까지 계속 반복
    for (let x = 0; x < charset.length; x++) {
      let posY = map(y, 0, elementsY, 0, height); // (0, 0, 50, 0, 1200) 줄 번호가 1 늘어날 때마다 위치는 1200 ÷ 50 = 24px씩 내려감
      // 행마다 달라지는 가로 폭
      let magX = map(
        tan(radians(posY + frameCount * 0.3)),
        -1,
        1,
        -width * 0.3,
        width * 0.3,
      );
      // 글자 인덱스 x를 -magX ~ +magX 범위로 변환해 글자들을 가로로 균등하게 펼칩니다. 폭이 magX에 따라 달라지므로, 행마다 간격이 다르게 됩니다.
      let posX = map(x, 0, charset.length, -magX, magX);
      // 그리기
      let selector = x;

      // 다른 글자에 영향을 주지 않도록
      push();
      translate(width / 2 + posX, posY);
      text(charset[selector], 0, 0); // 화면 가운데(width/2)를 기준으로 posX만큼 옮긴 위치로 이동합니다.
      pop();
    }
  }
  // 반복문으로 SYNTHCLUB을 50줄에 배치했습니다. 각 줄의 세로 위치는 고정하고, 줄의 높이와 현재 프레임을 이용해 가로 간격만 다시 계산했습니다. 그래서 같은 순간에도 어떤 줄은 넓게 퍼지고 어떤 줄은 가운데로 모입니다.
  // y 줄 50행 만들 때까지 반복, x 그 줄에서 몇번째 글자인지 SYNTHCLUB을 한 글자씩
}

// 네모 그리드
const grid = document.querySelector("#square-grid");

new p5((p) => {
  // 그냥 적으면 setup, draw 겹쳐서 앞에 p가 붙음
  const baseWidth = 1440;
  const baseSpacing = 22; // 그리드에서 네모 중심끼리 얼마나 떨어져 있는지 정하는 기준값
  const sizeFactor = 0.1; // 각 네모의 한 변은 두 기준점 중 가까운 쪽까지 거리의 10%로

  p.setup = () => {
    p.createCanvas(grid.clientWidth, grid.clientHeight);
    p.rectMode(p.CENTER); // 네모 중심으로

    // 그리드 영역의 크기에 맞춰 캔버스를 만들고, 영역 크기가 바뀌면 ResizeObserver로 감지해서 캔버스도 같이 조절
    new ResizeObserver(() => {
      p.resizeCanvas(grid.clientWidth, grid.clientHeight);
    }).observe(grid);
  };

  p.draw = () => {
    // 캔버스 너비에 맞춰 격자 간격을 정함
    const spacing = baseSpacing * Math.min(p.width / baseWidth, 1);

    // p.background(50);
    p.clear(); // 투명하게
    p.noStroke(); // 네모 테두리선 없이
    p.fill(0, 25); //투명도

    // 왼쪽 하단의 중심
    const radius = spacing / sizeFactor;
    const leftX = radius + 12;
    const leftY = p.height - radius - 12;

    // 오른쪽 상단의 중심
    const rightX = p.width * 0.8;
    const rightY = p.height * 0.18;

    // 각 격자점에서 가장 가까운 기준점까지의 거리로 크기를 정함
    // 두 for문은 격자점을 하나씩 방문.
    for (let x = spacing / 2; x < p.width + spacing; x += spacing) {
      for (let y = spacing / 2; y < p.height + spacing; y += spacing) {
        // spacing / 2부터 시작-> 간격이 22px이면 첫 중심은 (11, 11)이고, 이후 가로와 세로로 각각 22px씩 이동
        const leftDistance = p.dist(x, y, leftX, leftY);
        const rightDistance = p.dist(x, y, rightX, rightY);
        const size = Math.min(leftDistance, rightDistance) * sizeFactor;

        p.rect(x, y, size, size);
      }
    }
  };
}, grid);

// 화면 너비에 따라 격자 간격을 조절하고, 왼쪽 아래와 오른쪽 위에 기준점을 하나씩 뒀습니다. 각 격자점에서 더 가까운 기준점까지의 거리를 구한 뒤, 그 거리의 10%를 정사각형 한 변의 길이로 사용했습니다. 그래서 두 기준점 주변에는 작은 네모가 모이고, 두 지점에서 멀어질수록 네모가 커집니다.
