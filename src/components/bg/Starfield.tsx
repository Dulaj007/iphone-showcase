import { useEffect, useRef } from "react"; 

/**
 * Starfield Component
 * --------------------------------------------------
 * Animated starfield canvas with slow twinkling stars
 * and occasional soft asteroid (shooting star) streaks.
 * Optimized for performance and responsive resizing.
 */
const Starfield: React.FC = () => {
  // Canvas reference
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Helper functions for dynamic canvas dimensions
    const canvasWidth = () => canvas?.width || window.innerWidth;
    const canvasHeight = () => canvas?.height || window.innerHeight;

    /** 
     * 🌟 Star Class
     * ------------------------------------------------
     * Represents an individual star with position, size,
     * color, twinkle effect, and optional movement.
     */
    class Star {
      x!: number;
      y!: number;
      radius!: number;
      alpha!: number;
      color!: string;
      twinkleSpeed!: number;
      speedX!: number;
      speedY!: number;
      moving!: boolean;

      constructor(moving = true) {
        this.moving = moving;
        this.reset();
      }

      /** Randomly select a color for the star */
      private getStarColor(): string {
        const colors = ["#ffffff", "#ffe9c4", "#d4fbff", "#fff5e1", "#ffbb93", "#aa8068", "#fde5d6"];
        return colors[Math.floor(Math.random() * colors.length)];
      }

      /** Initialize or reset star properties */
      reset() {
        this.x = Math.random() * canvasWidth();
        this.y = Math.random() * canvasHeight();
        this.radius = Math.random() * 1.5 + 0.5;
        this.alpha = Math.random() * 0.8 + 0.1;
        this.color = this.getStarColor();
        this.twinkleSpeed = Math.random() * 0.0015 + 0.001;

        if (this.moving) {
          this.speedX = (Math.random() - 0.5) * 0.08;
          this.speedY = (Math.random() - 0.5) * 0.08;
        } else {
          this.speedX = 0;
          this.speedY = 0;
        }
      }

      /** Update star position and twinkle alpha */
      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.moving) {
          // Wrap around screen edges
          if (this.x < 0) this.x = canvasWidth();
          if (this.x > canvasWidth()) this.x = 0;
          if (this.y < 0) this.y = canvasHeight();
          if (this.y > canvasHeight()) this.y = 0;
        }

        // Twinkle effect
        this.alpha += this.twinkleSpeed;
        if (this.alpha > 1 || this.alpha < 0.1) this.twinkleSpeed = -this.twinkleSpeed;
      }

      /** Render the star on canvas */
      draw(ctx: CanvasRenderingContext2D) {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, 2 * Math.PI);
        const r = parseInt(this.color.slice(1, 3), 16);
        const g = parseInt(this.color.slice(3, 5), 16);
        const b = parseInt(this.color.slice(5, 7), 16);
        ctx.fillStyle = `rgba(${r},${g},${b},${this.alpha})`;
        ctx.fill();
      }
    }

    /** 
     * 🌠 Asteroid (Shooting Star) Class
     * ------------------------------------------------
     * Represents a diagonal moving streak with fade-in/out
     * effect for occasional dynamic background.
     */
    class Asteroid {
      x: number;
      y: number;
      length: number;
      speed: number;
      angle: number;
      alpha: number;
      fadeIn: boolean;
      color: string;
      active: boolean;

      constructor() {
        // Spawn anywhere in upper-left to bottom-right diagonal zone
        const spawnRatioX = Math.random();
        const spawnRatioY = Math.random();

        this.x = canvasWidth() * spawnRatioX * 0.9;
        this.y = canvasHeight() * spawnRatioY * 0.9;

        this.length = Math.random() * 25 + 30;
        this.speed = Math.random() * 0.7 + 0.4;
        this.angle = Math.PI / 4 + (Math.random() * 0.08 - 0.04); // ~45° diagonal

        this.alpha = 0;
        this.fadeIn = true;
        this.color = "rgba(255, 255, 255, 0.5)";
        this.active = true;
      }

      /** Update asteroid position and opacity */
      update() {
        this.x += Math.cos(this.angle) * this.speed;
        this.y += Math.sin(this.angle) * this.speed;

        // Smooth fade in/out
        if (this.fadeIn) {
          this.alpha += 0.005;
          if (this.alpha >= 0.25) this.fadeIn = false;
        } else {
          this.alpha -= 0.001;
          if (this.alpha <= 0) this.active = false;
        }
      }

      /** Render the asteroid on canvas */
      draw(ctx: CanvasRenderingContext2D) {
        if (!this.active || this.alpha <= 0) return;

        const endX = this.x - Math.cos(this.angle) * this.length;
        const endY = this.y - Math.sin(this.angle) * this.length;

        // Gradient trail
        const grad = ctx.createLinearGradient(this.x, this.y, endX, endY);
        grad.addColorStop(0, `rgba(255,255,255,${this.alpha})`);
        grad.addColorStop(0.6, `rgba(255,255,255,${this.alpha * 0.3})`);
        grad.addColorStop(1, `rgba(255,255,255,0)`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(endX, endY);
        ctx.stroke();

        // Glow effect at leading edge
        const glow = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, 4);
        glow.addColorStop(0, `rgba(255,255,255,${this.alpha * 0.8})`);
        glow.addColorStop(1, `rgba(255,255,255,0)`);
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(this.x, this.y, 4, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    /** ------------------------------------------------
     * Canvas Setup
     * ------------------------------------------------
     * Initialize canvas size and create star and asteroid arrays.
     */
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let stars: Star[] = [];
    for (let i = 0; i < 300; i++) stars.push(new Star(true));  // moving stars
    for (let i = 0; i < 150; i++) stars.push(new Star(false)); // static stars

    let asteroids: Asteroid[] = [new Asteroid()]; // initial asteroid

    /** ------------------------------------------------
     * Animation Loop
     * ------------------------------------------------
     * Updates stars and asteroids every frame and handles
     * periodic asteroid creation.
     */
    let lastAsteroidTime = 0;
    let nextAsteroidDelay = 2000 + Math.random() * 3000; // 2–5s delay

    const animate = (time: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update and draw stars
      stars.forEach((star) => {
        star.update();
        star.draw(ctx);
      });

      // Spawn new asteroid if delay elapsed
      if (time - lastAsteroidTime > nextAsteroidDelay && asteroids.length < 1) {
        asteroids.push(new Asteroid());
        lastAsteroidTime = time;
        nextAsteroidDelay = 2000 + Math.random() * 3000;
      }

      // Update and draw asteroids, remove inactive
      for (let i = asteroids.length - 1; i >= 0; i--) {
        const a = asteroids[i];
        a.update();
        a.draw(ctx);
        if (!a.active) asteroids.splice(i, 1);
      }

      requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);

    /** ------------------------------------------------
     * Responsive Resize Handling
     * ------------------------------------------------
     * Reinitialize stars and canvas on window resize.
     */
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      stars = [];
      for (let i = 0; i < 300; i++) stars.push(new Star(true));
      for (let i = 0; i < 150; i++) stars.push(new Star(false));
      asteroids = [];
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none bg-[var(--color-bg-star)] z-0"
    />
  );
};

export default Starfield;
