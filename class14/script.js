function setup() {
	let cnv = createCanvas(windowWidth, windowHeight);
	cnv.parent('p5canvas')
}

function draw() {
	noFill()
	stroke("red")
	rect(mouseX, mouseY, 20, 20)
}