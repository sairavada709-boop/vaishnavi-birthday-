document.addEventListener('DOMContentLoaded', () => {

    // 0. Loading Screen & Init
    const loadingScreen = document.getElementById('loading-screen');
    window.addEventListener('load', () => {
        setTimeout(() => {
            loadingScreen.style.opacity = '0';
            setTimeout(() => {
                loadingScreen.style.visibility = 'hidden';
            }, 1000);
        }, 1500); // artificially slightly delaying to show cute animation
    });

    // 1. Theme Toggle (Night & Day)
    const toggleSwitch = document.querySelector('.theme-switch input[type="checkbox"]');
    const currentTheme = localStorage.getItem('theme');

    if (currentTheme) {
        document.documentElement.setAttribute('data-theme', currentTheme);
        if (currentTheme === 'dark') {
            toggleSwitch.checked = true;
        }
    }

    function switchTheme(e) {
        if (e.target.checked) {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.setAttribute('data-theme', 'light');
            localStorage.setItem('theme', 'light');
        }
    }
    toggleSwitch.addEventListener('change', switchTheme, false);


    // 2. Scroll Intersection Observer for fade-in animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.style.getPropertyValue('--delay') || '0s';
                entry.target.style.transitionDelay = delay;
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => observer.observe(el));


    // 3. Time Together Counter
    // REPLACE THIS DATE WITH THE ACTUAL DATE YOU MET OR YOUR ANNIVERSARY!
    const startDate = new Date('2025-07-01T00:00:00'); // Format: YYYY-MM-DD

    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    function updateCounter() {
        const currentDate = new Date();
        const diffInSeconds = Math.floor((currentDate - startDate) / 1000);

        const days = Math.floor(diffInSeconds / (3600 * 24));
        const hours = Math.floor((diffInSeconds % (3600 * 24)) / 3600);
        const minutes = Math.floor((diffInSeconds % 3600) / 60);
        const seconds = diffInSeconds % 60;

        daysEl.innerText = days.toString().padStart(3, '0');
        hoursEl.innerText = hours.toString().padStart(2, '0');
        minutesEl.innerText = minutes.toString().padStart(2, '0');
        secondsEl.innerText = seconds.toString().padStart(2, '0');
    }
    setInterval(updateCounter, 1000);
    updateCounter();


    // 4. Background Floating Hearts/Stars Generation
    const particlesContainer = document.getElementById('particles');
    const particleCount = 15;

    for (let i = 0; i < particleCount; i++) {
        createParticle();
    }

    function createParticle() {
        const p = document.createElement('div');

        // Decide if heart or star based on theme
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        p.innerHTML = isDark ? '✨' : '❤️';
        p.classList.add('bg-particle');

        const size = Math.random() * 1.5 + 0.8; // 0.8rem to 2.3rem
        const left = Math.random() * 100; // 0% to 100%
        const animationDuration = Math.random() * 10 + 10; // 10s to 20s
        const animationDelay = Math.random() * 5; // 0s to 5s

        p.style.fontSize = `${size}rem`;
        p.style.left = `${left}vw`;
        p.style.animationDuration = `${animationDuration}s`;
        p.style.animationDelay = `${animationDelay}s`;

        particlesContainer.appendChild(p);

        // Recreate element
        setTimeout(() => {
            p.remove();
            createParticle();
        }, (animationDuration + animationDelay) * 1000);
    }

    // Toggle listener specifically to alter all existing particles dynamically
    toggleSwitch.addEventListener('change', (e) => {
        const isDark = e.target.checked;
        document.querySelectorAll('.bg-particle').forEach(el => {
            el.innerHTML = isDark ? '✨' : '❤️';
        });
    });


    // 5. Envelope Interactive Logic
    const envelope = document.getElementById('envelope-container');
    envelope.addEventListener('click', () => {
        // Toggle the open class
        envelope.classList.toggle('open');
    });


    // 6. Modal Functionality for Images
    const modal = document.getElementById('imageModal');
    const fullImage = document.getElementById('fullImage');
    const closeModal = document.getElementById('closeModal');
    // Important: bind click to the front of the photo card, not the whole flip container
    const photoFrontCards = document.querySelectorAll('.flip-card-front .photo');

    photoFrontCards.forEach(img => {
        img.parentNode.addEventListener('click', (e) => {
            e.stopPropagation(); // prevent flip if possible, though CSS hover handles flip anyway
            fullImage.src = img.src;
            modal.classList.add('show');
        });
    });

    closeModal.addEventListener('click', () => {
        modal.classList.remove('show');
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('show');
        }
    });

    // 7. Surprise Confetti Button
    const surpriseBtn = document.getElementById('surpriseBtn');
    const canvas = document.getElementById('confetti');
    const ctx = canvas.getContext('2d');

    // Resize canvas
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });

    let confettis = [];
    let isAnimating = false;

    function createConfettis() {
        const colors = ['#ff7494', '#fc94bf', '#ffffff', '#ffdbe3', '#b19cd9'];
        for (let i = 0; i < 150; i++) {
            confettis.push({
                x: canvas.width / 2,
                y: canvas.height - 50,
                r: Math.random() * 8 + 4,
                dx: Math.random() * 20 - 10,
                dy: Math.random() * -20 - 10,
                color: colors[Math.floor(Math.random() * colors.length)],
                tilt: Math.floor(Math.random() * 10) - 10,
                tiltAngleIncrement: (Math.random() * 0.07) + 0.05,
                tiltAngle: 0
            });
        }
    }

    function animateConfetti() {
        requestAnimationFrame(animateConfetti);
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        confettis.forEach((p, index) => {
            p.tiltAngle += p.tiltAngleIncrement;
            p.y += (Math.cos(p.tiltAngle) + 1 + p.r / 2) / 2;
            p.x += Math.sin(p.tiltAngle) * 2;
            p.dy += 0.2; // Gravity
            p.x += p.dx;
            p.y += p.dy;

            ctx.beginPath();
            ctx.lineWidth = p.r;
            ctx.strokeStyle = p.color;
            ctx.moveTo(p.x + p.tilt + p.r, p.y);
            ctx.lineTo(p.x + p.tilt, p.y + p.tilt + p.r);
            ctx.stroke();

            // Remove particles that are off screen
            if (p.y > canvas.height) {
                confettis.splice(index, 1);
            }
        });

        if (confettis.length === 0) {
            isAnimating = false;
        }
    }

    surpriseBtn.addEventListener('click', () => {
        if (!isAnimating) {
            isAnimating = true;
            createConfettis();
            animateConfetti();

            // Temporary change button text
            const originalText = surpriseBtn.innerText;
            surpriseBtn.innerText = "Yay! Happy Birthday! 🎉";
            setTimeout(() => {
                surpriseBtn.innerText = originalText;
            }, 3000);
        }
    });

});
