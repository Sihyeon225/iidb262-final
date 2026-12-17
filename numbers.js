const numberLayer = document.querySelector("#number-nodes");

new p5((p) => {
  const nodes = [
    { label: "13E89.98", x: 10, y: 10 },
    { label: "567.90", x: 517, y: 137 },
    { label: "228.95", x: -300, y: 300 },
    { label: "9000.00", x: 650, y: 310 },
    { label: "1337.52", x: -200, y: 430 },
    { label: "3415.78", x: 100, y: 250 },
    { label: "8715.32", x: 209, y: 480 },
  ];

  const links = [
    [0, "bottomLeft", 1, "topLeft"],
    [1, "bottomLeft", 6, "topLeft"],
    [2, "bottomLeft", 4, "bottomRight"],
    [2, "bottomLeft", 5, "topLeft"],
    [3, "bottomLeft", 4, "bottomRight"],
    [3, "bottomLeft", 6, "topLeft"],
  ];

  const boxHeight = 21;
  const lime = "#fff";
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

  p.setup = () => {
    p.createCanvas(numberLayer.clientWidth, numberLayer.clientHeight);
    p.noiseSeed(79);

    const observer = new ResizeObserver(() => {
      p.resizeCanvas(numberLayer.clientWidth, numberLayer.clientHeight);
    });
    observer.observe(numberLayer);
  };

  p.draw = () => {
    p.clear();

    const layoutWidth = p.width * 0.7;
    const fit = Math.min(layoutWidth / 736, p.height / 569);
    p.translate(
      p.width - layoutWidth + (layoutWidth - 736 * fit) / 2,
      (p.height - 569 * fit) / 2,
    );
    p.scale(fit);

    p.textFont("monospace");
    p.textSize(11);
    p.textStyle(p.BOLD);
    p.textAlign(p.LEFT, p.CENTER);

    const time = p.millis() * 0.001 * 0.28;
    const positions = nodes.map((node, index) => {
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

    for (const [from, fromCorner, to, toCorner] of links) {
      const start = corner(positions[from], fromCorner);
      const end = corner(positions[to], toCorner);
      p.line(start.x, start.y, end.x, end.y);
    }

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
