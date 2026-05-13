document.addEventListener("DOMContentLoaded", () => {
    // Mobil Menü
    const hamburger = document.getElementById("hamburger");
    const navLinks = document.querySelector(".nav-links");
    if (hamburger) {
        hamburger.addEventListener("click", () => {
            navLinks.classList.toggle("active");
            hamburger.classList.toggle("active");
        });
    }

    // Scroll Animasyonları (Intersection Observer)
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { rootMargin: '0px', threshold: 0.1 });

    document.querySelectorAll('.fade-in-up').forEach(el => observer.observe(el));

    // Form Doğrulama
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); 
            let isValid = true;
            ['name', 'email', 'message'].forEach(id => {
                const el = document.getElementById(id);
                const err = document.getElementById(id + 'Error');
                err.textContent = "";
                if (el.value.trim() === "") {
                    err.textContent = "Bu alan boş bırakılamaz.";
                    isValid = false;
                }
            });
            if (isValid) {
                console.log("Form geçerli, gönderiliyor...");
                contactForm.submit(); 
            }
        });
    }

    // Parallax Efekti (Toplar ve Görseller için)
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        document.querySelectorAll('.floating-ball, .parallax-el').forEach(el => {
            const speed = el.getAttribute('data-speed') || 0.05;
            const yPos = -(scrolled * speed);
            el.style.transform = `translateY(${yPos}px)`;
        });
    });

    // Particle Canvas (Yandan gelen sarmal yıldızlar)
    initParticles();
});

function initParticles() {
    // Sadece ana sayfada veya #particles-js olan sayfalarda çalışsın
    const container = document.getElementById('particles-js');
    if (!container) return;

    const canvas = document.createElement('canvas');
    canvas.id = 'particleCanvas';
    container.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    
    let width, height;
    let particles = [];

    function resize() {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;
    }
    window.addEventListener('resize', resize);
    resize();

    class Particle {
        constructor() {
            this.reset();
        }
        
        reset() {
            // Sağ taraftan, sarmal şekilde ekranın içine doğru girecekler
            this.x = width + Math.random() * 200;
            this.y = Math.random() * height;
            this.size = Math.random() * 3 + 1;
            // Sol ve aşağı/yukarı doğru sarmal hareket
            this.speedX = Math.random() * -1.5 - 0.5;
            this.angle = Math.random() * Math.PI * 2;
            this.spin = (Math.random() - 0.5) * 0.1;
            this.radius = Math.random() * 50 + 20; // spiral genişliği
            this.centerY = this.y;
            this.opacity = Math.random() * 0.5 + 0.2;
        }

        update() {
            this.x += this.speedX;
            this.angle += this.spin;
            this.y = this.centerY + Math.sin(this.angle) * this.radius;
            
            if (this.x < -50) {
                this.reset();
            }
        }

        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.angle);
            ctx.beginPath();
            
            // Yıldız çizimi
            const spikes = 5;
            const outerRadius = this.size * 2;
            const innerRadius = this.size;
            let rot = Math.PI / 2 * 3;
            let cx = 0; let cy = 0;
            let step = Math.PI / spikes;
            
            ctx.moveTo(cx, cy - outerRadius);
            for (let i = 0; i < spikes; i++) {
                let x = cx + Math.cos(rot) * outerRadius;
                let y = cy + Math.sin(rot) * outerRadius;
                ctx.lineTo(x, y);
                rot += step;
                
                x = cx + Math.cos(rot) * innerRadius;
                y = cy + Math.sin(rot) * innerRadius;
                ctx.lineTo(x, y);
                rot += step;
            }
            ctx.lineTo(cx, cy - outerRadius);
            ctx.closePath();
            
            // Mor tonları
            ctx.fillStyle = `rgba(157, 78, 221, ${this.opacity})`;
            ctx.fill();
            ctx.restore();
        }
    }

    for (let i = 0; i < 40; i++) {
        particles.push(new Particle());
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animate);
    }
    
    animate();
}
