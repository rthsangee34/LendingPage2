document.addEventListener("DOMContentLoaded", () => {
    // --- Trailing Cursor ---
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorTrail = document.querySelector('.cursor-trail');
    
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let trailX = mouseX;
    let trailY = mouseY;
    
    // Check if device supports touch to disable custom cursor on mobile
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) {
        cursorDot.style.display = 'none';
        cursorTrail.style.display = 'none';
        document.body.style.cursor = 'auto';
    } else {
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            
            cursorDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
        });

        function animateCursor() {
            // Easing factor for the trail delay
            const ease = 0.15;
            trailX += (mouseX - trailX) * ease;
            trailY += (mouseY - trailY) * ease;
            
            cursorTrail.style.transform = `translate3d(${trailX}px, ${trailY}px, 0) translate(-50%, -50%)`;
            
            requestAnimationFrame(animateCursor);
        }
        animateCursor();

        // Hover effects on interactive elements
        const interactiveElements = document.querySelectorAll('a, button, .card, .logo-item');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => cursorTrail.classList.add('hovered'));
            el.addEventListener('mouseleave', () => cursorTrail.classList.remove('hovered'));
        });
    }

    // --- Premium 3D Floating & Parallax Cards Animation ---
    const cardsContainer = document.querySelector('.cards-container');
    const cards = document.querySelectorAll('.card');
    
    let containerRect = cardsContainer.getBoundingClientRect();
    window.addEventListener('resize', () => {
        containerRect = cardsContainer.getBoundingClientRect();
    });

    let targetParallaxX = 0;
    let targetParallaxY = 0;
    let currentParallaxX = 0;
    let currentParallaxY = 0;

    cardsContainer.addEventListener('mousemove', (e) => {
        const centerX = containerRect.width / 2;
        const centerY = containerRect.height / 2;
        
        const x = e.clientX - containerRect.left - centerX;
        const y = e.clientY - containerRect.top - centerY;
        
        targetParallaxX = x / centerX; 
        targetParallaxY = y / centerY; 
    });

    cardsContainer.addEventListener('mouseleave', () => {
        // Reset to center smoothly when mouse leaves
        targetParallaxX = 0;
        targetParallaxY = 0;
    });

    let time = 0;
    function animateCards() {
        time += 0.015;
        
        // Smoothly interpolate current parallax to target
        currentParallaxX += (targetParallaxX - currentParallaxX) * 0.1;
        currentParallaxY += (targetParallaxY - currentParallaxY) * 0.1;

        cards.forEach((card, index) => {
            // Organic floating math (sine waves)
            const floatSpeed = 1 + index * 0.3;
            const floatAmp = 8 + index * 4;
            const floatY = Math.sin(time * floatSpeed) * floatAmp;
            const floatX = Math.cos(time * floatSpeed * 0.8) * (floatAmp * 0.3);
            
            // Mouse Parallax math
            const depth = (index + 1) * 12; // Farther cards move more
            const moveX = currentParallaxX * depth;
            const moveY = currentParallaxY * depth;
            
            // 3D Rotation for depth feel
            const rotateX = -currentParallaxY * (depth * 0.4);
            const rotateY = currentParallaxX * (depth * 0.4);

            card.style.transform = `translate3d(${moveX + floatX}px, ${moveY + floatY}px, 0) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        requestAnimationFrame(animateCards);
    }
    
    // Start animation loop after CSS slideUp intro finishes (800ms)
    setTimeout(animateCards, 800); 
});
