/* ==========================================================================
   GARDEN-MOTION.JS - 2D LIVING ILLUSTRATION & CLICK FLOWERS + HEARTS ENGINE
   Features:
   - Subtle mouse/touch parallax & breathing Ken Burns drift on the painting
   - Continuous ambient drifting painted flower petals & warm golden fireflies
   - Animated warm lantern glow halos synced to the painted brass lanterns
   - Soft diagonal sunlit god rays
   - Interactive Click/Tap anywhere: lush falling shower of flowers & hearts
     with gravity, sway, spin, plus a soft expanding ripple ring!
   ========================================================================== */

class Garden2DMotionEngine {
    constructor() {
        this.stage = document.getElementById('garden-parallax-stage');
        this.canvas = document.getElementById('garden-fx-canvas');
        if (!this.canvas) return;
        this.ctx = this.canvas.getContext('2d');

        this.width = window.innerWidth;
        this.height = window.innerHeight;
        this.dpr = Math.min(window.devicePixelRatio || 1, 2);

        this.ambientPetals = [];
        this.fireflies = [];
        this.clickParticles = [];
        this.ripples = [];

        this.pointerX = 0;
        this.pointerY = 0;
        this.smoothX = 0;
        this.smoothY = 0;
        this.scrollRatio = 0;
        this.smoothScroll = 0;
        this.time = 0;
        this.lastTs = performance.now();

        this.resize();
        this.seedAmbient();
        this.bindEvents();
        requestAnimationFrame((ts) => this.loop(ts));
    }

    resize() {
        this.width = window.innerWidth;
        this.height = window.innerHeight;
        this.dpr = Math.min(window.devicePixelRatio || 1, 2);
        this.canvas.width = Math.floor(this.width * this.dpr);
        this.canvas.height = Math.floor(this.height * this.dpr);
        this.canvas.style.width = `${this.width}px`;
        this.canvas.style.height = `${this.height}px`;
        this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    }

    seedAmbient() {
        const petalPalette = ['#fffaf4', '#f7d6d8', '#f2e0cd', '#f5c2c7', '#e9efe6'];

        // Ambient wind-blown petals (calm romantic drift)
        this.ambientPetals = Array.from({ length: 28 }, () => ({
            x: Math.random() * this.width,
            y: Math.random() * this.height,
            size: 5 + Math.random() * 8,
            speedY: 22 + Math.random() * 28,
            speedX: 12 + Math.random() * 20,
            swayAmp: 14 + Math.random() * 22,
            swayFreq: 0.7 + Math.random() * 1.1,
            phase: Math.random() * Math.PI * 2,
            rot: Math.random() * Math.PI * 2,
            rotSpeed: (Math.random() - 0.5) * 1.6,
            color: petalPalette[Math.floor(Math.random() * petalPalette.length)],
            alpha: 0.55 + Math.random() * 0.35
        }));

        // Warm twinkling bokeh fireflies
        this.fireflies = Array.from({ length: 34 }, () => ({
            x: Math.random() * this.width,
            y: Math.random() * this.height,
            r: 2 + Math.random() * 4.5,
            speedY: 8 + Math.random() * 14,
            swayAmp: 10 + Math.random() * 18,
            swayFreq: 0.4 + Math.random() * 0.8,
            phase: Math.random() * Math.PI * 2,
            twinkleSpeed: 1.4 + Math.random() * 2.2
        }));
    }

    bindEvents() {
        window.addEventListener('resize', () => this.resize());

        window.addEventListener('pointermove', (e) => {
            this.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
            this.pointerY = (e.clientY / window.innerHeight) * 2 - 1;
        }, { passive: true });

        window.addEventListener('scroll', () => {
            const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
            this.scrollRatio = Math.min(1, Math.max(0, window.scrollY / max));
        }, { passive: true });

        // CLICK / TAP ANYWHERE -> FALLING FLOWERS & HEARTS!
        window.addEventListener('pointerdown', (e) => {
            this.spawnClickBurst(e.clientX, e.clientY, 22);
        }, { passive: true });
    }

    // Celebratory shower (called when opening invitation)
    triggerCelebrationShower() {
        for (let i = 0; i < 6; i++) {
            setTimeout(() => {
                const rx = this.width * (0.12 + Math.random() * 0.76);
                const ry = this.height * (0.15 + Math.random() * 0.35);
                this.spawnClickBurst(rx, ry, 18, false);
            }, i * 180);
        }
    }

