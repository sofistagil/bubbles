class Bubble {
  constructor(x, y, r, c) {
    this.pos = createVector(x, y);
    this.vel = p5.Vector.random2D();
    this.vel.mult(random(2, 4));
    // this.vel = createVector(0, 0);
    this.acc = createVector(0, gravity);
    this.r = r;
    this.mass = this.r * this.r;
    this.c = c;
    
    this.angle = 0;
    this.angleV = 0;
    
    this.sleep = false;
  }
  
  update() {
    if (!this.sleep) {
      this.vel.add(this.acc);
      this.angleV += this.vel.x * 0.002; 
      this.angleV *= 0.95;
      this.angle += this.angleV;
      this.pos.add(this.vel);
      this.bounds();
      
      if (this.pos.y + this.r >= height && abs(this.vel.y) < 0.5 && abs(this.vel.x) < 0.1) {
        this.vel.set(0, 0);
        this.pos.y = height - this.r;
        this.sleep = true;
      }
    }
    
  }
  
  bounds() {
    if (this.pos.y + this.r >= height) {
      this.pos.y = height - this.r;
      this.vel.y *= -restitution;
    } else if (this.pos.y - this.r <= 0) {
      this.pos.y = this.r;
      this.vel.y *= -restitution;
    }
    
    if (this.pos.x + this.r >= width) {
      this.pos.x = width - this.r;
      this.vel.x *= -restitution;
    } else if (this.pos.x - this.r <= 0) {
      this.pos.x = this.r;
      this.vel.x *= -restitution;
    }
  }
  
  display() {
    push();
    translate(this.pos.x, this.pos.y);
    rotate(this.angle);
    // Body
    noStroke();
    fill(this.c);
    ellipse(0, 0, this.r*2);
    
    pop();
    
  }
  
  collide(other) {
    let distAB = p5.Vector.sub(other.pos, this.pos);
    let distABMag = distAB.mag();
    let minDist = this.r + other.r;

    if (distABMag < minDist) {
      let overlap = minDist - distABMag;
      let n = distAB.copy().normalize();

      // Correcting positions so they don't overlap
      let correction = p5.Vector.mult(n, overlap/2);
      this.pos.sub(correction);
      other.pos.add(correction);

      // Finding new velocities
      // Finding a relative velocity and a separation velocity
      let relativeVel = p5.Vector.sub(other.vel, this.vel);
      let separationVel = relativeVel.dot(n);
      if (separationVel < 0) {
        let e = restitution;
        let invMassA = 1 / this.mass;
        let invMassB = 1 / other.mass;

        // Impulse magnitude
        let j = -(1 + e) * separationVel / (invMassA + invMassB);
        let impulse = p5.Vector.mult(n, j);
        let impulseA = p5.Vector.mult(impulse, invMassA);
        let impulseB = p5.Vector.mult(impulse, invMassB);

        this.vel.sub(impulseA);
        other.vel.add(impulseB);

      } 

    } 
  }
  
  offScreen() {
    if (this.pos.y - this.r > height || this.pos.x - this.r > width || this.pos.x + this.r < 0) {
      return true;
    } else {
      return false;
    }
  }
  
}