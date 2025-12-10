/*
----- Coding by Patt Vira and modified by Sofistagil -----

Connect with Patt: @pattvira
https://www.pattvira.com/
----------------------------------------
*/

let gravity = 0.3;
let restitution = 0.5;
let bubbles = []; let num = 1;
let colorPalette = ["#ce2a61ff","#2f8194ff", "#F9A825", "#1d40b1ff"];


let lines = ["", "", "", "", ""];
let font; let fontSize = 50;
let margin = 20; let t = 0;

async function setup() {
  createCanvas(400, 400);
  
  font = await loadFont("https://fonts.googleapis.com/css2?family=Google+Sans+Code:ital,wght@0,300..800;1,300..800&display=swap");
  textFont(font);
  
  for (let i=0; i<num; i++) {
    let x = random(0, width/2);
    let y = random(-300, -100); 
    let r = random(30, 70);
    let c = random(colorPalette);
    bubbles.push(new Bubble(x, y, r, c));
  }
  
}

function mousePressed() {
  let x = mouseX;
  let y = mouseY; 
  let r = random(30, 70);
  let c = random(colorPalette);
  bubbles.push(new Bubble(x, y, r, c));
}

function draw() {
  background("#c3b9bcff");
  t = millis() * 0.002;
  
  if (random() < 0.01) {
    let x = random(0, width/2);
    let y = random(-300, -100); 
    let r = random(30, 70);
    let c = random(colorPalette);
    bubbles.push(new Bubble(x, y, r, c));
  }
  
  
  for (let i=0; i<bubbles.length; i++) {
    for (let j=i+1; j<bubbles.length; j++) {
      let bubbleA = bubbles[i];
      let bubbleB = bubbles[j];
      bubbleA.collide(bubbleB);
    }
  }
  
  for (let i=bubbles.length-1; i>= 0; i--) {
    bubbles[i].update();
    bubbles[i].display();
    
    if (bubbles[i].offScreen()) {
      bubbles.splice(i, 1);
    }
  }
  
  displayText();
}

function displayText() {
  for (let i=0; i<lines.length; i++) {
    let phase = map(i, 0, lines.length-1, 0, TWO_PI);
    let w = map(sin(t + phase), -1, 1, 300, 800);
    textWeight(w);
    textSize(fontSize);
    let x = margin; 
    let y = height - margin - (lines.length - i) * fontSize;
    text(lines[i], x, y);
  }
}
