document.addEventListener('DOMContentLoaded', () => {
    
    // --- VARIABLES ---
    const triggerOpen = document.getElementById('trigger-open');
    const stageEnvelope = document.getElementById('envelope-stage');
    const collageContent = document.getElementById('collage-content');
    const overlay = document.getElementById('opening-overlay');
    const mainSite = document.getElementById('main-website');
    const musicBtn = document.getElementById('music-toggle');
    const bgMusic = document.getElementById('bg-music');
    const enterFloatingBtn = document.getElementById('enter-site-floating');

    let isMusicPlaying = false;
    let isOpened = false;

    // --- CONTROL MÚSICA ---
    musicBtn.addEventListener('click', () => {
        if (isMusicPlaying) {
            bgMusic.pause();
            musicBtn.querySelector('i').classList.replace('fa-pause', 'fa-play');
            isMusicPlaying = false;
        } else {
            bgMusic.play().then(() => {
                musicBtn.querySelector('i').classList.replace('fa-play', 'fa-pause');
                isMusicPlaying = true;
            }).catch(e => console.log("Audio play blocked"));
        }
    });

    // --- ABRIR SOBRE ---
    triggerOpen.addEventListener('click', () => {
        if(isOpened) return;
        isOpened = true;
        
        if(!isMusicPlaying) musicBtn.click(); 

        stageEnvelope.style.opacity = '0';
        stageEnvelope.style.transform = 'translateY(-20px)';

        setTimeout(() => {
            stageEnvelope.style.display = 'none';
            collageContent.classList.remove('hidden-content');
            collageContent.classList.add('visible-content');
            
            if(enterFloatingBtn) {
                enterFloatingBtn.classList.remove('hidden-btn');
                enterFloatingBtn.classList.add('fade-in-btn');
            }

            setTimeout(() => {
                window.scrollBy({ top: 100, behavior: 'smooth' });
            }, 800);
        }, 500); 
    });

    // --- TRANSICIÓN AL SITIO PRINCIPAL ---
    const goToSite = () => {
        overlay.style.opacity = '0';
        
        if(enterFloatingBtn) {
            enterFloatingBtn.classList.remove('fade-in-btn');
            enterFloatingBtn.style.transition = "opacity 0.5s ease"; 
            enterFloatingBtn.style.opacity = '0';
            enterFloatingBtn.style.pointerEvents = 'none'; 
        }

        setTimeout(() => {
            overlay.style.display = 'none';
            if(enterFloatingBtn) enterFloatingBtn.style.display = 'none'; 
            mainSite.classList.remove('hidden-site');
            mainSite.classList.add('visible');
        }, 1000);
    };

    if(enterFloatingBtn) {
        enterFloatingBtn.addEventListener('click', goToSite);
    }
    
    // ============================================================
    // 2. LÓGICA RSVP (MODO DEMO SIN CORREO)
    // ============================================================
    
    // Códigos en inglés/español mix para testing
    const guestCodes = {
        'GUEST1': 1,
        'COUPLE2': 2,
        'FAMILY3': 3,
        'FAMILY4': 4
    };

    const rsvpInput = document.getElementById('rsvp-code-input');
    const rsvpCheckBtn = document.getElementById('rsvp-check-btn');
    const rsvpLoginView = document.getElementById('rsvp-login-view');
    const rsvpFormView = document.getElementById('rsvp-form-view');
    const rsvpSuccessMsg = document.getElementById('rsvp-success-msg');
    const rsvpErrorMsg = document.getElementById('rsvp-error-msg');
    const dynamicContainer = document.getElementById('dynamic-guests-container');
    const rsvpForm = document.getElementById('rsvp-form');

    if(rsvpCheckBtn) {
        rsvpCheckBtn.addEventListener('click', () => {
            const code = rsvpInput.value.trim().toUpperCase(); 

            if (guestCodes.hasOwnProperty(code)) {
                const numGuests = guestCodes[code];
                generateFormFields(numGuests);
                rsvpLoginView.style.display = 'none';
                rsvpFormView.classList.remove('rsvp-hidden');
                rsvpFormView.classList.add('fade-in-up'); 
            } else {
                rsvpErrorMsg.style.display = 'block';
                rsvpInput.style.borderColor = '#a85e5e';
            }
        });
    }

    // Genera campos SIN pedir correo electrónico
    function generateFormFields(count) {
        dynamicContainer.innerHTML = ''; 
        for (let i = 1; i <= count; i++) {
            const guestHTML = `
                <div class="guest-block">
                    <h3 class="guest-counter-title">Guest ${i}</h3>
                    
                    <label class="input-label">Full Name</label>
                    <input type="text" name="guest_${i}_name" class="rsvp-input-style" placeholder="First and Last Name" required>
                    
                    <label class="input-label">Will you attend?</label>
                    <select name="guest_${i}_attending" class="rsvp-select-style" required>
                        <option value="Yes">Joyfully Accepts</option>
                        <option value="No">Regretfully Declines</option>
                    </select>
                    
                    <label class="input-label">Dietary Restrictions</label>
                    <input type="text" name="guest_${i}_diet" class="rsvp-input-style" placeholder="e.g. Vegan, Nut Allergy">
                    
                    </div>
            `;
            dynamicContainer.insertAdjacentHTML('beforeend', guestHTML);
        }
    }

    // Simula envío (Fake Submit)
    if(rsvpForm) {
        rsvpForm.addEventListener('submit', (e) => {
            e.preventDefault(); 
            const submitBtn = rsvpForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.textContent;
            
            submitBtn.textContent = "SENDING...";
            submitBtn.disabled = true;

            // Simulamos una demora de red de 1.5 segundos
            setTimeout(() => {
                rsvpFormView.style.display = 'none';
                rsvpSuccessMsg.classList.remove('rsvp-hidden');
                rsvpSuccessMsg.classList.add('fade-in-up');
                
                // Reset opcional por si quieren volver a probar
                submitBtn.textContent = originalBtnText;
                submitBtn.disabled = false;
            }, 1500);
        });
    }
});