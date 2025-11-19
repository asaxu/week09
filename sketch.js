let angle, aSpeed, r,g,b,d;
let waveBall1, waveBall2;
function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(windowWidth, windowHeight);
  angleMode(DEGREES);
  angle = 0;
  aSpeed=5;
  //create new objects -- need to be the name of the class
  waveBall1 = new doubleBall();
  waveBall2 = new doubleBall();
}

function draw() {
background(220);
//FIRST OBJECT
d = sinMap(30,40);
r = sinMap(20,255);
g = sinMapa(100,150);
b = sinMap(50,50);

waveBall1.display(r,g,b,d);
waveBall1.update(4);
waveBall1.keepInCanvas();

//SECOND OBJECT
d = sinMap(10,80);
r = sinMap(200,255);
g = sinMapa(20,150);
b = sinMap(100,150);
waveBall2.display(r,g,b,d);
waveBall2.update(3);
waveBall2.keepInCanvas();

angle  += aSpeed;
}

//MY FUNCTIONS
function sinMap(start2,stop2){
  let myMap;
  myMap = map(sin(angle),-1,1,start2,stop2);
  return myMap;
}