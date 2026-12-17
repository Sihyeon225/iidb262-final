const elementsY = 50;

var charset = "SYNTHCLUB";

let font;

async function setup() {
  createCanvas(1200, 1200).parent("poster-sketch");
  font = await loadFont("./assets/DepartureMono-Regular.otf");
}

function draw() {
  clear();

  var elements = 10;
  fill(255);
  noStroke();

  textFont(font);
  textAlign(CENTER, CENTER);
  textSize(height / elementsY / 2.2);

  for (let y = 0; y < elementsY; y++) {
    for (let x = 0; x < charset.length; x++) {
      let posY = map(y, 0, elementsY, 0, height);
      let magX = map(
        tan(radians(posY + frameCount * 0.3)),
        -1,
        1,
        -width * 0.3,
        width * 0.3,
      );
      let posX = map(x, 0, charset.length, -magX, magX);

      let selector = x;

      push();
      translate(width / 2 + posX, posY);
      text(charset[selector], 0, 0);
      pop();
    }
  }
}

// 점
const poster = document.querySelector(".wrapper");
const trail = document.querySelector("#mouse-trail");
const spacing = 100; // 도트 사이 간격(px)
let lastDot = null;

function addDot(x, y) {
  const dot = document.createElement("span");
  dot.className = "mouse-dot";
  dot.style.left = `${x}px`;
  dot.style.top = `${y}px`;
  trail.append(dot);
  lastDot = { x, y };
}

poster.onmousemove = (event) => {
  const area = trail.getBoundingClientRect();
  const x = event.clientX - area.left;
  const y = event.clientY - area.top;

  if (lastDot === null) {
    addDot(x, y);
    return;
  }

  const start = lastDot;
  const dx = x - start.x;
  const dy = y - start.y;
  const distance = Math.hypot(dx, dy);

  for (let step = spacing; step <= distance; step += spacing) {
    addDot(start.x + dx * (step / distance), start.y + dy * (step / distance));
  }
};

poster.onmouseleave = () => {
  lastDot = null;
};

// 네모 그리드
const grid = document.querySelector("#square-grid");

new p5((p) => {
  const baseWidth = 1440;
  const baseSpacing = 22;
  const sizeFactor = 0.1;

  p.setup = () => {
    p.createCanvas(grid.clientWidth, grid.clientHeight);
    p.rectMode(p.CENTER);

    new ResizeObserver(() => {
      p.resizeCanvas(grid.clientWidth, grid.clientHeight);
    }).observe(grid);
  };

  p.draw = () => {
    const spacing = baseSpacing * Math.min(p.width / baseWidth, 1);

    p.background(50);
    p.noStroke();
    p.fill(0);

    // 왼쪽 하단의 중심
    const radius = spacing / sizeFactor;
    const leftX = radius + 12;
    const leftY = p.height - radius - 12;

    // 오른쪽 상단의 중심
    const rightX = p.width * 0.8;
    const rightY = p.height * 0.18;

    for (let x = spacing / 2; x < p.width + spacing; x += spacing) {
      for (let y = spacing / 2; y < p.height + spacing; y += spacing) {
        const leftDistance = p.dist(x, y, leftX, leftY);
        const rightDistance = p.dist(x, y, rightX, rightY);
        const size = Math.min(leftDistance, rightDistance) * sizeFactor;

        p.rect(x, y, size, size);
      }
    }
  };
}, grid);
