import React, { useEffect, useRef } from 'react';

export default function FluidBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    // 1. Set canvas to full window size initially
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particles = [];
    const particleCount = 1000; // Number of flow particles (adjusted for better performance)

    // 2. Handle browser window resize dynamically
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Particle Class
    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = 0; // Velocity X
        this.vy = 0; // Velocity Y
        this.size = Math.random() * 2 + 1; // Size of particle
        
        // Soft blue/cyan palette to create a high-tech glowing look
        this.color = `hsl(${Math.random() * 60 + 190}, 100%, 50%)`; 
        this.friction = 0.95; // Simulates fluid drag (water/air resistance)
      }

      update(mouseX, mouseY) {
        // Calculate distance from mouse
        const dx = mouseX - this.x;
        const dy = mouseY - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        // FIX: Prevent division-by-zero NaN bug if distance is exactly 0
        if (distance > 0) {
          const forceDirectionX = dx / distance;
          const forceDirectionY = dy / distance;

          const maxDistance = 180; // Distance at which mouse starts pulling particles
          
          if (distance < maxDistance) {
            // Stronger pull when closer to mouse
            const force = (maxDistance - distance) / maxDistance;
            this.vx += forceDirectionX * force * 1.5;
            this.vy += forceDirectionY * force * 1.5;
          }
        }

        // Apply velocity & friction
        this.vx *= this.friction;
        this.vy *= this.friction;
        this.x += this.vx;
        this.y += this.vy;

        // Wrap around screen boundaries
        if (this.x < 0) this.x = canvas.width;
        if (this.x > canvas.width) this.x = 0;
        if (this.y < 0) this.y = canvas.height;
        if (this.y > canvas.height) this.y = 0;
      }

      draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Initialize particle array
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    // Default mouse coordinates to middle of screen
    let mouseX = canvas.width / 2;
    let mouseY = canvas.height / 2;

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    
    // Track mouse events globally on the window
    window.addEventListener('mousemove', handleMouseMove);

    // Animation Loop
    const animate = () => {
      // Clear canvas every frame to draw updated particle positions
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach(particle => {
        particle.update(mouseX, mouseY);
        particle.draw();
      });

      requestAnimationFrame(animate);
    };

    animate();

    // 3. Cleanup event listeners on component unmount
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    // position fixed & z-index -10 ensures this sits as a background layer
    <div className="fixed inset-0 w-full h-full -z-10 bg-slate-950 pointer-events-none">
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
}
