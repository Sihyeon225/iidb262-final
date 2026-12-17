const elementsY = 50;

var charset = "SYNTHCLUB";

let font;

async function setup() {
  createCanvas(1200, 1200).parent("poster-sketch");
  font = await loadFont("./assets/DepartureMono-Regular.otf");
}

function draw() {
  background(255);

  var elements = 10;
  fill(0);
  noStroke();

  textFont(font);
  textAlign(CENTER, CENTER);
  textSize(height / elementsY / 1.5);

  for (let y = 0; y < elementsY; y++) {
    for (let x = 0; x < charset.length; x++) {
      let posY = map(y, 0, elementsY, 0, height);
      let magX = map(
        tan(radians(posY + frameCount * 0.5)),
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
