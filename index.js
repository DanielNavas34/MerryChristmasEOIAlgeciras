document.addEventListener('DOMContentLoaded', function() {
    // Elementos del DOM
    const santaBtn = document.getElementById('santaBtn');
    const santaMessage = document.getElementById('santaMessage');
    const musicBtn = document.getElementById('musicBtn');
    
    // Mensajes para el botón de Santa
    const santaMessages = [
        "Ho ho ho! Your wish has been sent to the North Pole!",
        "Santa is checking his list... and you're on the nice list!",
        "Your Christmas wish is on its way!",
        "The elves are working hard to make your wish come true!",
        "Santa's sleigh is being prepared for delivery!"
    ];
    
    // Generar copos de nieve
    function createSnowflakes() {
        const snowflakesContainer = document.querySelector('.snowflakes');
        if (!snowflakesContainer) return;
        
        const snowflakeCount = window.innerWidth < 768 ? 30 : 50;
        
        for (let i = 0; i < snowflakeCount; i++) {
            const snowflake = document.createElement('div');
            snowflake.classList.add('snowflake');
            
            // Tamaño según dispositivo
            const size = window.innerWidth < 480 ? 
                Math.random() * 5 + 3 : 
                Math.random() * 10 + 5;
                
            snowflake.style.width = `${size}px`;
            snowflake.style.height = `${size}px`;
            snowflake.style.background = 'white';
            snowflake.style.borderRadius = '50%';
            snowflake.style.position = 'absolute';
            snowflake.style.left = `${Math.random() * 100}%`;
            snowflake.style.top = `${Math.random() * -20}%`;
            snowflake.style.opacity = `${Math.random() * 0.7 + 0.3}`;
            
            // Animación más lenta en móviles
            const duration = window.innerWidth < 768 ? 
                Math.random() * 8 + 8 : 
                Math.random() * 10 + 10;
                
            snowflake.style.animation = `snowfall ${duration}s linear infinite`;
            snowflake.style.animationDelay = `${Math.random() * 5}s`;
            snowflake.style.pointerEvents = 'none';
            snowflake.style.zIndex = '2';
            
            snowflakesContainer.appendChild(snowflake);
        }
        
        // Añadir keyframes para la animación
        if (!document.getElementById('snowfall-keyframes')) {
            const style = document.createElement('style');
            style.id = 'snowfall-keyframes';
            style.textContent = `
                @keyframes snowfall {
                    0% {
                        transform: translateY(0) rotate(0deg);
                        opacity: var(--opacity);
                    }
                    100% {
                        transform: translateY(100vh) rotate(360deg);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }
    
    // Contador regresivo para Navidad
    function updateCountdown() {
        const now = new Date();
        const currentYear = now.getFullYear();
        let christmas = new Date(currentYear, 11, 25);
        
        // Si ya pasó la Navidad de este año, calcular para el próximo año
        if (now > christmas) {
            christmas = new Date(currentYear + 1, 11, 25);
        }
        
        const diff = christmas - now;
        
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        
        // Actualizar elementos
        const daysElement = document.getElementById('days');
        const hoursElement = document.getElementById('hours');
        const minutesElement = document.getElementById('minutes');
        const secondsElement = document.getElementById('seconds');
        
        if (daysElement) daysElement.textContent = days.toString().padStart(2, '0');
        if (hoursElement) hoursElement.textContent = hours.toString().padStart(2, '0');
        if (minutesElement) minutesElement.textContent = minutes.toString().padStart(2, '0');
        if (secondsElement) secondsElement.textContent = seconds.toString().padStart(2, '0');
    }
    
    // Botón de Santa
    if (santaBtn) {
        santaBtn.addEventListener('click', function() {
            // Sonido simple (sin Web Audio API complicado)
            try {
                const sleighSound = document.getElementById('sleighSound');
                if (sleighSound) {
                    sleighSound.currentTime = 0;
                    sleighSound.volume = 0.3;
                    sleighSound.play().catch(e => console.log("Sonido bloqueado:", e));
                }
            } catch (e) {
                console.log("Error con sonido:", e);
            }
            
            // Mostrar mensaje aleatorio
            if (santaMessage) {
                const randomIndex = Math.floor(Math.random() * santaMessages.length);
                santaMessage.textContent = santaMessages[randomIndex];
                santaMessage.style.opacity = '1';
                
                // Hacer que el mensaje desaparezca después de 5 segundos
                setTimeout(() => {
                    santaMessage.style.opacity = '0';
                    setTimeout(() => {
                        santaMessage.textContent = '';
                        santaMessage.style.opacity = '1';
                    }, 500);
                }, 5000);
            }
            
            // Efecto visual
            santaBtn.style.transform = 'scale(0.95)';
            setTimeout(() => {
                santaBtn.style.transform = '';
            }, 200);
        });
    }
    
    // Control de música simple
    if (musicBtn) {
        let isPlaying = false;
        const christmasSound = document.getElementById('christmasSound');
        
        musicBtn.addEventListener('click', function() {
            if (!christmasSound) return;
            
            if (isPlaying) {
                christmasSound.pause();
                musicBtn.innerHTML = '<i class="fas fa-music"></i>';
                musicBtn.style.background = 'rgba(0, 30, 60, 0.8)';
            } else {
                christmasSound.volume = 0.2;
                christmasSound.play().then(() => {
                    musicBtn.innerHTML = '<i class="fas fa-pause"></i>';
                    musicBtn.style.background = 'rgba(0, 50, 100, 0.9)';
                }).catch(e => {
                    console.log("Error reproduciendo música:", e);
                    // Si falla, ocultar el botón
                    musicBtn.style.display = 'none';
                });
            }
            isPlaying = !isPlaying;
        });
    }
    
    // Ajustar elementos para responsive
    function adjustLayout() {
        const countdown = document.querySelector('.countdown');
        const messageContainer = document.querySelector('.message-container');
        
        if (window.innerWidth < 768) {
            // Para móviles y tablets
            if (countdown) {
                countdown.style.bottom = '15%';
                countdown.style.top = 'auto';
            }
            if (messageContainer) {
                messageContainer.style.top = '5%';
                messageContainer.style.padding = '15px';
            }
        } else if (window.innerWidth >= 1200) {
            // Para PCs grandes
            if (countdown) {
                countdown.style.top = '65%';
            }
            if (messageContainer) {
                messageContainer.style.top = '8%';
            }
        }
    }
    
    // Efecto de parpadeo en las luces del árbol
    function twinkleLights() {
        const style = document.createElement('style');
        style.textContent = `
            .lights::before, .lights::after {
                animation: lightFlash 2s infinite;
            }
        `;
        document.head.appendChild(style);
    }
    
    // Inicialización
    function init() {
        createSnowflakes();
        updateCountdown();
        setInterval(updateCountdown, 1000);
        twinkleLights();
        adjustLayout();
        
        // Ajustar layout cuando cambie el tamaño de la ventana
        window.addEventListener('resize', function() {
            adjustLayout();
            
            // Recrear copos de nieve si es necesario
            const snowflakes = document.querySelector('.snowflakes');
            if (snowflakes) {
                snowflakes.innerHTML = '';
                createSnowflakes();
            }
        });
    }
    
    // Iniciar cuando todo esté listo
    init();
});