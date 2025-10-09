//used https://stackoverflow.com/questions/55015466/how-to-animate-the-canvas-with-js

const canvas = document.getElementById('drawing');
const ctx = canvas.getContext('2d');
const image = document.getElementById("pointer");
canvas.style.backgroundColor = 'white';
canvas.style.border= "2px solid black";
ctx.translate(canvas.width / 2, canvas.height / 2);
ctx.scale(1, -1);

function Mover(pos,trail,v, radius) {
    this.pos = pos
    this.trail = trail
    this.v = v
    this.radius = radius;

    this.draw = function() {
        ctx.beginPath();
        ctx.drawImage(image, this.pos[0]-5,this.pos[1]-5,10,10);
        ctx.fill();
        image.style.transform = "rotate:{}"
    }
    this.trace = function() {
      
        for (i of this.trail) {
            ctx.beginPath();  
            ctx.arc(i[0], i[1], this.radius-2, 0, Math.PI * 2);
            ctx.fillStyle = i[2];
            ctx.fill();
        }
      
    }

    this.update = function() { 
        console.log(this.trail.length);
        if (pen == true && new_ == true) {
          this.trail.push([...this.pos,ink])
        }
        this.draw();
        this.trace();
        
        
    }
    this.process = function() {
      if (keys[0].slice(0,7) == 'forward') {
        this.forward();
      }
      else if (keys[0].slice(0,4) == 'back') {
        this.back();
      }
      else if (keys[0].slice(0,5) == 'right') {
        theta -= Number(keys[0].slice(5)*0.01745329)
        keys= ['',0.0]
      }
      else if (keys[0].slice(0,4) == 'left') {
        theta += Number(keys[0].slice(4)*0.01745329)
        keys= ['',0.0]
      }
      else if (keys[0].slice(0,5) == 'penup') {
        pen = false
        keys= ['',0.0]
      }
      else if (keys[0].slice(0,7) == 'pendown') {
        pen = true
        keys= ['',0.0]
      }
      else if (keys[0].slice(0,6) == 'color-') {
        console.log(typeof keys[0].slice(6))
        ink = keys[0].slice(6)
        keys= ['',0.0]
      }

      else if (keys[0].slice(0,6) == 'circle') {
        this.circle();
      }
      else{new_ = false;}
      }

    this.forward = function() {
      let number = Number(keys[0].slice(7));
      let step = this.v/number
      if (keys[1] <= 1) {
        this.pos[0] += this.v*Math.cos(theta);
        this.pos[1] += this.v*Math.sin(theta);
        keys[1] += step;
      }
      if (keys[1] > 1) {
        keys= ['',0.0];
        new_ = false;
      }
    }

    this.back = function() {
      let number = Number(keys[0].slice(4));
      let step = this.v/number
      if (keys[1] <= 1) {
        this.pos[0] -= this.v*Math.cos(theta);
        this.pos[1] -= this.v*Math.sin(theta);
        keys[1] += step;
      }
      if (keys[1] >= 1) {
        keys= ['',0.0];
        new_ = false;
      }
    }

    this.circle = function() {
      let number = Number(keys[0].slice(6));
      let step = this.v/(number*Math.PI*2)
      console.log(keys[1],theta)
      if (keys[1] <= 1) {
        this.pos[0] += this.v*Math.cos(theta);
        this.pos[1] += this.v*Math.sin(theta);
        theta += this.v/number
        keys[1] += step;
      }
      if (keys[1] >= 1) {
        keys= ['',0.0];
        new_ = false;
      }
    }
  }
  

let keys = ['',0.0];

Mover.prototype.handleCommand = function() {
  let command = document.getElementById('command').value;
  event.preventDefault();
  keys = [command,0.0]
  document.getElementById('command').value = "";
  new_ = true

};

let new_ = false;
let theta = 0;
let posit = [0, 0];
let ink = 'red';
let mover = new Mover(posit,[posit,ink], 1, 3);
let pen = true;


function animate() {
    requestAnimationFrame(animate);
    mover.process();
    ctx.clearRect(-canvas.width / 2,-canvas.height / 2,canvas.width,canvas.height);
    mover.update();
}
animate();