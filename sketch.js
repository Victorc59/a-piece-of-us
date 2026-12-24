
function setup() {
  // Fills the entire browser window
  createCanvas(windowWidth, windowHeight);
}

function draw() {

  // ===== SCROLLING =====

  // Calculates the total scrollable distance
  let scrollHeight = document.documentElement.scrollHeight - windowHeight;

  // Calculates the percentage scrolled down
  let progress = window.scrollY / max(scrollHeight, 1);

  // Keeps progress between zero and one
  progress = constrain(progress, 0, 1);


  // ===== SKY COLORS =====

  // Defines the subtle sunset colors
  let sunsetTop = color(8, 11, 32);
  let sunsetBottom = color(90, 48, 60);

  // Defines the darker nighttime colors
  let nightTop = color(5, 8, 25);
  let nightBottom = color(25, 15, 45);

  // Blends colors according to scrolling
  let topColor = lerpColor(sunsetTop, nightTop, progress);
  let bottomColor = lerpColor(sunsetBottom, nightBottom, progress);


  // ===== CURVED SKY GRADIENT =====

  // Sets the darkest background color
  background(topColor);

  // Removes outlines from all shapes
  noStroke();

  // Creates overlapping curved gradient layers
  for (let i = 300; i > 0; i--) {

    // Calculates the current blending amount
    let amount = map(i, 300, 0, 0, 1);

    // Blends the two sky colors
    fill(lerpColor(topColor, bottomColor, amount));

    // Draws increasingly smaller curved ellipses
    ellipse(
      width / 2,
      height * 1.1,
      width * 3 * i / 300,
      height * 2.5 * i / 300
    );
  }


  // ===== SMALL STARS =====

  // Increases star brightness while scrolling
  let brightness = map(progress, 0, 1, 40, 255);

  // Sets white with adjustable opacity
  fill(255, brightness);

  // Draws stars using relative coordinates
  circle(width * 0.06, height * 0.08, 3);
  circle(width * 0.15, height * 0.18, 4);
  circle(width * 0.25, height * 0.10, 3);
  circle(width * 0.35, height * 0.26, 4);
  circle(width * 0.44, height * 0.14, 3);
  circle(width * 0.54, height * 0.07, 4);
  circle(width * 0.64, height * 0.30, 3);
  circle(width * 0.74, height * 0.16, 4);
  circle(width * 0.94, height * 0.08, 3);
  circle(width * 0.85, height * 0.40, 4);

  circle(width * 0.12, height * 0.50, 3);
  circle(width * 0.31, height * 0.44, 4);
  circle(width * 0.56, height * 0.56, 3);
  circle(width * 0.69, height * 0.70, 4);
  circle(width * 0.91, height * 0.64, 3);
  circle(width * 0.22, height * 0.76, 4);
  circle(width * 0.40, height * 0.90, 3);
  circle(width * 0.81, height * 0.86, 4);

  circle(width * 0.08, height * 0.35, 2);
  circle(width * 0.28, height * 0.65, 2);
  circle(width * 0.47, height * 0.38, 3);
  circle(width * 0.62, height * 0.82, 2);
  circle(width * 0.78, height * 0.48, 3);
  circle(width * 0.96, height * 0.92, 2);
  circle(width * 0.33, height * 0.05, 2);
  circle(width * 0.72, height * 0.04, 3);
  circle(width * 0.04, height * 0.85, 2);
  circle(width * 0.52, height * 0.74, 3);


  // ===== LARGER STARS =====

  // Sets a soft lavender color
  fill(230, 220, 255, brightness);

  // Draws larger stars for variation
  circle(width * 0.19, height * 0.32, 5);
  circle(width * 0.50, height * 0.24, 6);
  circle(width * 0.88, height * 0.54, 5);
  circle(width * 0.10, height * 0.68, 6);


  // ===== MOON MOVEMENT =====

  // Moves moon from right to left
  let moonX = map(progress, 0, 1,
                  width * 0.85, width * 0.15);

  // Moves moon along curved path
  let moonY = height * 0.28 -
              sin(progress * PI) * height * 0.15;


  // ===== MOON GLOW =====

  // Creates the faint outer glow
  fill(255, 240, 210, 6);
  circle(moonX, moonY, 110);

  // Creates a brighter middle glow
  fill(255, 240, 210, 12);
  circle(moonX, moonY, 90);

  // Creates the brightest inner glow
  fill(255, 240, 210, 18);
  circle(moonX, moonY, 75);


  // ===== MOON =====

  // Sets a soft cream color
  fill(230, 223, 211);

  // Draws the moon above its glow
  circle(moonX, moonY, 52);
}


// Adjusts canvas when window resizes
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