    spawnClickBurst(originX, originY, count = 22, withRipple = true) {
        if (withRipple) {
            this.ripples.push({
                x: originX,
                y: originY,
                r: 4,
                maxR: 58,
                alpha: 0.65
            });
        }

        const heartColors = ['#e88a96', '#f2a4ae', '#d96b78', '#f7c5cc', '#fff6f0'];
        const flowerColors = ['#fffaf5', '#f7cfd4', '#f4d9c6', '#e8d7f1', '#fae7c8'];

        for (let i = 0; i < count; i++) {
            const kindRoll = Math.random();
            const type = kindRoll < 0.42 ? 'heart' : kindRoll < 0.76 ? 'flower' : 'petal';

            // Initial gentle upward/outward fountain spread, then soft falling drift!
            const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.45;
            const speed = 55 + Math.random() * 145;

            this.clickParticles.push({
                type,
                x: originX + (Math.random() - 0.5) * 26,
                y: originY + (Math.random() - 0.5) * 18,
                vx: Math.cos(angle) * speed * 0.85,
                vy: Math.sin(angle) * speed * 0.72 - 35,
                gravity: 68 + Math.random() * 48,
                maxVy: 78 + Math.random() * 55,
                size: type === 'flower' ? 8 + Math.random() * 8 : type === 'heart' ? 7 + Math.random() * 8 : 6 + Math.random() * 7,
                rot: Math.random() * Math.PI * 2,
                rotSpeed: (Math.random() - 0.5) * 3.4,
                swayAmp: 16 + Math.random() * 24,
                swayFreq: 2.0 + Math.random() * 2.0,
                phase: Math.random() * Math.PI * 2,
                color: type === 'heart'
                    ? heartColors[Math.floor(Math.random() * heartColors.length)]
                    : flowerColors[Math.floor(Math.random() * flowerColors.length)],
                life: 0,
                maxLife: 2.4 + Math.random() * 1.8
            });
        }
    }

    drawHeart(ctx, size, color, alpha) {
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = color;
        ctx.shadowColor = 'rgba(232, 138, 150, 0.35)';
        ctx.shadowBlur = 6;
        ctx.beginPath();
        const s = size * 0.65;
        ctx.moveTo(0, s * 0.35);
        ctx.bezierCurveTo(0, -s * 0.35, -s * 1.15, -s * 0.35, -s * 1.15, s * 0.4);
        ctx.bezierCurveTo(-s * 1.15, s * 1.05, 0, s * 1.45, 0, s * 1.85);
        ctx.bezierCurveTo(0, s * 1.45, s * 1.15, s * 1.05, s * 1.15, s * 0.4);
        ctx.bezierCurveTo(s * 1.15, -s * 0.35, 0, -s * 0.35, 0, s * 0.35);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    }

