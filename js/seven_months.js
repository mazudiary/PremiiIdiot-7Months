/**
 * 7 Months of Us - Core Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. SELECT STAGES
    const stages = [1, 2, 3, 4, 5].map(n => document.getElementById(`stage-${n}`));
    let currentStageIdx = 0;

    // --- TRANSITION LOGIC ---
    function next() {
        if (currentStageIdx >= stages.length - 1) return;

        const currentStage = stages[currentStageIdx];
        const nextStage = stages[currentStageIdx + 1];

        // Fade out and shrink current stage
        currentStage.classList.add('opacity-0', 'scale-95', 'pointer-events-none');
        
        setTimeout(() => {
            currentStage.classList.add('hidden');
            
            // Prepare next stage
            nextStage.classList.remove('hidden');
            
            // Trigger browser reflow to ensure transition works
            void nextStage.offsetWidth;
            
            // Fade in and scale up next stage
            nextStage.classList.add('opacity-100');
            nextStage.classList.remove('scale-90');
            
            currentStageIdx++;
        }, 600);
    }

    // --- STAGE 1: HOLD TO START ---
    let progress = 0;
    let holdTimer;
    const progressBar = document.getElementById('progress-bar');
    const holdTrigger = document.getElementById('hold-trigger');

    function startHold() {
        holdTimer = setInterval(() => {
            progress += 1.5; // Speed of the hold
            if (progress >= 100) {
                clearInterval(holdTimer);
                next();
            }
            // 377 is the circumference of the circle (r=60)
            const offset = 377 - (progress / 100) * 377;
            progressBar.style.strokeDashoffset = offset;
        }, 20);
    }

    function cancelHold() {
        clearInterval(holdTimer);
        progress = 0;
        progressBar.style.strokeDashoffset = 377;
    }

    holdTrigger.addEventListener('mousedown', startHold);
    holdTrigger.addEventListener('mouseup', cancelHold);
    holdTrigger.addEventListener('mouseleave', cancelHold);
    holdTrigger.addEventListener('touchstart', (e) => {
        e.preventDefault();
        startHold();
    }, { passive: false });
    holdTrigger.addEventListener('touchend', cancelHold);

    // --- STAGE 2: DRAGGABLE DISTRACTIONS ---
    const draggables = document.querySelectorAll('.draggable');
    
    draggables.forEach(item => {
        let posX = 0, posY = 0, mouseX = 0, mouseY = 0;

        const onDrag = (e) => {
            e.preventDefault();
            const clientX = e.touches ? e.touches[0].clientX : e.clientX;
            const clientY = e.touches ? e.touches[0].clientY : e.clientY;
            
            posX = clientX - mouseX;
            posY = clientY - mouseY;
            
            // Added a slight tilt while dragging
            item.style.transform = `translate(${posX}px, ${posY}px) rotate(8deg) scale(1.05)`;
            item.style.zIndex = "50";
        };

        const stopDrag = () => {
            document.removeEventListener('mousemove', onDrag);
            document.removeEventListener('touchmove', onDrag);
            item.style.scale = "1";
        };

        item.addEventListener('mousedown', (e) => {
            mouseX = e.clientX - posX;
            mouseY = e.clientY - posY;
            document.addEventListener('mousemove', onDrag);
            document.addEventListener('mouseup', stopDrag);
        });

        item.addEventListener('touchstart', (e) => {
            mouseX = e.touches[0].clientX - posX;
            mouseY = e.touches[0].clientY - posY;
            document.addEventListener('touchmove', onDrag, { passive: false });
            document.addEventListener('touchend', stopDrag);
        }, { passive: false });
    });

    // Stage 2 Button
    document.getElementById('gift-btn').addEventListener('click', () => {
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#f472b6', '#ffffff', '#7c3aed']
        });
        next();
    });

    // --- STAGE 3: TICKET ---
    document.getElementById('claim-btn').addEventListener('click', () => {
        next();
    });

    // --- STAGE 4: PHOTO STACK ---
    let photosPopped = 0;
    const photos = document.querySelectorAll('.polaroid-vibe');
    
    photos.forEach(photo => {
        photo.addEventListener('click', () => {
            photo.classList.add('polaroid-exit');
            photosPopped++;
            
            // Check if all 4 photos are gone
            if (photosPopped === photos.length) {
                setTimeout(() => next(), 800);
            }
        });
    });

    // --- STAGE 5: FINAL CARD ---
    const finalCard = document.getElementById('final-card');
    
    finalCard.addEventListener('click', (e) => {
        // Prevent flipping back if the user is simply scrolling the letter
        if (finalCard.classList.contains('is-flipped')) {
            if (e.target.closest('.card-back')) {
                return; 
            }
        }
        
        finalCard.classList.toggle('is-flipped');
        
        if (finalCard.classList.contains('is-flipped')) {
            // Heart-shaped confetti celebration
            const count = 200;
            const defaults = { origin: { y: 0.7 } };

            function fire(particleRatio, opts) {
                confetti({
                    ...defaults,
                    ...opts,
                    particleCount: Math.floor(count * particleRatio)
                });
            }

            fire(0.25, { spread: 26, startVelocity: 55 });
            fire(0.2, { spread: 60 });
            fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
            fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
            fire(0.1, { spread: 120, startVelocity: 45 });
        }
    });
});