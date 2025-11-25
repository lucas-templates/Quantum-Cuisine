// Quantum Flavor Interaction Simulator
document.addEventListener('DOMContentLoaded', function() {
    // Flavor sliders
    const sweetSlider = document.getElementById('sweet');
    const umamiSlider = document.getElementById('umami');
    const bitterSlider = document.getElementById('bitter');
    
    const sweetValue = document.getElementById('sweetValue');
    const umamiValue = document.getElementById('umamiValue');
    const bitterValue = document.getElementById('bitterValue');
    
    const stateText = document.getElementById('stateText');
    const waveParticle = document.getElementById('waveParticle');
    
    // Update flavor values and quantum state
    function updateFlavorState() {
        const sweet = parseInt(sweetSlider.value);
        const umami = parseInt(umamiSlider.value);
        const bitter = parseInt(bitterSlider.value);
        const total = sweet + umami + bitter;
        
        // Normalize percentages
        const sweetPercent = Math.round((sweet / total) * 100);
        const umamiPercent = Math.round((umami / total) * 100);
        const bitterPercent = Math.round((bitter / total) * 100);
        
        sweetValue.textContent = sweetPercent + '%';
        umamiValue.textContent = umamiPercent + '%';
        bitterValue.textContent = bitterPercent + '%';
        
        // Update slider backgrounds
        updateSliderBackground(sweetSlider, sweet, total, '#FFD600');
        updateSliderBackground(umamiSlider, umami, total, '#FF6D00');
        updateSliderBackground(bitterSlider, bitter, total, '#00C853');
        
        // Determine quantum state
        const dominantFlavor = Math.max(sweet, umami, bitter);
        const state = determineQuantumState(sweet, umami, bitter, dominantFlavor);
        stateText.textContent = state;
        
        // Update wave particle animation based on state
        updateWaveParticle(state);
    }
    
    function updateSliderBackground(slider, value, total, color) {
        const percent = (value / total) * 100;
        const gradient = `linear-gradient(to right, ${color} 0%, ${color} ${percent}%, #e0e0e0 ${percent}%, #e0e0e0 100%)`;
        slider.style.background = gradient;
        slider.style.setProperty('background', gradient, 'important');
    }
    
    function determineQuantumState(sweet, umami, bitter, dominant) {
        const total = sweet + umami + bitter;
        const sweetRatio = sweet / total;
        const umamiRatio = umami / total;
        const bitterRatio = bitter / total;
        
        // Check for superposition (balanced)
        if (Math.abs(sweetRatio - umamiRatio) < 0.15 && Math.abs(umamiRatio - bitterRatio) < 0.15) {
            return 'Superposition';
        }
        
        // Check for entanglement (two flavors dominant)
        if ((sweetRatio > 0.4 && umamiRatio > 0.3) || 
            (umamiRatio > 0.4 && bitterRatio > 0.3) || 
            (sweetRatio > 0.4 && bitterRatio > 0.3)) {
            return 'Entangled';
        }
        
        // Check for collapse (one flavor very dominant)
        if (dominant / total > 0.6) {
            if (dominant === sweet) return 'Sweet Collapse';
            if (dominant === umami) return 'Umami Collapse';
            if (dominant === bitter) return 'Bitter Collapse';
        }
        
        // Default to interference
        return 'Wave Interference';
    }
    
    function updateWaveParticle(state) {
        waveParticle.style.animationDuration = '3s';
        
        // Change color based on dominant state
        if (state.includes('Sweet')) {
            waveParticle.style.background = '#FFD600';
            waveParticle.style.boxShadow = '0 0 15px rgba(255, 214, 0, 0.6)';
        } else if (state.includes('Umami')) {
            waveParticle.style.background = '#FF6D00';
            waveParticle.style.boxShadow = '0 0 15px rgba(255, 109, 0, 0.6)';
        } else if (state.includes('Bitter')) {
            waveParticle.style.background = '#00C853';
            waveParticle.style.boxShadow = '0 0 15px rgba(0, 200, 83, 0.6)';
        } else if (state === 'Entangled') {
            waveParticle.style.background = 'linear-gradient(45deg, #FFD600, #FF6D00, #00C853)';
            waveParticle.style.boxShadow = '0 0 20px rgba(1, 87, 155, 0.8)';
            waveParticle.style.animationDuration = '2s';
        } else {
            waveParticle.style.background = '#01579B';
            waveParticle.style.boxShadow = '0 0 15px rgba(1, 87, 155, 0.6)';
        }
    }
    
    // Add event listeners to sliders
    sweetSlider.addEventListener('input', updateFlavorState);
    umamiSlider.addEventListener('input', updateFlavorState);
    bitterSlider.addEventListener('input', updateFlavorState);
    
    // Initialize state
    updateFlavorState();
    
    // Meal Experience Preview
    const canvas = document.getElementById('experienceCanvas');
    const ctx = canvas.getContext('2d');
    const experienceButtons = document.querySelectorAll('.btn-experience');
    const previewTitle = document.getElementById('previewTitle');
    const previewDescription = document.getElementById('previewDescription');
    
    const experiences = {
        entanglement: {
            title: 'Quantum Entanglement Platter',
            description: 'A multi-state dish where flavors exist in superposition until observed by your palate. Each component is quantum-entangled with its pair.',
            color: '#01579B'
        },
        superposition: {
            title: 'Superposition Salad',
            description: 'A dish that exists in multiple flavor states simultaneously. The act of tasting collapses the wave function into a perfect harmony.',
            color: '#FFD600'
        },
        interference: {
            title: 'Wave Interference Risotto',
            description: 'Flavor waves constructively and destructively interfere, creating peaks of intensity and valleys of subtlety in every bite.',
            color: '#FF6D00'
        },
        tunneling: {
            title: 'Quantum Tunneling Dessert',
            description: 'Flavors that tunnel through classical barriers, appearing where they shouldn\'t be, creating unexpected taste experiences.',
            color: '#00C853'
        }
    };
    
    function drawExperience(canvas, ctx, experienceType) {
        const experience = experiences[experienceType];
        
        // Set canvas size (only if changed to prevent clearing)
        if (canvas.width !== 400 || canvas.height !== 300) {
            canvas.width = 400;
            canvas.height = 300;
        }
        
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Draw background gradient
        const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        gradient.addColorStop(0, 'rgba(1, 87, 155, 0.1)');
        gradient.addColorStop(1, 'rgba(1, 87, 155, 0.05)');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Draw quantum visualization based on experience type
        switch(experienceType) {
            case 'entanglement':
                drawEntanglement(ctx, canvas);
                break;
            case 'superposition':
                drawSuperposition(ctx, canvas);
                break;
            case 'interference':
                drawInterference(ctx, canvas);
                break;
            case 'tunneling':
                drawTunneling(ctx, canvas);
                break;
        }
    }
    
    function drawEntanglement(ctx, canvas) {
        // Draw two entangled particles
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        
        // Particle 1
        ctx.beginPath();
        ctx.arc(centerX - 80, centerY, 30, 0, Math.PI * 2);
        ctx.fillStyle = '#01579B';
        ctx.fill();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 2;
        ctx.stroke();
        
        // Particle 2
        ctx.beginPath();
        ctx.arc(centerX + 80, centerY, 30, 0, Math.PI * 2);
        ctx.fillStyle = '#01579B';
        ctx.fill();
        ctx.stroke();
        
        // Connection line
        ctx.beginPath();
        ctx.moveTo(centerX - 50, centerY);
        ctx.lineTo(centerX + 50, centerY);
        ctx.strokeStyle = '#01579B';
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 5]);
        ctx.stroke();
        ctx.setLineDash([]);
        
        // Orbital rings
        for (let i = 0; i < 3; i++) {
            ctx.beginPath();
            ctx.arc(centerX - 80, centerY, 50 + i * 10, 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(1, 87, 155, 0.3)';
            ctx.lineWidth = 1;
            ctx.stroke();
            
            ctx.beginPath();
            ctx.arc(centerX + 80, centerY, 50 + i * 10, 0, Math.PI * 2);
            ctx.stroke();
        }
    }
    
    function drawSuperposition(ctx, canvas) {
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        
        // Draw multiple overlapping states
        for (let i = 0; i < 3; i++) {
            const angle = (i * Math.PI * 2) / 3;
            const x = centerX + Math.cos(angle) * 60;
            const y = centerY + Math.sin(angle) * 60;
            
            ctx.beginPath();
            ctx.arc(x, y, 25, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 214, 0, ${0.6 - i * 0.15})`;
            ctx.fill();
            ctx.strokeStyle = '#01579B';
            ctx.lineWidth = 2;
            ctx.stroke();
        }
        
        // Central superposition point
        ctx.beginPath();
        ctx.arc(centerX, centerY, 15, 0, Math.PI * 2);
        ctx.fillStyle = '#01579B';
        ctx.fill();
    }
    
    function drawInterference(ctx, canvas) {
        const centerY = canvas.height / 2;
        
        // Draw wave interference pattern
        ctx.strokeStyle = '#FF6D00';
        ctx.lineWidth = 3;
        
        for (let x = 0; x < canvas.width; x++) {
            const wave1 = Math.sin((x / 20) + Date.now() / 1000) * 30;
            const wave2 = Math.sin((x / 25) + Date.now() / 1000 + Math.PI / 4) * 30;
            const y = centerY + wave1 + wave2;
            
            if (x === 0) {
                ctx.beginPath();
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        }
        ctx.stroke();
        
        // Draw source points
        ctx.beginPath();
        ctx.arc(50, centerY, 8, 0, Math.PI * 2);
        ctx.fillStyle = '#FF6D00';
        ctx.fill();
        
        ctx.beginPath();
        ctx.arc(350, centerY, 8, 0, Math.PI * 2);
        ctx.fill();
    }
    
    function drawTunneling(ctx, canvas) {
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        
        // Draw barrier
        ctx.fillStyle = 'rgba(1, 87, 155, 0.3)';
        ctx.fillRect(centerX - 30, 50, 60, 200);
        
        // Draw tunneling particles
        for (let i = 0; i < 5; i++) {
            const y = 60 + i * 40;
            const progress = (Date.now() / 1000 + i) % 3;
            const x = centerX - 100 + (progress * 200);
            
            ctx.beginPath();
            ctx.arc(x, y, 8, 0, Math.PI * 2);
            ctx.fillStyle = '#00C853';
            ctx.fill();
            
            // Draw trail
            if (x > centerX - 30 && x < centerX + 30) {
                ctx.globalAlpha = 0.3;
                ctx.beginPath();
                ctx.arc(x, y, 15, 0, Math.PI * 2);
                ctx.fill();
                ctx.globalAlpha = 1.0;
            }
        }
    }
    
    // Handle experience button clicks
    experienceButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            experienceButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            const experienceType = this.getAttribute('data-experience');
            const experience = experiences[experienceType];
            
            previewTitle.textContent = experience.title;
            previewDescription.textContent = experience.description;
            
            drawExperience(canvas, ctx, experienceType);
        });
    });
    
    // Initialize with default experience
    drawExperience(canvas, ctx, 'entanglement');
    
    // Animate canvas (throttled for performance)
    let lastFrame = 0;
    function animate(timestamp) {
        if (timestamp - lastFrame > 100) { // Update every 100ms
            const activeButton = document.querySelector('.btn-experience.active');
            if (activeButton) {
                const experienceType = activeButton.getAttribute('data-experience');
                drawExperience(canvas, ctx, experienceType);
            }
            lastFrame = timestamp;
        }
        requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);
});