    drawFlower(ctx, size, color, alpha) {
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = color;
        ctx.shadowColor = 'rgba(255, 240, 220, 0.45)';
        ctx.shadowBlur = 5;
        const petals = 5;
        for (let i = 0; i < petals; i++) {
            ctx.save();
            ctx.rotate((i * Math.PI * 2) / petals);
            ctx.beginPath();
            ctx.ellipse(0, -size * 0.48, size * 0.3, size * 0.46, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
        // Soft sunlit yellow-gold stamen center
        ctx.fillStyle = '#f2cc72';
        ctx.beginPath();
        ctx.arc(0, 0, size * 0.22, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }

    drawPetal(ctx, size, color, alpha) {
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(0, -size * 0.7);
        ctx.bezierCurveTo(size * 0.55, -size * 0.3, size * 0.5, size * 0.45, 0, size * 0.7);
        ctx.bezierCurveTo(-size * 0.5, size * 0.45, -size * 0.55, -size * 0.3, 0, -size * 0.7);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    }

    loop(ts) {
        requestAnimationFrame((next) => this.loop(next));

        const dt = Math.min((ts - this.lastTs) / 1000, 0.05);
        this.lastTs = ts;
        this.time += dt;

        // Smooth Parallax & Gentle Breathing Ken Burns Motion on Background Illustration
        this.smoothX += (this.pointerX - this.smoothX) * 0.05;
        this.smoothY += (this.pointerY - this.smoothY) * 0.05;
        this.smoothScroll += (this.scrollRatio - this.smoothScroll) * 0.06;

        if (this.stage) {
            const kenBurnsScale = 1.06 + Math.sin(this.time * 0.22) * 0.025 + this.smoothScroll * 0.05;
            const driftX = Math.sin(this.time * 0.16) * 10 - this.smoothX * 14;
            const driftY = Math.cos(this.time * 0.13) * 6 - this.smoothY * 10 - this.smoothScroll * 18;
            this.stage.style.transform = `translate3d(${driftX.toFixed(2)}px, ${driftY.toFixed(2)}px, 0) scale(${kenBurnsScale.toFixed(4)})`;
        }

        // Clear FX Canvas
        const ctx = this.ctx;
        ctx.clearRect(0, 0, this.width, this.height);

        // 1. Ambient Fireflies (Warm Golden Bokeh Orbs)
        for (let i = 0; i < this.fireflies.length; i++) {
            const f = this.fireflies[i];
            f.y -= f.speedY * dt;
            f.x += Math.sin(this.time * f.swayFreq + f.phase) * f.swayAmp * dt;
            if (f.y < -20) {
                f.y = this.height + 20;
                f.x = Math.random() * this.width;
            }
            const glowAlpha = 0.28 + 0.42 * (0.5 + 0.5 * Math.sin(this.time * f.twinkleSpeed + f.phase));
            const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 2.8);
            grad.addColorStop(0, `rgba(255, 246, 210, ${glowAlpha.toFixed(3)})`);
            grad.addColorStop(0.45, `rgba(255, 224, 150, ${(glowAlpha * 0.45).toFixed(3)})`);
            grad.addColorStop(1, 'rgba(255, 224, 150, 0)');
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(f.x, f.y, f.r * 2.8, 0, Math.PI * 2);
            ctx.fill();
        }

        // 2. Ambient Wind-Blown Garden Petals
        for (let i = 0; i < this.ambientPetals.length; i++) {
            const p = this.ambientPetals[i];
            p.y += p.speedY * dt;
            p.x += (p.speedX + Math.sin(this.time * p.swayFreq + p.phase) * p.swayAmp) * dt;
            p.rot += p.rotSpeed * dt;

            if (p.y > this.height + 24 || p.x > this.width + 24) {
                if (Math.random() > 0.4) {
                    p.y = -20;
                    p.x = Math.random() * this.width;
                } else {
                    p.x = -20;
                    p.y = Math.random() * this.height * 0.7;
                }
            }

            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot);
            this.drawPetal(ctx, p.size, p.color, p.alpha);
            ctx.restore();
        }

        // 3. Expanding Soft Click Ripples
        for (let i = this.ripples.length - 1; i >= 0; i--) {
            const rp = this.ripples[i];
            rp.r += 95 * dt;
            rp.alpha -= 1.2 * dt;
            if (rp.alpha <= 0 || rp.r >= rp.maxR) {
                this.ripples.splice(i, 1);
                continue;
            }
            ctx.save();
            ctx.strokeStyle = `rgba(244, 198, 200, ${rp.alpha.toFixed(3)})`;
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
        }

        // 4. Interactive Click Falling Flowers & Hearts!
        for (let i = this.clickParticles.length - 1; i >= 0; i--) {
            const cp = this.clickParticles[i];
            cp.life += dt;
            if (cp.life >= cp.maxLife || cp.y > this.height + 40) {
                this.clickParticles.splice(i, 1);
                continue;
            }

            cp.vy = Math.min(cp.vy + cp.gravity * dt, cp.maxVy);
            cp.vx *= 0.985;
            cp.x += (cp.vx + Math.sin(cp.life * cp.swayFreq + cp.phase) * cp.swayAmp) * dt;
            cp.y += cp.vy * dt;
            cp.rot += cp.rotSpeed * dt;

            const fade = cp.life > cp.maxLife * 0.7
                ? 1 - (cp.life - cp.maxLife * 0.7) / (cp.maxLife * 0.3)
                : Math.min(1, cp.life * 6);

            ctx.save();
            ctx.translate(cp.x, cp.y);
            ctx.rotate(cp.rot);
            if (cp.type === 'heart') {
                this.drawHeart(ctx, cp.size, cp.color, fade * 0.95);
            } else if (cp.type === 'flower') {
                this.drawFlower(ctx, cp.size, cp.color, fade * 0.96);
            } else {
                this.drawPetal(ctx, cp.size, cp.color, fade * 0.9);
            }
            ctx.restore();
        }
    }
}

window.addEventListener('DOMContentLoaded', () => {
    window.gardenMotion = new Garden2DMotionEngine();
});
