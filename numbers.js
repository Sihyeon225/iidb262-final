const numberLayer = document.querySelector("#number-nodes");

new p5((p) => {
  // 배열에는 박스마다 표시할 숫자와 원래 위치 수정하기 편하게 여기에 적어둠
  const nodes = [
    { label: "13E89.98", x: 10, y: 5 },
    { label: "567.90", x: 517, y: 137 },
    { label: "228.95", x: -300, y: 300 },
    { label: "9000.00", x: 650, y: 310 },
    { label: "1337.52", x: -200, y: 430 },
    { label: "3415.78", x: 100, y: 250 },
    { label: "8715.32", x: 209, y: 480 },
  ];

  // 선을 어디서 시작해 어디서 끝낼지 적어둠
  const links = [
    [0, "bottomLeft", 1, "topLeft"], // 0번 박스의 왼쪽 아래에서 1번 박스의 왼쪽 위로 선을 그으라는 뜻
    [1, "bottomLeft", 6, "topLeft"],
    [2, "bottomLeft", 4, "bottomRight"],
    [2, "bottomLeft", 5, "topLeft"],
    [3, "bottomLeft", 4, "bottomRight"],
    [3, "bottomLeft", 6, "topLeft"],
  ];

  const boxHeight = 21; // 박스 높이
  const lime = "#fff"; // 색상
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

  p.setup = () => {
    // 캔버스를 만듦
    p.createCanvas(numberLayer.clientWidth, numberLayer.clientHeight);
    p.noiseSeed(79);

    // 영역이 커지거나 작아질 때 캔버스 크기도 갱신
    const observer = new ResizeObserver(() => {
      p.resizeCanvas(numberLayer.clientWidth, numberLayer.clientHeight);
    });
    observer.observe(numberLayer);
  };

  // 박스 움직임
  p.draw = () => {
    p.clear();

    // 전체 그래픽을 오른쪽에 배치하고 크기를 맞춤
    const layoutWidth = p.width * 0.7;
    const fit = Math.min(layoutWidth / 736, p.height / 569);
    // 그래픽을 몇 배 크기로 그릴지 정함. 코드의 기준 크기는 736 × 569. 가로에 맞춰야 하는 비율과 세로에 맞춰야 하는 비율 중 작은 값을 씀
    p.translate(
      p.width - layoutWidth + (layoutWidth - 736 * fit) / 2,
      (p.height - 569 * fit) / 2,
    );
    p.scale(fit);

    p.textFont("monospace");
    p.textSize(11);
    p.textStyle(p.BOLD);
    p.textAlign(p.LEFT, p.CENTER);

    // 박스마다 이번 프레임의 위치를 계산
    const time = p.millis() * 0.001 * 0.28;
    // nodes 배열에 있는 박스 7개를 하나씩 꺼내서 이번 프레임에 사용할 좌표가 담긴 새 배열 positions를 만듦
    const positions = nodes.map((node, index) => {
      // 시간을 넣어 박스가 얼마나 이동할지 구함
      const dx = reducedMotion.matches
        ? 0
        : (p.noise(time, 3 + index * 13.7) - 0.5) * 76;
      const dy = reducedMotion.matches
        ? 0
        : (p.noise(time, 9 + index * 13.7) - 0.5) * 56;

      return {
        ...node,
        x: node.x + dx,
        y: node.y + dy,
        width: Math.ceil(22 + p.textWidth(node.label)),
      };
    });

    p.stroke("#fff");
    p.strokeWeight(1);

    // 새 위치를 기준으로 선을 연결
    for (const [from, fromCorner, to, toCorner] of links) {
      const start = corner(positions[from], fromCorner);
      const end = corner(positions[to], toCorner);
      p.line(start.x, start.y, end.x, end.y);
    }

    // 선 위에 박스와 숫자를 그리기
    for (const node of positions) {
      p.stroke(lime);
      p.fill(0);
      p.rect(node.x, node.y, node.width, boxHeight);

      p.noStroke();
      p.fill(lime);
      p.rect(node.x, node.y, 14, boxHeight);

      p.fill(255);
      p.text(node.label, node.x + 18, node.y + boxHeight / 2);
    }
  };

  function corner(node, side) {
    return {
      x: node.x + (side === "bottomRight" ? node.width : 0),
      y: node.y + (side === "topLeft" ? 0 : boxHeight),
    };
  }
}, numberLayer);
